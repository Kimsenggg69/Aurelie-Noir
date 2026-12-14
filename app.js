const drinks = [
  {id:'fraise-velours',frenchName:'Fraise Velours',englishName:'Strawberry vanilla cream',category:'Signature',note:'Ripe strawberry folded through vanilla cream',ingredients:['strawberry','vanilla','cream'],size:'12 oz',temperature:'Iced',tags:['Dairy'],price:2.75,palette:{paper:'#e8c5c1',ink:'#48242a',letter:'#d99296'},image:'assets/0.png',garnish:'assets/0-fruit.png'},
  {id:'cassis-minuit',frenchName:'Cassis Minuit',englishName:'Blackcurrant blueberry cream',category:'Signature',note:'Blackcurrant cream with a bright finish of blueberry',ingredients:['blackcurrant','blueberry','cream'],size:'12 oz',temperature:'Iced',tags:['Dairy'],price:3.00,palette:{paper:'#67566b',ink:'#fff1fb',letter:'#765881'},image:'assets/1.png',garnish:'assets/1-fruit.png'},
  {id:'matcha-soie',frenchName:'Matcha Soie',englishName:'Iced matcha oat latte',category:'Signature',note:'Stone-ground matcha poured over iced oat milk',ingredients:['matcha','oat milk'],size:'12 oz',temperature:'Iced',tags:[],price:2.75,palette:{paper:'#c9d0bc',ink:'#283b28',letter:'#93a578'},image:'assets/2.png',garnish:'assets/2-fruit.png'},
  {id:'mangue-doree',frenchName:'Mangue Dorée',englishName:'Mango coconut cream',category:'Signature',note:'Golden mango layered with silky coconut milk',ingredients:['mango','coconut milk'],size:'12 oz',temperature:'Iced',tags:['Coconut'],price:3.00,palette:{paper:'#e8d5a2',ink:'#472e15',letter:'#dba33e'},image:'assets/3.png',garnish:'assets/3-fruit.png'},
  {id:'peche-rose',frenchName:'Pêche Rose',englishName:'Peach hibiscus iced tea',category:'Signature',note:'White peach and hibiscus in a floral iced tea',ingredients:['white peach','hibiscus tea'],size:'12 oz',temperature:'Iced',tags:[],price:2.50,palette:{paper:'#e8c3b3',ink:'#492521',letter:'#df8a77'},image:'assets/4.png',garnish:'assets/4-fruit.png'},
  {id:'cacao-nuit',frenchName:'Cacao Nuit',englishName:'Chocolate espresso cream',category:'Signature',note:'Dark chocolate cream finished with espresso',ingredients:['dark chocolate','espresso','cream'],size:'12 oz',temperature:'Iced',tags:['Dairy'],price:3.00,palette:{paper:'#725d53',ink:'#fff2e2',letter:'#8b6553'},image:'assets/5.png',garnish:'assets/5-fruit.png'},
  {id:'lavande-miel',frenchName:'Lavande Miel',englishName:'Lavender-honey oat latte',category:'Coffee',note:'Floral lavender and honey soften a shot of espresso.',ingredients:['espresso','oat milk','lavender','honey'],size:'12 oz',temperature:'Iced',tags:[],price:2.50,image:'assets/lavande-miel.png'},
  {id:'caramel-beurre-sale',frenchName:'Caramel Beurre Salé',englishName:'Salted butter caramel latte',category:'Coffee',note:'Espresso meets buttery caramel and a hint of salt.',ingredients:['espresso','milk','butter','caramel'],size:'12 oz',temperature:'Iced',tags:['Dairy'],price:2.50,image:'assets/caramel-beurre-sale.png'},
  {id:'espresso-tonique',frenchName:'Espresso Tonique',englishName:'Espresso tonic',category:'Coffee',note:'Bright espresso over tonic with orange peel.',ingredients:['espresso','tonic water','orange'],size:'12 oz',temperature:'Iced',tags:[],price:2.25,image:'assets/espresso-tonique.png'},
  {id:'creme-de-pistache',frenchName:'Crème de Pistache',englishName:'Pistachio cream latte',category:'Coffee',note:'A smooth latte finished with pistachio cream.',ingredients:['espresso','milk','cream','pistachio'],size:'12 oz',temperature:'Iced',tags:['Dairy','Pistachio'],price:2.75,image:'assets/creme-de-pistache.png'},
  {id:'chai-epice',frenchName:'Chai Épicé',englishName:'Spiced black tea chai',category:'Tea',note:'Aromatic black tea and spices with steamed milk.',ingredients:['black tea','milk','cinnamon','star anise'],size:'12 oz',temperature:'Hot',tags:['Dairy'],price:2.25,image:'assets/chai-epice.png'},
  {id:'the-glace-bergamote',frenchName:'Thé Glacé Bergamote',englishName:'Iced Earl Grey tea',category:'Tea',note:'Earl Grey over ice with lemon and honey.',ingredients:['Earl Grey tea','lemon','honey'],size:'12 oz',temperature:'Iced',tags:[],price:2.00,image:'assets/the-glace-bergamote.png'},
  {id:'citron-petillant',frenchName:'Citron Pétillant',englishName:'Sparkling lemon mint',category:'Sparkling',note:'Lemon and mint with a gentle sweetness.',ingredients:['lemon','mint','sparkling water','cane sugar'],size:'12 oz',temperature:'Iced',tags:[],price:1.75,image:'assets/citron-petillant.png'},
  {id:'framboise-rose',frenchName:'Framboise Rose',englishName:'Raspberry rosewater soda',category:'Sparkling',note:'Bright raspberry with a delicate rose finish.',ingredients:['raspberry','rosewater','sparkling water'],size:'12 oz',temperature:'Iced',tags:[],price:2.00,image:'assets/framboise-rose.png'},
  {id:'yuzu-petillant',frenchName:'Yuzu Pétillant',englishName:'Sparkling yuzu ginger',category:'Sparkling',note:'Citrusy yuzu lifted by fresh ginger.',ingredients:['yuzu','ginger','sparkling water'],size:'12 oz',temperature:'Iced',tags:[],price:2.25,image:'assets/yuzu-petillant.png'},
  {id:'chocolat-chaud-noir',frenchName:'Chocolat Chaud Noir',englishName:'Dark hot chocolate',category:'Hot & Cozy',note:'Deep dark chocolate with a soft cream finish.',ingredients:['dark chocolate','milk','cream'],size:'10 oz',temperature:'Hot',tags:['Dairy'],price:2.50,image:'assets/chocolat-chaud-noir.png'},
  {id:'menthe-citron',frenchName:'Menthe Citron',englishName:'Iced green tea with lemon and mint',category:'Tea',note:'Fresh mint cools the first sip, with lemon and green tea on the finish.',ingredients:['green tea','lemon','mint','ice'],size:'12 oz',temperature:'Iced',tags:[],price:1.75,image:'assets/menthe-citron.webp'},
  {id:'rose-hibiscus',frenchName:'Rose Hibiscus',englishName:'Sparkling hibiscus and raspberry',category:'Sparkling',note:'Tart hibiscus and crushed raspberries meet a splash of rosewater.',ingredients:['hibiscus','raspberry','rosewater','sparkling water'],size:'12 oz',temperature:'Iced',tags:[],price:2.00,image:'assets/rose-hibiscus.webp'},
  {id:'cacao-cannelle',frenchName:'Cacao Cannelle',englishName:'Cinnamon vanilla hot chocolate',category:'Hot & Cozy',note:'Dark chocolate melts into steamed milk with cinnamon and vanilla.',ingredients:['dark chocolate','milk','cinnamon','vanilla'],size:'12 oz',temperature:'Hot',tags:['Dairy'],price:2.50,image:'assets/cacao-cannelle.webp'}
];
const signatures = drinks.filter(drink => drink.category === 'Signature');
const categories = ['Signature','Coffee','Tea','Sparkling','Hot & Cozy'];
const byId = id => document.getElementById(id);
const media = matchMedia('(prefers-reduced-motion: reduce)');
let paused = media.matches;
let selected = 0;
let animations = [];
let interfaceAnimations = [];
let heroVisible = true;


function setMotion(value) {
  paused = value;
  document.body.classList.toggle('still', paused);
  byId('motion').setAttribute('aria-pressed', String(paused));
  byId('motion').textContent = paused ? 'Resume motion' : 'Pause motion';
  animations.forEach(animation => animation.cancel());
  animations = [];
  interfaceAnimations.forEach(animation => animation.cancel());
  interfaceAnimations = [];
  scenes.forEach((scene,index) => scene.hidden = index !== selected);
  if (paused) document.documentElement.style.setProperty('--scroll', '0');
  updateFloating();
}
function updateFloating() {
  document.body.classList.toggle('float-paused', paused || !heroVisible || document.hidden);
}
function picture(src, className, eager = false) {
  const image = new Image();
  image.src = src; image.className = className; image.alt = ''; image.draggable = false;
  image.decoding = 'async';
  if (!eager) image.loading = 'lazy';
  return image;
}
const sceneJuice = ['#b32d44','#66244c','#749746','#e8a323','#d67971','#563224'];
const sceneImpactX = [34,69,68,71,32,67];
const scenePlacements = [
  [[37,34,-30],[65,60,23]], [[66,39,21],[39,65,-26]],
  [[36,35,32],[62,59,-23]], [[61,29,-26],[38,68,35]],
  [[39,30,24],[64,63,-34]], [[64,29,-35],[38,70,25]]
];
const innerPlaces = {2:[62,26,'back'], 4:[34,49,'middle'], 7:[59,75,'near']};

const scenes = signatures.map((drink,index) => {
  const scene = document.createElement('div');
  scene.className = 'scene'; scene.hidden = index !== 0;
  scene.style.setProperty('--letter',drink.palette.letter);
  const word = document.createElement('div'); word.className = 'word'; word.textContent = drink.frenchName.split(' ')[0].toLocaleUpperCase('fr');
  scene.dataset.flavor = drink.id;
  scene.append(word);
  byId('scenes').append(scene);
  const button = document.createElement('button');
  button.className='choice'; button.setAttribute('aria-label',drink.frenchName);
  const label=document.createElement('span'); label.textContent=drink.frenchName;
  button.append(picture(drink.image,'',true),label);
  button.addEventListener('click',()=>show(index,index>=selected?1:-1,true));
  byId('menu').append(button);
  return scene;
});

function populateScene(index, priority = false) {
  const scene = scenes[index];
  if (!scene || scene.dataset.loaded) return;
  scene.dataset.loaded = '1';
  const drink = signatures[index];
  const floating = document.createElement('div');
  floating.className = 'floating-composition';
  floating.setAttribute('aria-hidden', 'true');
  const glass = document.createElement('div');
  glass.className = 'glass';
  const heroAsset = 'assets/' + drink.id + '-hero-';
  for (const depth of ['rear','front']) {
    glass.append(picture(heroAsset + depth + '-wave.webp', 'splash-wave ' + depth, true));
    glass.append(picture(heroAsset + depth + '-crest.webp', 'splash-crest ' + depth, true));
  }
  const vessel = picture(heroAsset + 'vessel.webp', 'hero-drink', true);
  vessel.srcset = heroAsset + 'vessel.webp 1x, ' + heroAsset + 'vessel-hd.webp 2x';
  if (priority) vessel.fetchPriority = 'high';
  glass.append(vessel);
  glass.style.setProperty('--juice', sceneJuice[index]);
  glass.style.setProperty('--impact-x', sceneImpactX[index] + '%');
  for (let n = 0; n < 6; n++) {
    const drop = document.createElement('i');
    drop.className = 'impact-drop';
    drop.style.width = (3 + n % 3 * 2) + 'px';
    glass.append(drop);
  }
  const feast = 'assets/' + drink.id + '-edge-';
  const field = document.createElement('div');
  field.className = 'ingredient-field';
  field.append(picture(feast + 'burst.webp', 'hero-burst', true));
  for (let piece = 1; piece <= 7; piece++) {
    const ingredient = picture(feast + 'piece-' + piece + '.webp', 'hero-ingredient', true);
    ingredient.dataset.depth = ['back','back','near','middle','back','near','middle'][piece-1];
    ingredient.style.setProperty('--jitter', ((index * 7 + piece * 3) % 7 - 3 + (index % 3)) + '%');
    ingredient.dataset.slot = piece;
    const place = innerPlaces[piece];
    if (place) {
      const [x,y,depth] = place;
      const mirror = index % 2 === 1;
      ingredient.classList.add('cup-cut');
      ingredient.dataset.depth = depth;
      ingredient.style.setProperty('--cut-x',(mirror ? 100-x : x)+'%');
      ingredient.style.setProperty('--cut-y',(y + (index % 3 - 1)*3)+'%');
      ingredient.style.setProperty('--cut-angle',((mirror ? -1 : 1)*(piece*7-19))+'deg');
      glass.append(ingredient);
    } else {
      field.append(ingredient);
    }
  }
  // Rear and foreground cuts follow the vessel through its entrance.
  scenePlacements[index].forEach(([x,y,angle], n) => {
    const cut = picture('assets/' + drink.id + '-cut-' + (n+1) + '.webp', 'hero-ingredient cup-cut', true);
    cut.dataset.depth = n === 0 ? 'back' : 'near';
    cut.style.setProperty('--cut-x', x + '%');
    cut.style.setProperty('--cut-y', y + '%');
    cut.style.setProperty('--cut-angle', angle + 'deg');
    glass.append(cut);
  });
  floating.append(glass, field);
  scene.append(floating);
}

function prefetchAdjacent(index) {
  const schedule = window.requestIdleCallback || (fn => setTimeout(fn, 250));
  schedule(() => {
    populateScene((index + 1) % signatures.length);
    populateScene((index - 1 + signatures.length) % signatures.length);
  });
}
const heroSettling = 'cubic-bezier(.18,.72,.28,1)';
const ingredientSides = {
  'fraise-velours': [-1,1,1,-1,-1],
  'cassis-minuit': [1,-1,1,-1,1],
  'matcha-soie': [-1,1,1,-1,1],
  'mangue-doree': [-1,1,-1,1,1],
  'peche-rose': [1,-1,-1,1,1],
  'cacao-nuit': [-1,1,-1,1,-1]
};

function introduceDrink(scene, initial = false, direction = 1) {
  if (paused) return;
  const timing = {fill:'backwards'};
  const glass = scene.querySelector('.hero-drink');
  const lean = initial ? -4 : -4 * direction;
  animations.push(glass.animate([
    {transform:'translateY(36px) rotate(' + lean + 'deg) scale(.95)', opacity:0, easing:heroSettling},
    {transform:'translateY(-3px) rotate(' + (-lean * .15) + 'deg) scale(1.004)', opacity:1, offset:.77, easing:'ease-in-out'},
    {transform:'none', opacity:1}
  ], {...timing, duration:initial ? 850 : 610}));

  const duration = initial ? 1120 : 760;
  const peak = scene.dataset.flavor === 'cacao-nuit' ? .67 : .51;
  for (const layer of scene.querySelectorAll('.splash-wave,.splash-crest')) {
    const crest = layer.classList.contains('splash-crest');
    const sweep = layer.classList.contains('front') ? direction : -direction;
    animations.push(layer.animate([
      {opacity:0, transform:'translateY(6%) scale(.68,.46) rotate(' + -9*sweep + 'deg)', offset:0},
      {opacity:0, transform:'translateY(5%) scale(.78,.55)', offset:.14},
      {opacity:crest ? 1 : 0, transform:'scale(1.025,1.04) rotate(' + 1.5*sweep + 'deg)', offset:peak},
      {opacity:crest ? 0 : 1, transform:'none', offset:1}
    ], {duration,fill:'backwards',easing:'cubic-bezier(.32,.12,.22,1)'}));
  }
  const side = parseFloat(scene.querySelector('.glass').style.getPropertyValue('--impact-x')) < 50 ? -1 : 1;
  scene.querySelectorAll('.impact-drop').forEach((drop,n) => {
    const x = (n % 2 ? side : -side) * Math.min(innerWidth * (.13 + n * .025), 285);
    const lift = 32 + (n * 27) % 82;
    animations.push(drop.animate([
      {opacity:0, transform:'translate(0,0) scale(.5)'},
      {opacity:.92, transform:'translate(' + x*.45 + 'px,' + -lift + 'px)', offset:.43},
      {opacity:0, transform:'translate(' + x + 'px,' + (16+n*3) + 'px) scale(.65)'}
    ], {delay:duration*.32+n*8,duration:duration*.57,fill:'backwards'}));
  });
  const burst = scene.querySelector('.hero-burst');
  animations.push(burst.animate([
    {opacity:0,transform:'translateY(4%) scale(.76)'},
    {opacity:1,transform:'translateY(-1%) scale(1.035)',offset:.63},
    {opacity:1,transform:'none'}
  ], {delay:duration*.14,duration:duration*.86,easing:heroSettling,fill:'backwards'}));
  const sides = ingredientSides[scene.dataset.flavor];
  const paths = [
    [64,-38,7,65,585], [48,-48,5,115,520], [67,42,8,147,490],
    [48,31,5,97,530], [37,-32,4,172,470]
  ];
  scene.querySelectorAll('.hero-ingredient').forEach((piece, index) => {
    const [distance,y,angle,delay,duration] = paths[index % paths.length];
    const side = sides[index % sides.length];
    const x = distance * side;
    animations.push(piece.animate([
      {transform:'translate(' + x + 'px,' + y + 'px) rotate(' + angle * side + 'deg) scale(.88)', opacity:0, easing:'cubic-bezier(.24,.57,.42,1)'},
      {transform:'translate(' + x * .29 + 'px,' + (y * .15 - 13) + 'px) rotate(' + angle * side * .33 + 'deg) scale(.98)', opacity:1, offset:.52, easing:heroSettling},
      {transform:'none', opacity:1}
    ], {...timing, delay:initial ? delay + 90 : delay, duration:initial ? duration + 150 : duration}));
  });
}

function price(drink){return drink.price === null ? 'Price to be announced' : '$'+drink.price.toFixed(2)}
function show(index,direction=1,updateHash=false) {
  index=(index+signatures.length)%signatures.length;
  populateScene(index, !scenes[selected]?.dataset.loaded);
  const previous=selected;
  animations.forEach(animation=>animation.cancel()); animations=[];
  scenes.forEach((scene,n)=>scene.hidden=n!==index);
  selected=index;
  const drink=signatures[index];
  const lights = [
    ['#472530','#98525b','#ffd8b9'], ['#302335','#674b70','#e8b6d9'],
    ['#213d30','#547448','#d8e99a'], ['#503626','#946831','#ffe29b'],
    ['#50303a','#9b6260','#ffddb0'], ['#34282a','#69503e','#e3bc8e']
  ];
  ['--studio-edge','--studio-mid','--studio-light'].forEach((token,n) =>
    document.documentElement.style.setProperty(token,lights[index][n]));
  byId('profile-name').textContent=drink.englishName;
  byId('profile-ingredients').textContent=drink.ingredients.join(' · ');
  byId('profile-serving').textContent=drink.size+' · '+drink.temperature;
  const words=drink.frenchName.split(' ');
  byId('first').textContent=words.shift(); byId('last').textContent=words.join(' ');
  byId('note').textContent=drink.note; byId('price').textContent=price(drink);
  byId('counter').textContent=String(index+1).padStart(2,'0')+' / '+String(signatures.length).padStart(2,'0');
  for (const key of ['paper','ink','letter']) document.documentElement.style.setProperty('--'+key,drink.palette[key]);
  document.querySelector('meta[name="theme-color"]').content=lights[index][0];
  [...byId('menu').children].forEach((button,n)=>button.setAttribute('aria-pressed',String(n===index)));
  if (updateHash) history.replaceState(null,'','#'+drink.id);
  prefetchAdjacent(index);
  if(index===previous)return;
  populateScene(previous);
  scenes[previous].hidden=false;
  const duration = paused ? 150 : 760;
  const easing = 'cubic-bezier(.22,.8,.25,1)';
  const outgoing = scenes[previous];
  const incoming = scenes[index];
  outgoing.style.zIndex = '1';
  incoming.style.zIndex = '2';
  const distance = Math.min(stage.clientWidth * .12, 145);
  const layers = [
    {selector: '.word', factor: .35},
    {selector: '.glass', factor: 1},
    {selector: '.ingredient-field', factor: 1.45}
  ];
  layers.forEach(({selector, factor}) => {
    const oldLayer = outgoing.querySelector(selector);
    const newLayer = incoming.querySelector(selector);
    const opacity = selector === '.word' ? .07 : 1;
    const travel = paused ? 0 : distance * factor * direction;
    animations.push(oldLayer.animate([
      {transform:'translateX(0)',opacity},
      {transform:'translateX('+(-travel)+'px)',opacity:0}
    ], {duration:paused ? 150 : 510,easing,fill:'both'}));
    animations.push(newLayer.animate([
      {transform:'translateX('+travel+'px)',opacity:0},
      {transform:'translateX(0)',opacity}
    ], {duration,easing,fill:'both'}));
  });
  introduceDrink(incoming, false, direction);
  animateHeroDetails();
  const transition = animations[1];
  transition.onfinish = () => {
    if (selected !== index) return;
    scenes.forEach((scene,n) => {
      scene.hidden = n !== selected;
      scene.style.zIndex = '';
    });
  };
}
function goToMenu(){
  history.replaceState(null,'','#full-menu');
  byId('full-menu').scrollIntoView({behavior:'instant'});
  byId('menu-heading').focus({preventScroll:true});
}
function step(delta){
  show(selected+delta,delta,true);
}
byId('prev').onclick=()=>step(-1); byId('next').onclick=()=>step(1);
byId('motion').onclick=()=>setMotion(!paused);
media.addEventListener('change',event=>setMotion(event.matches));
document.addEventListener('keydown',event=>{
  if(event.altKey||event.ctrlKey||event.metaKey||!['ArrowLeft','ArrowRight'].includes(event.key))return;
  if (!event.target.closest('#stage, .hero-nav') && event.target!==document.body) return;
  event.preventDefault(); step(event.key==='ArrowRight'?1:-1);
});
let start=null;
const stage=byId('stage');
const chip=document.createElement('span');chip.className='zone-chip';chip.hidden=true;chip.setAttribute('aria-hidden','true');stage.append(chip);
function excluded(target){return Boolean(target.closest('button,a,.copy,.drink-profile'))}
function zoneDirection(x){const glass=scenes[selected].querySelector('.glass').getBoundingClientRect();return x<glass.left+glass.width/2?-1:1}
function activateZone(direction){
  step(direction);
}
stage.addEventListener('pointerdown',event=>{
  if(!event.isPrimary||event.button!==0||excluded(event.target))return;
  start={x:event.clientX,y:event.clientY,time:performance.now(),id:event.pointerId};chip.classList.add('pressed');
});
let pointerFrame = 0;
let pointerX = 0, pointerY = 0;
function hideChip() {
  cancelAnimationFrame(pointerFrame);
  pointerFrame = 0;
  chip.hidden = true;
}
stage.addEventListener('pointermove', event => {
  if (event.pointerType !== 'mouse' || paused || excluded(event.target)) {
    hideChip();
    return;
  }
  pointerX = event.clientX;
  pointerY = event.clientY;
  if (pointerFrame) return;
  pointerFrame = requestAnimationFrame(() => {
    pointerFrame = 0;
    const rect = stage.getBoundingClientRect();
    const arrow = zoneDirection(pointerX) < 0 ? '‹' : '›';
    if (chip.textContent !== arrow) chip.textContent = arrow;
    chip.style.translate = (pointerX - rect.left) + 'px ' + (pointerY - rect.top) + 'px';
    chip.hidden = false;
  });
});
stage.addEventListener('pointerleave', () => {hideChip();chip.classList.remove('pressed')});
stage.addEventListener('pointercancel',()=>{start=null;chip.classList.remove('pressed')});
stage.addEventListener('pointerup',event=>{
  chip.classList.remove('pressed');if(!start||event.pointerId!==start.id)return;
  const dx=event.clientX-start.x,dy=event.clientY-start.y,elapsed=performance.now()-start.time;
  const origin=start;start=null;
  if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)){step(dx<0?1:-1);return}
  if(Math.hypot(dx,dy)<=10&&elapsed<=400&&!excluded(event.target))activateZone(zoneDirection(origin.x));
});
if(['#finale','#menu'].includes(location.hash)) requestAnimationFrame(goToMenu);
const tabs=byId('category-tabs'); const underline=document.createElement('span'); underline.className='tab-indicator'; underline.setAttribute('aria-hidden','true'); tabs.append(underline);
const menuGarnishes = {
  espresso:'espresso', lavender:'lavender', caramel:'caramel', pistachio:'pistachio',
  'star anise':'anise', cinnamon:'cinnamon', lemon:'lemon', mint:'mint',
  raspberry:'raspberry', rosewater:'rose', ginger:'ginger', yuzu:'yuzu',
  'dark chocolate':'chocolate', hibiscus:'hibiscus', orange:'orange', ice:'ice'
};
categories.forEach((category,i)=>{
  const id='category-'+i;
  const link=document.createElement('a'); link.href='#'+id; link.textContent=category; tabs.append(link);
  const section=document.createElement('section');section.id=id;section.className='category-section';
  const watermark=document.createElement('div'); watermark.className='watermark'; watermark.setAttribute('aria-hidden','true'); watermark.textContent=['SIGNATURE','COFFEE','TEA','SPARKLING','COZY'][i]; section.append(watermark); const number=document.createElement('div'); number.className='section-number'; number.textContent=String(i+1).padStart(2,'0')+' / '+String(categories.length).padStart(2,'0'); section.append(number); const title=document.createElement('h3');title.textContent=category;section.append(title); const tagline=document.createElement('p'); tagline.className='tagline'; tagline.textContent=['Nos créations maison','Le plaisir du café','Un moment de douceur','Une touche pétillante','La chaleur du chocolat'][i]; section.append(tagline);
  const grid=document.createElement('div');grid.className='drink-grid';
  drinks.filter(drink=>drink.category===category).forEach(drink=>{
    const card=document.createElement('article'); card.id='card-'+drink.id; card.style.setProperty('--spot',drink.palette?.paper || ['#e3cdb4','#d7bf9b','#d9d1ae','#e5cfb1','#d6b1a1'][i]);
    card.className='drink-card'; card.dataset.drinkId=drink.id;
    const image=document.createElement('img');image.src=drink.image;image.width=384;image.height=384;image.loading='lazy';image.decoding='async';image.alt=drink.englishName;
    const content=document.createElement('div');content.className='card-content';
    const heading=document.createElement('h4');heading.textContent=drink.frenchName;
    const english=document.createElement('p');english.className='english';english.textContent=drink.englishName;
    const note=document.createElement('p');note.className='card-note';note.textContent=drink.note;
    const ingredients=document.createElement('p');ingredients.className='ingredients';ingredients.textContent=drink.ingredients.join(' · ');
    const meta=document.createElement('div');meta.className='card-meta';
    const details=document.createElement('span');details.textContent=[drink.size,drink.temperature,...drink.tags].join(' · ');
    const cost=document.createElement('strong');cost.textContent=price(drink);meta.append(details,cost);
    content.append(heading,english,note,ingredients,meta); const panel=document.createElement('div'); panel.className='image-panel'; panel.append(image); const pieces = drink.garnish
      ? [1,2,3].map(n => drink.id+'-hero-piece-'+n)
      : drink.ingredients.map(ingredient => menuGarnishes[ingredient]).filter(Boolean);
    if (!drink.garnish && drink.temperature === 'Iced' && !pieces.includes('ice')) pieces.push('ice');
    pieces.slice(0,3).forEach((name,i) => {
      const garnish = picture('assets/menu/ingredients/'+name+'.webp','panel-garnish piece-'+i);
      garnish.loading='lazy'; garnish.setAttribute('aria-hidden','true'); panel.append(garnish);
    }); card.append(panel,content); const add=document.createElement('button'); add.className='order-add'; add.textContent=drink.price===null?'Price to be announced':'Add'; add.disabled=drink.price===null; add.addEventListener('click',()=>window.OrderUI.customize(drink.id)); card.append(add); grid.append(card);
  });
  section.append(grid);byId('categories').append(section);
});
const heroObserver=new IntersectionObserver(([entry])=>{heroVisible=entry.isIntersecting;updateFloating()},{threshold:0});
heroObserver.observe(stage);
document.addEventListener('visibilitychange',updateFloating);
function openHash(){const index=signatures.findIndex(drink=>'#'+drink.id===decodeURI(location.hash));if(index>=0)show(index,index>=selected?1:-1)}
window.addEventListener('hashchange',openHash);
show(0);setMotion(paused);openHash();
if (!paused && !animations.length) {
  const openingScene = scenes[selected];
  const artwork = [...openingScene.querySelectorAll('img')];
  Promise.allSettled(artwork.map(image => image.decode())).then(() => {
    if (!paused && !animations.length && scenes[selected] === openingScene) {
      introduceDrink(openingScene, true);
    }
  });
}

const cardObserver = new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    const card=entry.target;
    cardObserver.unobserve(card);
    if (!paused) card.animate([{opacity:0,transform:'translateY(20px)'},{opacity:1,transform:'translateY(0)'}],{duration:600,fill:'backwards',delay:(Array.from(card.parentNode.children).indexOf(card)%3)*80,easing:'cubic-bezier(.16,1,.3,1)'});
  }
},{threshold:.12});
document.querySelectorAll('.drink-card').forEach(card=>cardObserver.observe(card));
tabs.addEventListener('click',event=>{
  const link=event.target.closest('a'); if(!link)return;
  const section=document.querySelector(link.getAttribute('href'));
  if(section&&!paused) section.querySelector('h3').animate([{opacity:.45},{opacity:1}],{duration:800});
});
const fullscreenButton = byId('fullscreen');
if (document.fullscreenEnabled && document.documentElement.requestFullscreen) {
  fullscreenButton.hidden = false;
  fullscreenButton.addEventListener('click', async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    } catch (error) {
      console.warn('Fullscreen could not be opened:', error);
    }
  });
  document.addEventListener('fullscreenchange', () => {
    const active = Boolean(document.fullscreenElement);
    fullscreenButton.setAttribute('aria-pressed', String(active));
    fullscreenButton.setAttribute('aria-label', active ? 'Exit fullscreen' : 'Enter fullscreen');
    fullscreenButton.title = active ? 'Exit fullscreen' : 'Enter fullscreen';
  });
  fullscreenButton.title = 'Enter fullscreen';
}


// Interface motion leaves each element visible when animation is unavailable or paused.
function animateHeroDetails() {
  interfaceAnimations.forEach(animation => animation.cancel());
  interfaceAnimations = [];
  if (paused || media.matches) return;
  document.querySelectorAll('.copy .eyebrow, .copy h1, .copy p, .copy strong, .drink-profile').forEach((element, index) => {
    interfaceAnimations.push(element.animate(
      [{opacity:0, transform:'translateY(14px)'}, {opacity:1, transform:'translateY(0)'}],
      {duration:480, delay:index * 35, fill:'backwards', easing:'cubic-bezier(.16,1,.3,1)'}
    ));
  });
}
if (!paused) animateHeroDetails();

const sectionMotion = new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    sectionMotion.unobserve(entry.target);
    if (paused || media.matches) continue;
    const animation = entry.target.animate(
      [{opacity:.25, transform:'translateY(24px)'}, {opacity:1, transform:'translateY(0)'}],
      {duration:720, easing:'cubic-bezier(.16,1,.3,1)'}
    );
    interfaceAnimations.push(animation);
  }
}, {threshold:.15});
document.querySelectorAll('.menu-intro, .category-section h3, .story h2, .ingredient-section h2, .ingredient-row article, footer').forEach(element => sectionMotion.observe(element));

window.OrderData.init(drinks); window.OrderUI.init();

const primaryNav=document.querySelector('.primary-nav');
const navLine=primaryNav.querySelector('.nav-line');
const navLinks=[...primaryNav.querySelectorAll('a')];
function setPrimaryLink(link){
  if (!link || link.getClientRects().length === 0) return;
  const changed = !link.hasAttribute('aria-current');
  if (changed) {
    navLinks.forEach(item => item.removeAttribute('aria-current'));
    link.setAttribute('aria-current','page');
  }
  if (!navLine.getClientRects().length) return;
  navLine.style.transform='translateX('+link.offsetLeft+'px) scaleX('+link.offsetWidth+')';
}
primaryNav.addEventListener('click',event=>{const link=event.target.closest('a');if(link)setPrimaryLink(link)});
const navSections=['top','stage','full-menu','story'].map(id=>document.getElementById(id));
let scrollFrame = 0;
let priorScroll = window.scrollY;
let lastHeroProgress = -1;
function updateScroll() {
  scrollFrame = 0;
  const y = window.scrollY;
  const height = Math.max(innerHeight, 1);
  const maxScroll = Math.max(document.documentElement.scrollHeight - height, 1);
  let active = 0;
  navSections.forEach((section, index) => {
    if (section.getBoundingClientRect().top <= height * .35) active = index;
  });
  setPrimaryLink(navLinks[active]);
  const progress = paused ? 0 : Math.min(Math.max(y / height, 0), 1);
  if (progress !== lastHeroProgress) {
    document.documentElement.style.setProperty('--scroll', progress);
    lastHeroProgress = progress;
  }
  const header = byId('header');
  header.classList.toggle('compact', y > height * .6);
  header.classList.toggle('menu-header', y > height * .65);
  if (paused || y <= height || header.contains(document.activeElement) || header.classList.contains('mobile-open')) {
    header.classList.remove('header-hidden');
  } else if (Math.abs(y - priorScroll) > 2) {
    header.classList.toggle('header-hidden', y > priorScroll);
  }
  header.style.setProperty('--progress', Math.min(Math.max(y / maxScroll, 0), 1));
  priorScroll = y;
}
function scheduleScroll() {
  if (!scrollFrame) scrollFrame = requestAnimationFrame(updateScroll);
}
addEventListener('scroll', scheduleScroll, {passive:true});
addEventListener('resize', scheduleScroll);
byId('motion').addEventListener('click', scheduleScroll);
media.addEventListener('change', scheduleScroll);
updateScroll();
