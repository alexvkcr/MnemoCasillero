import test from 'node:test';
import assert from 'node:assert/strict';
import {renderReview} from '../site/review.mjs';
class Node {
 constructor(tag){this.tag=tag;this.children=[];this.hidden=false;this.dataset={};this.events={};this.attrs={};this.open=false;}
 append(...nodes){this.children.push(...nodes)}
 replaceChildren(...nodes){this.children=nodes}
 setAttribute(k,v){this.attrs[k]=v}
 hasAttribute(k){return k in this.attrs || k in this}
 addEventListener(k,fn){this.events[k]=fn}
}
test('la miniatura se puede cargar con la ficha cerrada y conserva el fallback',()=>{
 const previous=globalThis.document;
 globalThis.document={baseURI:'https://example.test/MnemoCasillero/',createElement:t=>new Node(t),createDocumentFragment:()=>new Node('fragment')};
 try{
  const root=new Node('root');
  renderReview(root,[{group:'main',number:'06',word:'Risa',description:'Dentadura',image:'images/main-06.webp'}]);
  const card=root.children[0].children[1];
  const [summary,body]=card.children;
  const [placeholder,mini]=summary.children[0].children;
  const full=body.children[2];
  assert.equal(card.open,false);
  assert.equal(mini.hidden,false);
  assert.equal(mini.loading,'lazy');
  assert.equal(mini.width,72);
  assert.equal(mini.height,72);
  assert.equal(mini.dataset.loaded,'false');
  assert.equal(mini.src,'https://example.test/MnemoCasillero/images/main-06.webp');
  assert.equal(full.src,undefined);
  mini.events.load();
  assert.equal(mini.dataset.loaded,'true');
  assert.equal(placeholder.hidden,true);
  card.open=true;card.events.toggle();
  assert.equal(full.src,mini.src);
  mini.events.error();
  assert.equal(mini.hidden,true);
  assert.equal(placeholder.hidden,false);
 }finally{globalThis.document=previous}
});
