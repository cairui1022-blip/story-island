import {illustration} from './art.js';
import {themeCover,nextThemeCover} from './theme-covers.js';
import {escape,requestJSON,defaultGeneration,generatorFields,generationFrom,storyEditor,readEditor,changeParagraphs,storyPreview} from './cloud-ui.js';
import {progressOutbox} from './storage.js';

const localProgress=entry=>({progress:entry.paragraph,mode:entry.mode,lastReadAt:entry.updatedAt});
const savedProgress=({progress,mode,lastReadAt})=>({progress,mode,lastReadAt});
const matchesProgress=(entry,{progress,mode})=>entry.paragraph===progress&&entry.mode===mode;
function hasNewerCloudProgress(entry,item){
 const cloudChanged=!Number.isInteger(entry.baseVersion)||item.progressVersion>entry.baseVersion;
 const confirmed=item.syncedProgress??item;
 // A server may have committed an earlier local write before its response timed out.
 return cloudChanged&&entry.updatedAt<confirmed.lastReadAt&&
  !entry.previousWrites?.some(write=>item.progressVersion===write.version+1&&matchesProgress(write,confirmed));
}
const draftKey=scope=>'story-island-family-draft:'+scope;
const draftConflicts={
 updated:'云端故事已有更新，当前草稿已保留，可以另存为新故事。',
 removed:'云端原故事已删除，当前草稿已保留，可以另存为新故事。'
};

export class FamilyCloud {
 constructor({refresh,onItem,onRemove,onSave,notify,onSession=()=>{}}){
  Object.assign(this,{refresh,onItem,onRemove,onSave,notify,onSession});
  this.items=new Map();
  this.pendingProgress=new Map();
  this.session=null;
  this.sessionRequest=null;
  this.libraryRequest=null;
  this.sessionError='';
  this.libraryError='';
  this.loaded=false;
  this.accountRevision=0;
  this.sessionCheckedAt=0;
  this.form={...defaultGeneration};
  this.draft=null;
  this.editing=null;
  this.editingVersion=null;
  this.conflict=null;
  this.busy=null;
  this.generationRequest=null;
  this.draftTimer=null;
  this.draftStorageError=false;
  this.preview=false;
  this.notice='';
 }

 async refreshSession(){
  const revision=this.accountRevision,previous=this.progressScope();
  if(this.sessionRequest?.revision===revision)return this.sessionRequest.promise;
  const pending={revision};
  pending.promise=requestJSON('session').then(session=>{
   if(revision!==this.accountRevision)return false;
   this.capture();
   this.setSession(session);
   this.onSession(previous);
   this.refresh();
   return true;
  },error=>{
   if(revision!==this.accountRevision)return false;
   this.sessionError=error.message;
   this.onSession(previous);
   this.refresh();
   return false;
  }).finally(()=>{if(this.sessionRequest===pending)this.sessionRequest=null;});
  this.sessionRequest=pending;
  return pending.promise;
 }

 setSession(session){
  const previous=this.progressScope();
  const next=session.authenticated?session.account?.username||null:null;
  if(previous!==next){this.capture();if(previous)this.clearAccount();}
  this.session=session;
  this.sessionCheckedAt=Date.now();
  this.sessionError='';
  if(next&&next!==previous)this.restoreDraft(next);
 }

 clearAccount({keepForm=false}={}){
  this.accountRevision++;
  this.generationRequest?.abort();
  this.generationRequest=null;
  clearTimeout(this.draftTimer);
  for(const id of this.items.keys())this.onRemove(id);
  this.items.clear();
  this.pendingProgress.clear();
  this.clearDraft();
  this.busy=null;
  this.draftStorageError=false;
  if(!keepForm)this.form={...defaultGeneration};
  this.notice='';
  this.session=null;
  this.sessionError='';
  this.libraryError='';
  this.loaded=false;
 }

 async load(){
  if(await this.refreshSession())await this.loadLibrary();
 }

 async loadLibrary(){
  const revision=this.accountRevision,scope=this.progressScope();
  if(!scope)return;
  if(this.libraryRequest?.revision===revision)return this.libraryRequest.promise;
  const pending={revision,writes:new Set()};
  pending.promise=Promise.allSettled([requestJSON('library'),progressOutbox('list')]).then(([library,outbox])=>{
   if(revision!==this.accountRevision||scope!==this.progressScope())return;
   const items=library.status==='fulfilled'?library.value.items:null;
   let draftChanged=false;
   if(Array.isArray(items)&&items.every(item=>typeof item?.story?.id==='string'&&item.story.id)){
    this.libraryError='';
    const remoteIds=new Set(items.map(item=>item.story.id));
    for(const id of this.items.keys()){
     if(!remoteIds.has(id)&&!pending.writes.has(id))this.forgetItem(id);
    }
    if(this.editing&&!remoteIds.has(this.editing)&&!pending.writes.has(this.editing)){
     draftChanged=this.keepRemovedDraft(this.editing);
    }
    const stored=outbox.status==='fulfilled'?outbox.value:[];
    const local=new Map(stored.filter(entry=>entry.scope===scope).map(entry=>[entry.id,entry]));
    for(const item of items){
     const id=item.story.id,current=this.items.get(id);
     if(pending.writes.has(id))continue;
     if(current&&(current.version>item.version||current.progressVersion>item.progressVersion))continue;
     this.update(item,this.pendingProgress.get(id)?.latest??local.get(id));
    }
   }else this.libraryError=library.status==='rejected'?library.reason.message:'暂时无法读取云端书架，请重试。';
   this.loaded=true;
   this.refresh('library',draftChanged);
   void this.retryProgress();
  }).finally(()=>{if(this.libraryRequest===pending)this.libraryRequest=null;});
  this.libraryRequest=pending;
  return pending.promise;
 }

 update(item,pending=null){
  const optimistic=pending&&!hasNewerCloudProgress(pending,item)?localProgress(pending):null;
  this.items.set(item.story.id,{...item,syncedProgress:savedProgress(item),...optimistic});
  this.onItem(item.story);
 }
 rememberLibraryWrite(id){
  if(this.libraryRequest?.revision===this.accountRevision)this.libraryRequest.writes.add(id);
 }
 forgetItem(id){
  this.pendingProgress.delete(id);
  if(this.items.delete(id))this.onRemove(id);
 }
 keepRemovedDraft(id){
  if(this.editing!==id||!this.draft||this.conflict==='removed')return false;
  this.capture();
  this.conflict='removed';
  this.notice=draftConflicts.removed;
  this.persistDraft();
  return true;
 }
 progress(id){return this.items.get(id)?.progress??null;}
 mode(id){return this.items.get(id)?.mode;}
 lastReading(){
  return [...this.items.values()].reduce((latest,item)=>(item.lastReadAt||0)>(latest?.lastReadAt||0)?item:latest,null);
 }

 syncProgress(id,paragraph,mode){
  const item=this.items.get(id),scope=this.progressScope();
  if(!item||!scope)return;
  const entry={key:scope+':'+id,scope,id,paragraph,mode,token:crypto.randomUUID(),
   baseVersion:item.progressVersion,updatedAt:Math.max(Date.now(),(item.lastReadAt||0)+1)};
  const previousWrites=this.pendingProgress.get(id)?.unconfirmedWrites;
  if(previousWrites?.length)entry.previousWrites=previousWrites;
  Object.assign(item,localProgress(entry));
  const persisted=progressOutbox('put',entry).catch(error=>{this.notify(error.message);return false;});
  this.queueProgress(entry,persisted);
 }

 progressScope(){return this.session?.authenticated?this.session.account?.username||null:null;}
 queueProgress(entry,persisted=Promise.resolve(true)){
  const {id,scope}=entry;
  if(scope!==this.progressScope()||!this.items.has(id))return;
  const job={entry,persisted},pending=this.pendingProgress.get(id);
  if(pending){
   if(entry.updatedAt<=pending.latest.updatedAt)return;
   pending.latest=entry;
   pending.next=job;
   return;
  }
  const queue={scope,latest:entry,next:job,unconfirmedWrites:entry.previousWrites??[]};
  this.pendingProgress.set(id,queue);
  void this.flushProgress(id,queue);
 }

 async retryProgress(){
  const scope=this.progressScope();if(!scope||!navigator.onLine)return;
  const revision=this.accountRevision;
  let saved;
  try{saved=await progressOutbox('list');}catch{return;}
  if(revision!==this.accountRevision||scope!==this.progressScope())return;
  for(const entry of saved){
   if(entry.scope!==scope)continue;
   const item=this.items.get(entry.id);
   if(!item)continue;
   if(!hasNewerCloudProgress(entry,item)&&entry.updatedAt>=(item.lastReadAt||0))Object.assign(item,localProgress(entry));
   this.queueProgress(entry);
  }
 }

 async flushProgress(id,queue){
  const active=()=>this.pendingProgress.get(id)===queue&&this.progressScope()===queue.scope&&this.items.has(id);
  const notifyPending=()=>this.notify('阅读进度已保存在本机，将在网络恢复后自动同步。');
  const notifyNewer=()=>this.notify('另一台设备有更新的阅读进度，已加载最新记录。');
  try{
   while(queue.next&&active()){
    const job=queue.next,{entry,persisted}=job;
    queue.next=null;
    if(!await persisted||queue.next||!active()||!navigator.onLine)continue;
    const item=this.items.get(id);
    if(hasNewerCloudProgress(entry,item)){
     if(await progressOutbox('ack',entry).catch(()=>false)&&active()&&!queue.next&&!matchesProgress(entry,item.syncedProgress))notifyNewer();
     continue;
    }
    const version=entry.baseVersion>item.progressVersion?entry.baseVersion:item.progressVersion;
    const data={paragraph:entry.paragraph,mode:entry.mode,version};
    if(!queue.unconfirmedWrites.some(write=>write.version===version&&write.paragraph===entry.paragraph&&write.mode===entry.mode)){
     queue.unconfirmedWrites=[...queue.unconfirmedWrites,data];
    }
    try {
     const saved=await requestJSON('library/'+id+'/progress',{method:'PUT',data,timeout:12000});
     if(!active())return;
     const current=this.items.get(id);
     queue.unconfirmedWrites=queue.unconfirmedWrites.filter(write=>write.version>=saved.progressVersion);
     // A content edit can finish while an earlier progress response is in flight.
     if(saved.progressVersion>=current.progressVersion){
      current.progressVersion=saved.progressVersion;
      current.syncedProgress=savedProgress(saved);
      const next=queue.next;
      if(next){
       // The server timestamp for our first write can be later than the next local action.
       next.entry.baseVersion=saved.progressVersion;
       next.persisted=next.persisted.then(stored=>stored&&progressOutbox('rebase',next.entry)).catch(error=>{this.notify(error.message);return false;});
      }else Object.assign(current,current.syncedProgress);
     }
     await progressOutbox('ack',entry).catch(()=>{});
    }catch(error){
     if(!active())return;
     if(error.status>=400&&error.status<500)queue.unconfirmedWrites=queue.unconfirmedWrites.filter(write=>write!==data);
     if(error.status!==409){
      if(!queue.next&&error.code==='request_timeout'&&!job.retriedOnTimeout){
       queue.next={...job,retriedOnTimeout:true};
      }else if(!queue.next)notifyPending();
      continue;
     }
     const remote=await requestJSON('library/'+id).catch(()=>null);
     if(!active())return;
     if(!remote){notifyPending();continue;}
     const known=this.items.get(id);
     const current=known.progressVersion>remote.progressVersion?
      {...remote,...known.syncedProgress,progressVersion:known.progressVersion}:remote;
     const waiting=queue.next,candidate=waiting??job;
     const alreadySaved=matchesProgress(candidate.entry,current);
     if(!alreadySaved&&!hasNewerCloudProgress(candidate.entry,current)){
      this.update(current,candidate.entry);
      if(!waiting&&!job.retried)queue.next={...job,retried:true};
      else if(!waiting)notifyPending();
     }else{
      if(waiting)queue.next=null;
      this.update(current);
      if(await candidate.persisted)await progressOutbox('ack',candidate.entry).catch(()=>{});
      if(active()&&!queue.next&&!alreadySaved)notifyNewer();
     }
    }
   }
  }finally{if(this.pendingProgress.get(id)===queue)this.pendingProgress.delete(id);}
 }

 renderCreate(){
  const guest=this.session?.authenticated===false;
  const unavailable=guest?'登录后可以生成故事并保存到自己的书架。':this.sessionError||(!this.session?'正在连接故事服务…':!this.session.aiEnabled?'AI 故事暂不可用，请联系管理员。':'');
  const locked=this.busy||!this.session?'disabled':'';
  const generating=this.busy==='generate';
  const owner=`data-family-scope="${escape(this.progressScope()??'')}" data-family-revision="${this.accountRevision}"`;
  return `<section class="cloud-panel"><h2>AI 写故事</h2><p>用一个灵感写下中英双语故事，生成后可逐段编辑。</p>
   <form id="family-generate" ${owner} aria-busy="${generating}"><fieldset class="family-form-fields" ${locked}>${generatorFields(this.form)}</fieldset>
    <div class="cloud-actions"><button class="primary" ${locked||unavailable?'disabled':''}>${generating?'正在生成…':'生成故事'}</button>
    ${generating?'<button type="button" class="secondary" data-family-stop-generation>停止等待</button>':''}</div>
   </form>${unavailable?`<p role="status">${escape(unavailable)}</p>`:''}
   ${guest?'<button type="button" class="secondary" data-account-open>注册 / 登录</button>':''}
   <p class="cloud-notice" role="status">${escape(this.notice)}</p>
   ${this.draft?`<form id="family-story-editor" ${owner} aria-busy="${this.busy==='save'}"><fieldset class="family-form-fields" ${locked}><h2>${this.editing?'编辑家庭故事':'编辑生成结果'}</h2>
    <div class="story-cover-picker"><div>${illustration(this.draft)}</div><button type="button" class="secondary" data-family-cover>换一张同主题封面</button></div>
    ${storyEditor(this.draft)}
    <div class="cloud-actions"><button class="primary">${this.busy==='save'?'正在保存…':this.conflict?'另存为新故事':this.editing?'保存修改':'保存到家庭书架'}</button><button type="button" class="secondary" data-cloud-preview>${this.preview?'关闭预览':'预览双语故事'}</button><button type="button" class="secondary" data-cloud-cancel>丢弃草稿</button></div>
    ${this.preview?storyPreview(this.draft):''}
   </fieldset></form>`:''}</section>`;
 }

 renderShelf(){
  const items=[...this.items.values()].sort((a,b)=>b.updatedAt-a.updatedAt);
  const error=this.libraryError||this.sessionError;
  if(this.session?.authenticated===false)return '<section class="cloud-panel cloud-shelf"><h2>家庭 AI 故事</h2><p>登录后可在不同设备继续阅读你保存的故事。</p><button class="secondary" data-account-open>注册 / 登录</button></section>';
  return `<section class="cloud-panel cloud-shelf" aria-labelledby="cloud-shelf-title"><div class="cloud-actions cloud-shelf-heading"><h2 id="cloud-shelf-title">家庭 AI 故事</h2><button class="secondary" data-page="create/ai">写一个新故事</button></div>
  <p>用同一账号在手机和电脑上打开，就能访问故事和阅读进度。</p>
  ${error?`<p role="status">${escape(error)}</p><button class="secondary" data-family-retry>重试加载</button>`:''}
  ${error?'':!this.loaded?'<p>正在加载…</p>':!items.length?'<p>保存的 AI 故事会出现在这里。</p>':''}
  ${items.map(({story,progress,lastReadAt})=>{
   return `<article class="cloud-shelf-item"><div class="cloud-shelf-story"><button class="shelf-cover" data-detail="${story.id}" aria-label="打开${escape(story.title)}">${illustration(story)}</button><div><h3><button class="story-title" data-detail="${story.id}">${escape(story.title)}</button></h3><p>${escape(story.description)}</p><small>${progress===null?(lastReadAt?'已读完':'尚未开始'):'读到第 '+(progress+1)+' 段'} · 中英双语</small></div></div>
    <div class="cloud-actions"><button class="primary" data-read="${story.id}">${progress===null?'打开故事':'继续阅读'}</button><button class="secondary" data-cloud-edit="${story.id}">编辑</button><button class="text-button" data-cloud-delete="${story.id}">删除</button></div></article>`;
  }).join('')}</section>`;
 }

 persistDraft(){
  clearTimeout(this.draftTimer);
  const scope=this.progressScope();
  if(!scope)return;
  try{
   if(!this.draft&&Object.keys(defaultGeneration).every(key=>this.form[key]===defaultGeneration[key])){
    sessionStorage.removeItem(draftKey(scope));
   }else{
    const {form,draft,editing,editingVersion,conflict,preview}=this;
    sessionStorage.setItem(draftKey(scope),JSON.stringify({form,draft,editing,editingVersion,conflict,preview}));
   }
   this.draftStorageError=false;
  }catch{
   if(!this.draftStorageError)this.notify('当前浏览器无法暂存草稿，请保持此页面打开。');
   this.draftStorageError=true;
  }
 }

 restoreDraft(scope){
  try{
   const stored=JSON.parse(sessionStorage.getItem(draftKey(scope)));
   if(!stored)return;
   this.form={...defaultGeneration,...stored.form};
   const {draft}=stored;
   if(!Array.isArray(draft?.paragraphs)||!Array.isArray(draft.en?.paragraphs)||draft.paragraphs.length!==draft.en.paragraphs.length||
      !Array.isArray(draft.answers)||!Array.isArray(draft.en.answers))return;
   this.draft=draft;
   this.editing=stored.editing??null;
   this.editingVersion=stored.editingVersion??null;
   this.conflict=stored.conflict==='removed'?'removed':stored.conflict?'updated':null;
   this.preview=Boolean(stored.preview);
   this.notice=draftConflicts[this.conflict]??'已恢复此标签页的故事草稿。';
  }catch{}
 }

 clearDraft(){
  this.draft=null;
  this.editing=null;
  this.editingVersion=null;
  this.conflict=null;
  this.preview=false;
 }

 ownsForm(form){
  return form?.dataset.familyScope===(this.progressScope()??'')&&form.dataset.familyRevision===String(this.accountRevision);
 }

 capture({defer=false}={}){
  if(this.busy)return;
  const generator=document.querySelector('#family-generate'),editor=document.querySelector('#family-story-editor');
  const ownedGenerator=this.ownsForm(generator),ownedEditor=this.ownsForm(editor)&&this.draft;
  if(ownedGenerator)this.form=generationFrom(generator);
  if(ownedEditor){
   this.draft=readEditor(editor,this.draft);
   this.draft.cover=themeCover(this.draft);
  }
  if(!ownedGenerator&&!ownedEditor)return;
  if(defer){clearTimeout(this.draftTimer);this.draftTimer=setTimeout(()=>this.persistDraft(),250);}
  else this.persistDraft();
 }

 cancelGeneration(){
  const request=this.generationRequest;
  if(!request)return false;
  this.generationRequest=null;
  this.busy=null;
  request.abort();
  this.notice=this.draft?'已停止等待，草稿已保留。':'已停止等待，可以修改灵感或重新生成。';
  this.persistDraft();
  this.refresh();
  return true;
 }

 async submit(form){
  const scope=this.progressScope(),revision=this.accountRevision;
  if(!scope||this.busy||!this.ownsForm(form))return;
  const generating=form.id==='family-generate';
  if(generating&&this.draft&&!window.confirm('开始生成新故事会替换当前未保存的编辑，继续吗？'))return;
  this.capture();
  const generation=generating?new AbortController():null;
  if(generation)this.generationRequest=generation;
  this.busy=generating?'generate':'save';
  const current=()=>revision===this.accountRevision&&scope===this.progressScope()&&(!generation||this.generationRequest===generation);
  const id=this.conflict?null:this.editing;
  this.notice='';
  this.refresh();
  try{
   if(generating){
    const {story}=await requestJSON('stories/generate',{method:'POST',data:this.form,signal:generation.signal});
    if(!current())return;
    this.clearDraft();
    this.draft=story;
    this.notice='双语故事已生成。编辑满意后可以保存到家庭书架。';
   }else if(this.draft){
    const story={...this.draft};
    if(this.conflict)delete story.id;
    const data=id?{story,version:this.editingVersion}:{story};
    const item=await requestJSON(id?'library/'+id:'library',{method:id?'PUT':'POST',data});
    if(!current())return;
    if(id&&this.conflict==='removed')return;
    this.rememberLibraryWrite(item.story.id);
    this.update(item);
    this.clearDraft();
    this.notice='故事已保存到「我的书架」的家庭 AI 故事。';
    this.onSave?.(item.story);
   }
  }catch(error){
   if(!current())return;
   this.notice=error.message;
   if(!generating&&id&&error.status===404){
    this.rememberLibraryWrite(id);
    this.forgetItem(id);
    this.keepRemovedDraft(id);
    this.notice=draftConflicts.removed;
   }else if(!generating&&id&&error.status===409&&this.conflict!=='removed'){
    this.conflict='updated';
    this.notice=draftConflicts.updated;
    const before=this.items.get(id);
    void requestJSON('library/'+id).then(latest=>{
     if(current()&&before&&this.items.get(id)===before&&latest.version>=before.version&&latest.progressVersion>=before.progressVersion){
      this.update(latest);
     }
    }).catch(()=>{});
   }else if(id&&this.conflict==='removed'){
    this.notice=draftConflicts.removed;
   }
  }
  finally{
   if(current()){
    if(generation)this.generationRequest=null;
    this.busy=null;
    this.persistDraft();
    this.refresh();
   }
  }
 }

 handleClick(button,navigate){
  const d=button.dataset;
  if(d.familyStopGeneration!==undefined){
   if(this.cancelGeneration())document.querySelector('#family-generate .primary')?.focus({preventScroll:true});
   return true;
  }
  if(d.familyRetry!==undefined){
   button.disabled=true;
   void this.load().catch(error=>this.notify(error.message)).finally(()=>{button.disabled=false;});
   return true;
  }
  if(d.cloudEdit){
   if(this.busy)return true;
   const item=this.items.get(d.cloudEdit);
   if(item){
    if(this.editing===item.story.id&&this.editingVersion===item.version){
     navigate('create/ai');
     return true;
    }
    if(this.draft&&!window.confirm('打开这个故事会替换当前未保存的草稿，继续吗？'))return true;
    this.clearDraft();this.draft=structuredClone(item.story);this.editing=item.story.id;this.editingVersion=item.version;this.notice='';
    this.persistDraft();
    navigate('create/ai');
   }
   return true;
  }
  if(d.cloudDelete){
   if(window.confirm('删除这个家庭故事及其跨设备阅读进度？'))void this.remove(d.cloudDelete,button);
   return true;
  }
  if(d.cloudCancel!==undefined){
   if(this.busy)return true;
   this.clearDraft();this.notice='';this.persistDraft();this.refresh();return true;
  }
  if(d.familyCover!==undefined){
   if(this.busy||!this.draft)return true;
   this.capture();
   this.draft.cover=nextThemeCover(this.draft);
   this.persistDraft();
   this.refresh();
   document.querySelector('[data-family-cover]')?.focus();
   return true;
  }
  if(d.cloudPreview!==undefined||d.addParagraph!==undefined||d.removeParagraph!==undefined){
   if(this.busy||!this.draft)return true;
   this.capture();
   if(d.cloudPreview!==undefined)this.preview=!this.preview;
   else changeParagraphs(this.draft,button);
   this.persistDraft();
   this.refresh();
   return true;
  }
  return false;
 }
 async remove(id,button){
  const revision=this.accountRevision;
  button.disabled=true;
  try{
   await requestJSON('library/'+id,{method:'DELETE'});
   if(revision!==this.accountRevision)return;
   this.rememberLibraryWrite(id);
   this.forgetItem(id);
   this.keepRemovedDraft(id);
   this.notify('故事已从家庭书架删除。');this.refresh();
  }catch(error){if(revision===this.accountRevision){this.notify(error.message);button.disabled=false;}}
 }
}
