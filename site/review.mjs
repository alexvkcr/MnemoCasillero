function el(tag,cls,text){const node=document.createElement(tag);if(cls)node.className=cls;if(text!==undefined)node.textContent=text;return node}
export function renderReview(container,entries){
 const fragment=document.createDocumentFragment();
 let previousGroup=null;
 for(const entry of entries){
  if(entry.group!==previousGroup){fragment.append(el('h2','review-heading',entry.group==='single'?'0–9':'00–100'));previousGroup=entry.group}
  const card=el('details','review-card');
  const summary=el('summary','review-summary');
  const thumb=el('span','review-thumb');
  const placeholder=el('span','review-placeholder','—');placeholder.setAttribute('aria-hidden','true');thumb.append(placeholder);
  const body=el('div','review-body');
  const number=el('p','review-number','Casilla '+entry.number);
  const description=el('p','review-description',entry.description);
  body.append(number,description);
  if(entry.image){
   const src=new URL(entry.image,document.baseURI).href;
   const mini=el('img','review-mini');mini.alt='';mini.loading='lazy';mini.decoding='async';mini.width=72;mini.height=72;
   // Keep a real layout box before loading; display:none prevents lazy images from loading.
   mini.dataset.loaded='false';
   mini.addEventListener('load',()=>{mini.dataset.loaded='true';placeholder.hidden=true});
   mini.addEventListener('error',()=>{mini.dataset.loaded='false';mini.hidden=true;placeholder.hidden=false});
   thumb.append(mini);mini.src=src;
   const full=el('img','review-full');full.alt='Visualización de '+entry.word;full.decoding='async';full.hidden=true;
   const status=el('p','review-status','No se ha podido cargar la imagen.');status.hidden=true;
   full.addEventListener('load',()=>{full.hidden=false;status.hidden=true});full.addEventListener('error',()=>{full.hidden=true;status.hidden=false});
   card.addEventListener('toggle',()=>{if(card.open&&!full.hasAttribute('src'))full.src=src});
   body.append(full,status);
  }else{body.append(el('p','review-status','Imagen pendiente de incorporar'))}
  const word=el('span','review-word',entry.word);
  const chevron=el('span','review-chevron','⌄');chevron.setAttribute('aria-hidden','true');
  summary.append(thumb,word,chevron);card.append(summary,body);fragment.append(card);
 }
 container.replaceChildren(fragment);
}
