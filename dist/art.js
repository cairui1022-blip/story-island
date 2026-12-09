import {themeCover} from './theme-covers.js';
const covers = {
 fox: 'fox.webp', moon: 'moon.webp', whale: 'whale.webp', hedgehog: 'hedgehog.webp',
 cloud: 'cloud.webp', bear: 'bear.webp', pocket: 'pocket.webp', 'silk-road': 'silk-road.webp',
 seed: 'seed.webp',
 paper: 'paper.webp',
 'hello-world': 'hello-world.webp',
 'moon-science': 'moon-science.webp',
};

export function artURL(value){
 return typeof value==='string'&&/^\/(?:media\/[a-f0-9-]{36}\.(?:webp|png|jpg)|(?:covers|banners)\/[a-z0-9-]+\.webp)$/.test(value)?'.'+value:'';
}

export function illustration(story,{hero=false}={}){
 const builtIn=Object.hasOwn(covers,story.id)&&'./covers/'+covers[story.id];
 const banner=hero&&(artURL(story.banner)||(story.id==='fox'&&'./banners/fox.webp'));
 const cover=banner||artURL(story.cover)||builtIn||artURL(themeCover(story))||'./covers/theme-bedtime-1.webp';
 return `<img class="story-cover-image" src="${cover}" alt="" width="760" height="507" ${hero ? '' : 'loading="lazy"'} decoding="async">`;
}
