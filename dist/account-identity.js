import {parsePhoneNumberFromString} from './vendor/libphonenumber-min.js';

export function normalizeAccountPhone(value,{international=false}={}){
 if(typeof value!=='string')return null;
 const phone=value.normalize('NFKC').trim();
 if(!international){
  const domestic=phone.replace(/^\+86\s*/, '');
  return /^1[3-9][0-9]{9}$/.test(domestic)?`+86${domestic}`:null;
 }
 const domestic=phone.replace(/[\s().-]/g,'');
 if(/^1[3-9][0-9]{9}$/.test(domestic))return `+86${domestic}`;
 if(!/^(?:\+|00)/.test(phone))return null;
 const number=parsePhoneNumberFromString(phone,{defaultCountry:'CN',extract:false});
 if(!number?.isValid()||number.ext)return null;
 if(number.countryCallingCode==='86'&&!/^1[3-9][0-9]{9}$/.test(number.nationalNumber))return null;
 return number.number;
}

export function normalizeAccountEmail(value){
 if(typeof value!=='string')return null;
 const email=value.trim().toLowerCase();
 if(email.length>254)return null;
 const parts=email.split('@');
 if(parts.length!==2)return null;
 const [local,domain]=parts;
 const username=/^[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*$/;
 const domainLabel=/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/;
 if(local.length>64||!username.test(local)||!domain.split('.').every(label=>domainLabel.test(label)))return null;
 return email;
}
