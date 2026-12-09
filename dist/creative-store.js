import {openDB,localStore} from './storage.js';
import {generateLocalStory,normalizeOptions} from './storycraft.js';
export async function newSeries(title,options){
 const o=normalizeOptions({...options,mode:'series'}),series={id:'series-'+crypto.randomUUID(),title:String(title||`${o.nickname}的奇遇日记`).trim().slice(0,40),options:o,episodes:[],created:Date.now()};
 const story=generateLocalStory(o,{episode:1,seriesId:series.id});series.episodes.push({id:story.id,title:story.title,number:1});
 const db=await openDB();return new Promise((resolve,reject)=>{const tx=db.transaction(['creations','series'],'readwrite');tx.objectStore('creations').put(story);tx.objectStore('series').put(series);tx.oncomplete=()=>{db.close();resolve({series,story});};tx.onabort=tx.onerror=()=>{db.close();reject(tx.error||new Error('系列保存失败'));};});
}
export async function nextEpisode(id){
 const db=await openDB();return new Promise((resolve,reject)=>{let result,error;const tx=db.transaction(['creations','series'],'readwrite'),seriesStore=tx.objectStore('series'),storyStore=tx.objectStore('creations'),get=seriesStore.get(id);
 const fail=e=>{error=e;tx.abort();};
 get.onsuccess=()=>{const series=get.result;if(!series){fail(new Error('没有找到这个故事系列。'));return;}const previous=storyStore.get(series.episodes.at(-1)?.id||'');previous.onsuccess=()=>{try{const episode=series.episodes.length+1,story=generateLocalStory({...series.options,mode:'series',seed:Date.now()+episode},{episode,seriesId:id,previousSummary:previous.result?.summary||''});series.episodes.push({id:story.id,title:story.title,number:episode});series.updated=Date.now();storyStore.put(story);seriesStore.put(series);result={series,story};}catch(e){fail(e);}};};
 tx.oncomplete=()=>{db.close();resolve(result);};tx.onabort=tx.onerror=()=>{db.close();reject(error||tx.error||new Error('新一集保存失败'));};
 });
}
export async function loadLocalWorkspace(){const [creations,series,rituals]=await Promise.all(['creations','series','rituals'].map(name=>localStore(name,'list')));return {creations,series,rituals};}
export async function saveLocalStory(story){const db=await openDB();return new Promise((resolve,reject)=>{let updated=null;const tx=db.transaction(['creations','series'],'readwrite');tx.objectStore('creations').put(story);if(story.seriesId){const store=tx.objectStore('series'),get=store.get(story.seriesId);get.onsuccess=()=>{if(get.result){updated={...get.result,episodes:get.result.episodes.map(e=>e.id===story.id?{...e,title:story.title}:e),updated:Date.now()};store.put(updated);}};}tx.oncomplete=()=>{db.close();resolve(updated);};tx.onabort=tx.onerror=()=>{db.close();reject(tx.error||new Error('故事修改未保存，请重试。'));};});}
