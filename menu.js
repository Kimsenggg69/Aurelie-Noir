(() => {
  const menu=document.querySelector('#full-menu');
  const sections=[...menu.querySelectorAll('.category-section')];
  const links=[...menu.querySelectorAll('.category-inner a')];
  const search=document.querySelector('#menu-search');
  const filters=document.querySelector('#menu-filters');
  const viewAll = document.createElement('a');
  viewAll.href = '#categories';
  viewAll.textContent = 'View All';
  if (links.length) links[0].before(viewAll);
  let category = null;
  viewAll.addEventListener('click', event => {
    event.preventDefault();
    category = null;
    refresh();
  });
  function button(label,action,cls){
    const element=document.createElement('button');
    element.type='button';element.textContent=label;element.className=cls||'';
    element.addEventListener('click',action);return element;
  }
  const reset=button('Clear filters',()=>{
    search.value='';
    filters.querySelectorAll('[aria-pressed=true]').forEach(b=>b.click());
    search.dispatchEvent(new Event('input'));
  },'filter-pill');
  const empty=document.createElement('p');empty.setAttribute('role','status');
  menu.querySelector('.menu-tools').append(reset);menu.querySelector('.categories').after(empty);
  function refresh(autoSelect=false){
    const matches=sections.map(s=>s.querySelectorAll('.drink-card:not([hidden])').length);
    if (category !== null && autoSelect && !matches[category] && matches.some(Boolean)) {
      category = matches.findIndex(Boolean);
    }
    if (category === null) viewAll.setAttribute('aria-current', 'true');
    else viewAll.removeAttribute('aria-current');
    sections.forEach((section, index) => {
      section.hidden = !matches[index] || (category !== null && category !== index);
      if (category === index) links[index].setAttribute('aria-current', 'true');
      else links[index].removeAttribute('aria-current');
      if (!section.hidden) pagers[index]();
    });
    const hasResults = category === null ? matches.some(Boolean) : matches[category];
    empty.textContent = hasResults ? '' : 'No matching drinks.';
    reset.hidden = !search.value && !filters.querySelector('[aria-pressed=true]');
  }
  const pagers=sections.map((section,i)=>{
    const grid=section.querySelector('.drink-grid');
    const controls=document.createElement('div');controls.className='menu-pages';
    const dots=document.createElement('div');
    function go(page){
      const cards=[...grid.querySelectorAll('.drink-card:not([hidden])')];
      const cols=Number(getComputedStyle(grid).getPropertyValue('--cols'));
      const card=cards[Math.max(0,page)*cols];if(!card)return;
      grid.scrollTo({left:card.offsetLeft-cards[0].offsetLeft,behavior:paused?'instant':'smooth'});
    }
    let page=0;
    const prev=button('‹',()=>go(page-1)),next=button('›',()=>go(page+1));
    prev.ariaLabel='Previous drinks';next.ariaLabel='Next drinks';controls.append(prev,dots,next);grid.after(controls);
    const all=button('Show more',()=>{grid.classList.toggle('expanded');update()},'view-all');section.append(all);
    grid.tabIndex=0;grid.ariaLabel=categories[i]+' drinks';
    grid.addEventListener('keydown',e=>{if(e.target===grid&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();go(page+(e.key==='ArrowRight'?1:-1))}});
    function update(){
      const count=grid.querySelectorAll('.drink-card:not([hidden])').length;
      const pages=Math.ceil(count/Number(getComputedStyle(grid).getPropertyValue('--cols')));
      page=grid.scrollLeft>0&&grid.scrollLeft>=grid.scrollWidth-grid.clientWidth-2?pages-1:Math.round(grid.scrollLeft/(grid.clientWidth+16))||0;
      controls.hidden=pages<2||grid.classList.contains('expanded');all.hidden=pages<2;
      all.textContent=grid.classList.contains('expanded')?'View less':'Show more';
      if(dots.children.length!==pages){dots.replaceChildren();for(let n=0;n<pages;n++){const dot=button('',()=>go(n),'dot');dot.ariaLabel='Page '+(n+1);dots.append(dot)}}
      [...dots.children].forEach((d,n)=>d.setAttribute('aria-current',String(n===page)));
      prev.disabled=page===0;next.disabled=page>=pages-1;
    }
    grid.addEventListener('scroll',update,{passive:true});
    links[i].addEventListener('click',e=>{e.preventDefault();category=i;refresh();grid.scrollLeft=0});
    return update;
  });
  for(const card of menu.querySelectorAll('.drink-card')){
    const drink = OrderData.get(card.dataset.drinkId);
    const word = document.createElement('span');
    word.className = 'product-word';
    word.setAttribute('aria-hidden', 'true');
    word.textContent = drink.frenchName.split(' ')[0];
    card.prepend(word);

    const content = card.querySelector('.card-content');
    const label = document.createElement('small');
    label.className = 'product-label';
    label.textContent = drink.temperature + ' · ' + drink.category;
    content.prepend(label);

    const details = document.createElement('details');
    const summary = document.createElement('summary');
    const panel = document.createElement('div');
    details.className = 'product-details';
    summary.textContent = 'Explore details';
    panel.className = 'detail-panel';
    panel.append(card.querySelector('.card-note'), card.querySelector('.ingredients'), card.querySelector('.card-meta span'));
    const explore = card.querySelector('.explore');
    if (explore) panel.append(explore);
    details.append(summary, panel);
    const actions = document.createElement('div');
    actions.className = 'product-actions';
    const add = card.querySelector('.order-add');
    if (!add.disabled) add.textContent = 'Customize';
    actions.append(details, add);
    card.append(actions);
  }
  search.placeholder='Search drinks or ingredients';
  search.addEventListener('input',()=>refresh(true));
  filters.addEventListener('click',()=>refresh(true));
  let resizeFrame=0;
  window.addEventListener('resize',()=>{if(!resizeFrame)resizeFrame=requestAnimationFrame(()=>{resizeFrame=0;refresh()})});
  document.addEventListener('click',e=>{
    const openDetails=menu.querySelectorAll('.product-details[open]');
    if(!openDetails.length)return;
    const inside=e.target.closest('.product-details');
    openDetails.forEach(d=>{if(d!==inside)d.open=false});
  });
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape')menu.querySelectorAll('.product-details[open]').forEach(d=>d.open=false);
  });
  refresh();
})();
const iconPaths={
 grid:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
 search:'M21 21l-6-6 M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0',
 leaf:'M3 20C1 8 9 3 21 3c0 12-7 18-16 15 M3 21L16 8',
 sprout:'M12 21v-9 M12 15C6 15 3 10 3 6c6 0 9 3 9 9 M12 12c0-6 4-9 9-9 0 6-4 9-9 9',
 bolt:'M14 2L4 14h7l-1 8 10-13h-7z',
 cup:'M3 9h14v5a6 6 0 0 1-6 6H9a6 6 0 0 1-6-6z M17 10h2a3 3 0 0 1 0 6h-2 M2 22h18',
 heart:'M12 21L4 13C-2 6 6 -1 12 6C18 -1 26 6 20 13Z',
 ice:'M12 2l9 5v10l-9 5-9-5V7z M3 7l9 5 9-5 M12 12v10',
 bean:'M5 19C0 12 8 1 16 3c9 2 5 16-4 18-3 1-5 0-7-2z M5 19c6-2 5-11 13-15',
 bubbles:'M10 16a4 4 0 1 1-8 0 4 4 0 0 1 8 0 M21 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0 M13 5a2 2 0 1 1-4 0 2 2 0 0 1 4 0',
 cart:'M2 3h3l3 12h11l3-9H6 M9 20h1 M17 20h1',
 bag:'M4 8h16v13H4z M8 10V7a4 4 0 0 1 8 0v3'
};
function menuIcon(name){
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
 svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');svg.classList.add('menu-icon');
 const path=document.createElementNS(svg.namespaceURI,'path');path.setAttribute('d',iconPaths[name]);svg.append(path);return svg;
}
const filterIcons={'Dairy-free':'leaf','Vegan':'sprout','Caffeine-free':'bolt','Hot':'cup','Iced':'ice','Saved':'heart'};
const categoryIcons={'View All':'grid','Signature':'cup','Coffee':'bean','Tea':'leaf','Sparkling':'bubbles','Hot & Cozy':'cup'};
document.querySelectorAll('#menu-filters button').forEach(b=>{const key=filterIcons[b.textContent.trim()];if(key)b.prepend(menuIcon(key))});
document.querySelectorAll('.category-inner a').forEach(a=>{const key=categoryIcons[a.textContent.trim()];if(key)a.prepend(menuIcon(key))});
document.querySelectorAll('.order-add:enabled,#cart-button').forEach(b=>b.prepend(menuIcon('cart')));
document.querySelector('#hero-order').prepend(menuIcon('bag'));
const searchJump=document.createElement('button');searchJump.type='button';searchJump.ariaLabel='Search menu';searchJump.className='search-jump';searchJump.append(menuIcon('search'));searchJump.onclick=()=>{location.hash='full-menu';document.querySelector('#menu-search').focus()};
document.querySelector('.header-actions').prepend(searchJump);
const toggle=document.createElement('button');toggle.type='button';toggle.className='menu-toggle';toggle.textContent='Menu';toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-controls','primary-nav');
const header=document.querySelector('#header');header.append(toggle);
toggle.onclick=()=>toggle.setAttribute('aria-expanded',String(header.classList.toggle('mobile-open')));
header.querySelector('.primary-nav').addEventListener('click',()=>{header.classList.remove('mobile-open');toggle.setAttribute('aria-expanded','false')});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&header.classList.contains('mobile-open')){header.classList.remove('mobile-open');toggle.setAttribute('aria-expanded','false');toggle.focus()}});

if (window.self !== window.top) document.querySelector('.device-preview-link')?.remove();
