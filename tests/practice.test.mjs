import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const html=readFileSync(new URL('../site/index.html',import.meta.url),'utf8');
const catalog=JSON.parse(readFileSync(new URL('../site/catalog.json',import.meta.url)));
test('el HTML inicial oculta la palabra y el panel',()=>{
 assert.match(html,/<h2 id="word" hidden><\/h2>/);
 assert.match(html,/<div id="revealPanel"[^>]* hidden>/);
 assert.match(html,/aria-controls="word revealPanel" aria-expanded="false" disabled>Revelar</);
});

test('la práctica revela y oculta toda la asociación y reinicia al avanzar o cambiar de modo',async()=>{
 const saved={document:globalThis.document,fetch:globalThis.fetch,Image:globalThis.Image,random:Math.random};
 const nodes=new Map(),loaders=[];
 class Node{
  constructor(){this.hidden=false;this.textContent='';this.attrs={};this.events={}}
  setAttribute(k,v){this.attrs[k]=v}
  removeAttribute(k){delete this[k];delete this.attrs[k]}
  addEventListener(k,fn){this.events[k]=fn}
  click(){this.events.click()}
 }
 const get=id=>{if(!nodes.has(id))nodes.set(id,new Node());return nodes.get(id)};
 const radios=['single','main','all'].map(value=>Object.assign(new Node(),{value}));
 const reviewRadios=['single','main','all'].map(value=>Object.assign(new Node(),{value}));
 const entries=catalog.map(e=>({...e}));
 entries[0].image='images/'+entries[0].id+'.webp';
 delete entries[1].image;
 try{
  Math.random=()=>.999999;
  globalThis.document={baseURI:'https://example.test/MnemoCasillero/',getElementById:get,querySelectorAll:s=>s==='input[name=mode]'?radios:reviewRadios};
  globalThis.fetch=async()=>({ok:true,json:async()=>entries});
  globalThis.Image=class{constructor(){loaders.push(this)}};
  await import('../site/app.mjs?practice-test');
  const number=get('number'),word=get('word'),panel=get('revealPanel'),description=get('description'),reveal=get('reveal'),image=get('image'),status=get('imageStatus'),next=get('next');
  function concealed(){assert.equal(word.hidden,true);assert.equal(word.textContent,'');assert.equal(panel.hidden,true);assert.equal(description.textContent,'');assert.equal(image.hidden,true);assert.equal(image.src,undefined);assert.equal(status.hidden,true);assert.equal(reveal.textContent,'Revelar');assert.equal(reveal.attrs['aria-expanded'],'false')}
  assert.equal(number.textContent,entries[0].number);concealed();assert.equal(loaders.length,0);
  reveal.click();assert.equal(word.hidden,false);assert.equal(word.textContent,entries[0].word);assert.equal(description.textContent,entries[0].description);assert.equal(panel.hidden,false);assert.equal(reveal.textContent,'Ocultar');assert.equal(reveal.attrs['aria-expanded'],'true');
  loaders[0].onload();assert.equal(image.hidden,false);assert.equal(image.alt,'Visualización de '+entries[0].word);
  reveal.click();concealed();
  reveal.click();const pending=loaders[1];next.click();concealed();assert.equal(number.textContent,entries[1].number);pending.onload();concealed();
  reveal.click();assert.equal(word.textContent,entries[1].word);assert.equal(word.hidden,false);assert.equal(description.textContent,entries[1].description);assert.equal(status.textContent,'Imagen pendiente de incorporar');assert.equal(status.hidden,false);assert.equal(image.hidden,true);
  radios[1].checked=true;radios[1].events.change();concealed();assert.equal(number.textContent,entries.find(e=>e.group==='main').number);
 }finally{globalThis.document=saved.document;globalThis.fetch=saved.fetch;globalThis.Image=saved.Image;Math.random=saved.random}
});
