import {categories,cueNames} from './data.js';
import {illustration} from './art.js';

export const escape=(s='')=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

export async function requestJSON(path,{method='GET',data,file,adminDraft=false,signal,timeout=method==='GET'?12000:0}={}){
 const headers=adminDraft?{'X-Story-Admin':'draft'}:{}, options={method,credentials:'same-origin',cache:'no-store',headers};
 if(file){headers['Content-Type']=file.type;options.body=file;}
 else if(data!==undefined){headers['Content-Type']='application/json';options.body=JSON.stringify(data);}
 const controller=timeout>0&&!signal?new AbortController():null;
 const deadline=controller?setTimeout(()=>controller.abort(),timeout):null;
 options.signal=signal??controller?.signal;
 let response,result;
 try{
  response=await fetch('./api/'+path,options);
  result=await response.json().catch(()=>null);
 }catch(error){
  if(signal?.aborted)throw error;
  if(!controller?.signal.aborted)throw new Error('无法连接故事服务，请检查网络后重试。');
 }finally{clearTimeout(deadline);}
 if(signal?.aborted)throw new DOMException('已停止等待。','AbortError');
 if(controller?.signal.aborted)throw Object.assign(new Error('连接故事服务超时，请稍后重试。'),{code:'request_timeout'});
 if(!response.ok||!result){
  const error=new Error(result?.error?.message||(response.status===401?'请先登录小声岛。':'故事服务暂不可用，请稍后重试。'));
  Object.assign(error,{status:response.status,code:result?.error?.code});
  throw error;
 }
 return result;
}

const options=(values,selected)=>values.map(([value,label])=>`<option value="${escape(value)}" ${String(selected)===String(value)?'selected':''}>${escape(label)}</option>`).join('');
const themes=categories.slice(1).map(value=>[value,value]);
const input=(name,text,value,limit,{required=true,multiline=false,extra=''}={})=>`<label>${text}${multiline?
 `<textarea name="${name}" maxlength="${limit}" rows="3" ${required?'required':''} ${extra}>${escape(value)}</textarea>`:
 `<input name="${name}" value="${escape(value)}" maxlength="${limit}" ${required?'required':''} ${extra}>`}</label>`;
const select=(name,label,values,value)=>`<label>${label}<select name="${name}">${options(values,value)}</select></label>`;
const ages=Array.from({length:10},(_,i)=>[i+3,i+3+' 岁']);
export const defaultGeneration={theme:'晚安时光',age:5,length:'medium',inspiration:''};
export function generatorFields(value=defaultGeneration){
 return `<div class="cloud-fields">${select('theme','故事主题',themes,value.theme)}${select('age','适读年龄',ages,value.age)}${select('length','故事篇幅',[['short','短篇 · 4 段'],['medium','中篇 · 6 段'],['long','长篇 · 8 段']],value.length)}</div>
 ${input('inspiration','故事灵感（选填）',value.inspiration,500,{multiline:true,required:false,extra:'placeholder="例如，一只怕黑的小猫想给月亮送一封信" aria-describedby="idea-hint"'})}
 <small id="idea-hint">生成时会把表单内容发送给 DeepSeek。请避免填写孩子的姓名、住址等个人信息。</small>`;
}
export function generationFrom(form){
 const data=new FormData(form);
 return {theme:data.get('theme'),age:Number(data.get('age')),length:data.get('length'),inspiration:data.get('inspiration')};
}

const paragraph=()=>({text:'',cue:'rain',anchor:'',label:''});
export const blankEnglish=()=>({text:'',anchor:'',label:''});
export function blankStory(){
 const fields={title:'',subtitle:'',description:'',question:'',answers:['','',''],discussion:''};
 return {...fields,category:categories[1],age:5,minutes:4,correct:0,paragraphs:[paragraph(),paragraph()],en:{...fields,paragraphs:[blankEnglish(),blankEnglish()]}};
}
export {paragraph as blankParagraph};

function editionFields(story,lang){
 const prefix=lang+'-', en=lang==='en';
 return `<fieldset><legend>${en?'English':'简体中文'}</legend>${input(prefix+'title','标题',story.title,en?120:80)}
 ${input(prefix+'subtitle','副标题（选填）',story.subtitle,en?160:120,{required:false})}
 ${input(prefix+'description','简介',story.description,en?750:600,{multiline:true})}
 ${input(prefix+'question','读后问题',story.question,en?260:200)}
 ${story.answers.map((answer,i)=>input(prefix+'answer-'+i,'选项 '+(i+1),answer,150)).join('')}
 ${input(prefix+'discussion','共读讨论',story.discussion,en?500:400,{multiline:true})}</fieldset>`;
}

export function storyEditor(story,{admin=false}={}){
 return `<div class="cloud-fields">${select('category','故事主题',themes,story.category)}${select('age','适读年龄',ages,story.age)}
 ${select('minutes','预计读完时间',Array.from({length:20},(_,i)=>[i+1,i+1+' 分钟']),story.minutes)}${select('correct','两个版本共同的正确选项',[[0,'选项 1'],[1,'选项 2'],[2,'选项 3']],story.correct)}</div>
 <details open><summary>标题、简介和读后互动</summary><div class="cloud-pair">${editionFields(story,'zh')}${editionFields(story.en,'en')}</div></details>
 <div class="cloud-paragraphs">${story.paragraphs.map((item,i)=>{
  const en=story.en.paragraphs[i];
  return `<fieldset><legend>第 ${i+1} 段</legend>${select('cue-'+i,'本段音效',Object.entries(cueNames),item.cue)}
   <div class="cloud-pair"><div>${input('zh-text-'+i,'中文正文',item.text,1200,{multiline:true})}${input('zh-anchor-'+i,'中文音效触发词（须出现在正文）',item.anchor,80)}</div>
   <div>${input('en-text-'+i,'English 正文',en.text,1800,{multiline:true})}${input('en-anchor-'+i,'英文音效触发词（须出现在正文）',en.anchor,120)}</div></div>
   ${story.paragraphs.length>2?`<button type="button" class="secondary" data-remove-paragraph="${i}">移除这一段</button>`:''}</fieldset>`;
 }).join('')}</div>
 ${story.paragraphs.length<16?'<button type="button" class="secondary" data-add-paragraph>添加一段</button>':''}
 ${admin?`<details><summary>资料说明与来源</summary><div class="cloud-pair">${input('zh-note','中文资料说明',story.contentNote||'',400,{multiline:true,required:false})}${input('en-note','英文资料说明',story.en.contentNote||'',500,{multiline:true,required:false})}</div>
 <p>每行填写一个来源，格式为「来源名称 | HTTPS 链接」。</p>${input('sources','资料来源',story.sources?.map(ref=>ref.title+' | '+ref.url).join('\n')||'',3850,{multiline:true,required:false})}</details>`:''}`;
}

export function readEditor(form,previous,{admin=false}={}){
 const data=new FormData(form),get=name=>String(data.get(name)??'').trim();
 const fields=(lang,prior)=>({...prior,...Object.fromEntries(['title','subtitle','description','question','discussion'].map(name=>[name,get(lang+'-'+name)])),answers:[0,1,2].map(i=>get(lang+'-answer-'+i))});
 const result={...fields('zh',previous),en:fields('en',previous.en),category:get('category'),age:Number(get('age')),minutes:Number(get('minutes')),correct:Number(get('correct'))};
 result.paragraphs=previous.paragraphs.map((prior,i)=>{const cue=get('cue-'+i);return {text:get('zh-text-'+i),anchor:get('zh-anchor-'+i),cue,label:cue===prior.cue?prior.label||cueNames[cue]:cueNames[cue]};});
 result.en.paragraphs=previous.en.paragraphs.map((prior,i)=>({text:get('en-text-'+i),anchor:get('en-anchor-'+i),label:result.paragraphs[i].cue===previous.paragraphs[i].cue?prior.label||result.paragraphs[i].label:result.paragraphs[i].label}));
 if(admin){
  result.contentNote=get('zh-note'); result.en.contentNote=get('en-note');
  result.sources=get('sources').split('\n').filter(line=>line.trim()).map(line=>{
   const divider=line.indexOf('|');
   return divider<0?{title:line.trim(),url:''}:{title:line.slice(0,divider).trim(),url:line.slice(divider+1).trim()};
  });
 }
 return result;
}

export function changeParagraphs(story,button){
 if(button.hasAttribute('data-add-paragraph')&&story.paragraphs.length<16){
  story.paragraphs.push(paragraph()); story.en.paragraphs.push(blankEnglish());
 }else if(button.dataset.removeParagraph!==undefined&&story.paragraphs.length>2){
  const index=Number(button.dataset.removeParagraph);
  story.paragraphs.splice(index,1); story.en.paragraphs.splice(index,1);
 }
 return story;
}

export function storyPreview(story){
 return `<div class="cloud-preview"><div class="cloud-preview-cover">${illustration({...story,id:story.id||'preview'})}</div><h3>${escape(story.title||'未命名故事')}</h3>
 <p lang="en">${escape(story.en.title)}</p><div class="cloud-pair"><p>${escape(story.description)}</p><p lang="en">${escape(story.en.description)}</p></div>
 ${story.paragraphs.map((item,i)=>`<div class="cloud-preview-paragraph"><small>${i+1} · ${escape(cueNames[item.cue])}</small>
 <div class="cloud-pair"><p>${escape(item.text)}</p><p lang="en">${escape(story.en.paragraphs[i].text)}</p></div></div>`).join('')}</div>`;
}
