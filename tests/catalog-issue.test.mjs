import test from 'node:test';import assert from 'node:assert/strict';import {parseIssue,authorized,processCatalogIssue} from '../scripts/catalog-issue.mjs';
const fence=String.fromCharCode(96).repeat(3);const issue=(changes,extra='')=>fence+'json\n'+JSON.stringify({schema:1,changes})+'\n'+fence+'\n'+extra;const url='https://github.com/user-attachments/assets/01234567-1234-1234-1234-0123456789ab';const patch={id:'main-00',operation:'patch',image:'set'};
test('adjunto y blob con IDs distintos',()=>{assert.equal(parseIssue(issue([patch],'![main-00]('+url+')')).attachments.get('main-00'),url);assert.equal(parseIssue(issue([{...patch,id:'single-0',imageBlobSha:'a'.repeat(40)}])).changes[0].id,'single-0')});
test('rechaza fuente ausente, doble, URL externa y duplicados',()=>{assert.throws(()=>parseIssue(issue([patch])));assert.throws(()=>parseIssue(issue([{...patch,imageBlobSha:'a'.repeat(40)}],'![main-00]('+url+')')));assert.throws(()=>parseIssue(issue([patch],'![main-00](https://example.com/a.png)')));assert.throws(()=>parseIssue(issue([patch,patch],'![main-00]('+url+')')))});
test('solo propietario o aprobación del propietario',()=>{const ctx={repo:{owner:'owner'},payload:{action:'opened',issue:{title:'catalog: imagen',state:'open',user:{login:'other'}}}};assert.equal(authorized(ctx),false);ctx.payload.issue.user.login='owner';assert.equal(authorized(ctx),true);ctx.payload.action='labeled';ctx.payload.label={name:'catalog:approved'};ctx.payload.sender={login:'other'};assert.equal(authorized(ctx),false);ctx.payload.sender.login='owner';assert.equal(authorized(ctx),true)});

test('acepta texto sin imagen y cambios mixtos',()=>{
 const description={id:'main-22',operation:'patch',description:'Neón de mano'};
 assert.deepEqual(parseIssue(issue([description])).changes,[description]);
 assert.equal(parseIssue(issue([{...description,word:'Neón',image:'remove'}])).changes[0].word,'Neón');
 assert.equal(parseIssue(issue([{...description,image:'set',imageBlobSha:'a'.repeat(40)}])).changes[0].image,'set');
});
test('rechaza texto vacío, no textual, cambio vacío, campos inmutables y fuentes sin acción de imagen',()=>{
 const p={id:'main-22',operation:'patch'};
 for(const change of [p,{...p,description:' '},{...p,word:42},{...p,description:null},{...p,description:'x',number:'23'},{...p,description:'x',group:'single'},{...p,description:'x',imageBlobSha:'a'.repeat(40)},{...p,description:'x',image:null}])assert.throws(()=>parseIssue(issue([change])));
 assert.throws(()=>parseIssue(issue([{...p,description:'x'}],'![main-22]('+url+')')));
});

test('procesa texto sin tocar imágenes y cierra la issue; un texto idéntico no crea commit',async()=>{
 const entries=Array.from({length:111},(_,i)=>{const group=i<10?'single':'main';const number=i<10?String(i):String(i-10).padStart(2,'0');const id=group+'-'+number;return {id,group,number,word:'Palabra',description:'Original',...(id==='main-22'?{image:'images/main-22.webp'}:{})}});
 for(const description of ['Nuevo','Original']){
  const body=issue([{id:'main-22',operation:'patch',description}]);
  const event={state:'open',title:'catalog: texto',body,user:{login:'owner'}};
  const calls=[];let output;
  const github={rest:{
   issues:{get:async()=>({data:event}),createComment:async()=>{},update:async x=>calls.push(['close',x.state])},
   repos:{getContent:async()=>({data:{content:Buffer.from(JSON.stringify(entries)).toString('base64')}})},
   git:{getRef:async()=>({data:{object:{sha:'head'}}}),getCommit:async()=>({data:{tree:{sha:'base'}}}),createBlob:async x=>{calls.push(['blob',JSON.parse(x.content)]);return {data:{sha:'catalog'}}},createTree:async x=>{calls.push(['tree',x.tree]);return {data:{sha:'tree'}}},createCommit:async()=>({data:{sha:'commit'}}),updateRef:async()=>calls.push(['ref'])}
  }};
  await processCatalogIssue({github,context:{repo:{owner:'owner',repo:'repo'},issue:{number:1},payload:{action:'opened',issue:event}},core:{setOutput:(k,v)=>output=v}});
  if(description==='Nuevo'){
   assert.deepEqual(calls[0][1],entries.map(e=>e.id==='main-22'?{...e,description}:e));
   assert.deepEqual(calls[1][1],[{path:'site/catalog.json',mode:'100644',type:'blob',sha:'catalog'}]);
   assert.deepEqual(calls[2],['ref']);assert.equal(output,'true');
  }else{assert.deepEqual(calls,[['close','closed']]);assert.equal(output,'false')}
 }
});
