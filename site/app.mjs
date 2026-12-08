import {validateCatalog,selectEntries,newRound} from './engine.mjs';
import {renderReview} from './review.mjs?v=2';
const $=id=>document.getElementById(id);
const ui={number:$('number'),word:$('word'),description:$('description'),panel:$('revealPanel'),image:$('image'),status:$('imageStatus'),reveal:$('reveal'),next:$('next'),error:$('error')};
let entries=[],mode='all',deck=[],index=0,revealed=false,current=null,revision=0;
function conceal(){revealed=false;revision++;ui.word.hidden=true;ui.word.textContent='';ui.panel.hidden=true;ui.description.textContent='';ui.reveal.textContent='Revelar';ui.reveal.setAttribute('aria-expanded','false');ui.image.hidden=true;ui.image.removeAttribute('src');ui.image.alt='';ui.status.hidden=true}
function render(){conceal();current=deck[index];ui.number.textContent=current.number}
function reset(nextMode){mode=nextMode;deck=newRound(selectEntries(entries,mode),current?.id);index=0;render()}
function advance(){const previous=current.id;index++;if(index>=deck.length){deck=newRound(selectEntries(entries,mode),previous);index=0}render()}
function reveal(){if(revealed){conceal();return}revealed=true;ui.word.textContent=current.word;ui.word.hidden=false;ui.description.textContent=current.description;ui.panel.hidden=false;ui.reveal.textContent='Ocultar';ui.reveal.setAttribute('aria-expanded','true');const token=++revision;
 if(!current.image){ui.status.textContent='Imagen pendiente de incorporar';ui.status.hidden=false;return}
 const loader=new Image();loader.onload=()=>{if(token!==revision)return;ui.image.src=loader.src;ui.image.alt='Visualización de '+current.word;ui.image.hidden=false;ui.status.hidden=true};loader.onerror=()=>{if(token!==revision)return;ui.status.textContent='No se ha podido cargar la imagen. Puedes consultar la descripción.';ui.status.hidden=false};ui.status.textContent='Cargando imagen…';ui.status.hidden=false;loader.src=new URL(current.image,document.baseURI).href}
ui.reveal.addEventListener('click',reveal);ui.next.addEventListener('click',advance);
const radios=[...document.querySelectorAll('input[name=mode]')];radios.forEach(r=>{r.disabled=true;r.addEventListener('change',()=>{if(r.checked)reset(r.value)})});
const reviewModes=[...document.querySelectorAll('input[name=reviewMode]')];
let reviewMode='all',reviewRendered=false;
function updateReview(){renderReview($('reviewList'),selectEntries(entries,reviewMode));reviewRendered=true}
function showView(review){$('practiceView').hidden=review;$('reviewView').hidden=!review;$('practiceTab').setAttribute('aria-pressed',String(!review));$('reviewTab').setAttribute('aria-pressed',String(review));if(review&&!reviewRendered&&entries.length)updateReview()}
$('practiceTab').addEventListener('click',()=>showView(false));$('reviewTab').addEventListener('click',()=>showView(true));
reviewModes.forEach(r=>{r.checked=r.value==='all';r.disabled=true;r.addEventListener('change',()=>{if(r.checked){reviewMode=r.value;updateReview()}})});
$('reviewTab').disabled=true;
try{const response=await fetch('./catalog.json',{cache:'no-cache'});if(!response.ok)throw Error('HTTP '+response.status);entries=validateCatalog(await response.json());reset('all');radios.forEach(r=>{r.disabled=false;r.checked=r.value==='all'});ui.next.disabled=false;ui.reveal.disabled=false;$('reviewTab').disabled=false;reviewModes.forEach(r=>r.disabled=false)}catch(error){ui.error.textContent='No se pudo cargar el casillero: '+error.message;ui.error.hidden=false}
