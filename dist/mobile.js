export function isAppleMobile(nav=navigator){return /iPhone|iPad|iPod/i.test(nav.userAgent||'')||(/Mac/i.test(nav.platform||'')&&(nav.maxTouchPoints||0)>1);}
export function recordingMime(Recorder=MediaRecorder,nav=navigator){
 const types=isAppleMobile(nav)?['audio/mp4','audio/webm;codecs=opus','audio/webm']:['audio/webm;codecs=opus','audio/mp4','audio/webm'];
 return types.find(t=>Recorder.isTypeSupported(t));
}
