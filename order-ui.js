window.OrderUI = (() => {
  let overlay, panel, previousFocus, editing=-1, draft, checkout={method:'Pickup',time:'As soon as possible',payment:'Cash'}, step=0;
  const state=()=>OrderStore.get(), money=OrderPricing.money.bind(OrderPricing);
  const el=(tag,text,cls)=>{const node=document.createElement(tag);if(text!==undefined)node.textContent=text;if(cls)node.className=cls;return node};
  const button=(text,fn,cls)=>{const b=el('button',text,cls);b.type='button';b.addEventListener('click',fn);return b};
  const motionOff=()=>document.body.classList.contains('still') || matchMedia('(prefers-reduced-motion: reduce)').matches;
  function setBackgroundInert(value) {
    document.querySelectorAll('body > header, body > main, body > footer').forEach(node => { node.inert = value; });
  }
  function open(title) {
    if(overlay.hidden){previousFocus=document.activeElement;document.body.classList.add('order-open');setBackgroundInert(true);overlay.hidden=false;}
    panel.replaceChildren(); const head=el('div',undefined,'order-head'); const heading=el('h2',title);heading.id='order-title';
    head.append(heading,button('Close',close,'order-close'));panel.append(head);panel.focus();
  }
  function close() {
    if(location.hash==='#checkout' && panel.querySelector('.custom-stage')) {checkoutScreen();return}
    overlay.hidden=true;document.body.classList.remove('order-open');setBackgroundInert(false);if(['#cart','#checkout'].includes(location.hash)||location.hash.startsWith('#order/'))history.replaceState(null,'',location.pathname+location.search);previousFocus?.focus();}
  function route(hash) {if(location.hash===hash)renderRoute();else location.hash=hash;}
  function field(labelText,value,onChange,type='text',max) {
    const label=el('label',labelText,'order-field'), input=el('input');input.type=type;input.value=value||'';if(max)input.maxLength=max;
    input.addEventListener('input',()=>onChange(input.value));label.append(input);return label;
  }
  function group(title,values,current,onChange,format=x=>x) {
    const set=el('fieldset',undefined,'option-group'),legend=el('legend',title),row=el('div',undefined,'option-row');set.append(legend,row);
    values.forEach(value=>{const label=el('label',undefined,'option-pill'),input=el('input');input.type='radio';input.name='opt-'+title;input.value=value;input.checked=value===current;input.addEventListener('change',()=>onChange(value));label.append(input,el('span',format(value)));row.append(label)});return set;
  }
  function toast(message,action,fn) {
    const box=document.getElementById('order-toast');box.replaceChildren(document.createTextNode(message));
    if(action)box.append(button(action,fn)); box.classList.add('show');clearTimeout(toast.timer);toast.timer=setTimeout(()=>box.classList.remove('show'),5000);
  }
  function flyToCart(image) {
    const from=image.getBoundingClientRect(),to=document.getElementById('cart-button').getBoundingClientRect();
    const flying=image.cloneNode();flying.className='flying-drink';Object.assign(flying.style,{left:from.left+'px',top:from.top+'px',width:from.width+'px',height:from.height+'px'});document.body.append(flying);
    const dx=to.left+to.width/2-from.left-from.width/2,dy=to.top-from.top;
    const animation=flying.animate([{transform:'translate(0,0) scale(1)',opacity:1},{transform:'translate('+dx*.55+'px,'+(dy*.5-90)+'px) scale(.65)',opacity:1,offset:.55},{transform:'translate('+dx+'px,'+dy+'px) scale(.12)',opacity:0}],{duration:650,easing:'ease-in-out'});
    animation.finished.catch(()=>{}).finally(()=>flying.remove());
  }
  function customize(id,index=-1) {
    const drink=OrderData.get(id);if(!drink || drink.cents===null || drink.soldOut)return;
    editing=index;draft=index>=0?structuredClone(state().cart[index]):{drinkId:id,size:'Regular',temperature:drink.temperature,ice:'Regular',sugar:'50%',milk:drink.options.defaultMilk,addons:[],notes:'',quantity:1};
    renderCustomize();
  }
  function renderCustomize() {
    const drink=OrderData.get(draft.drinkId);
    open(drink.frenchName);
    const head=panel.firstElementChild, title=head.firstElementChild;
    const stage=el('section',undefined,'custom-stage'), art=el('div',undefined,'custom-art');
    stage.style.setProperty('--tint',drink.palette?.paper||'#ded1be');
    panel.style.setProperty('--studio-tint', drink.palette?.paper || '#ded1be');
    const img=el('img');img.src=drink.image;img.alt=drink.englishName;art.append(img);
    const info=el('div',undefined,'custom-info'),summary=el('p'),price=el('strong'),meter=el('meter');
    meter.min=0;meter.max=100;meter.ariaLabel='Sweetness';
    const tags=el('small');info.append(el('span',drink.category+' drink','custom-kicker'),title,el('p',drink.englishName,'custom-description'),tags,summary,meter,price);stage.append(art,info);
    if (editing < 0) {
      const available = OrderData.drinks.filter(d => d.cents !== null && !d.soldOut);
      if (available.length > 1) for (const direction of [-1, 1]) {
        const arrow = button(direction < 0 ? '‹' : '›', () => {
          const next = (available.findIndex(d => d.id === drink.id) + direction + available.length) % available.length;
          customize(available[next].id);
          panel.querySelector(direction < 0 ? '.studio-prev' : '.studio-next').focus();
        }, direction < 0 ? 'studio-prev' : 'studio-next');
        arrow.ariaLabel = direction < 0 ? 'Previous drink' : 'Next drink';
        art.append(arrow);
      }
    }
    const options=el('div',undefined,'custom-options'), foot=el('div',undefined,'custom-footer');
    panel.append(stage,options,foot);
    function choices(label,key,values,format){
      const set=group(label,values,draft[key],value=>{draft[key]=value;update()},format);
      set.dataset.option=key;options.append(set);return set;
    }
    const sizes=choices('Size','size',Object.keys(OrderData.sizes));
    sizes.querySelectorAll('.option-pill').forEach((label,i)=>{
      const size=OrderData.sizes[label.firstChild.value],delta=size.delta;
      const cup=el('i',undefined,'cup-icon');cup.style.scale=String(.74+i*.15);cup.ariaHidden='true';
      label.lastChild.prepend(cup);label.lastChild.append(el('small',size.ounces+' oz'),el('small',delta?(delta>0?'+':'−')+money(Math.abs(delta)):'Base price'));
    });
    const temperature=choices('Temperature','temperature',drink.options.temperatures);
    temperature.style.setProperty('--segments',drink.options.temperatures.length);
    const ice=choices('Ice level','ice',['No ice','Less','Regular','Extra']);
    ice.querySelectorAll('label span').forEach((node,i)=>{const cubes=el('small',i?'◇'.repeat(i):'–');cubes.ariaHidden='true';node.prepend(cubes)});
    const sugar=el('label',undefined,'custom-sugar'),bubble=el('output'),range=el('input');
    range.type='range';range.min=0;range.max=100;range.step=25;range.value=parseInt(draft.sugar);range.ariaLabel='Sugar level';
    range.oninput=()=>{draft.sugar=range.value+'%';update()};
    const sugarScale=el('div',undefined,'sugar-scale');sugarScale.setAttribute('aria-hidden','true');
    ['0%','25%','50%','75%','100%'].forEach(pct=>sugarScale.append(el('span',pct)));
    sugar.append(el('b','Sugar level'),bubble,range,sugarScale,el('p','Fruit and syrups add natural sweetness.'));options.append(sugar);
    if(drink.options.milk){
      const baseMilkCost=OrderData.milks[drink.options.defaultMilk]||0;
      choices('Milk','milk',Object.keys(OrderData.milks),m=>{
        const delta=Math.max(0,(OrderData.milks[m]||0)-baseMilkCost);
        return delta>0?m+' +'+money(delta):m;
      });
    }
    const addons=el('fieldset',undefined,'option-group'),legend=el('legend'),row=el('div',undefined,'option-row'),hint=el('small');addons.append(legend,row,hint);options.append(addons);
    Object.entries(OrderData.addons).forEach(([name,cost])=>{const label=el('label',undefined,'option-pill'),input=el('input');input.type='checkbox';input.value=name;input.checked=draft.addons.includes(name);input.onchange=()=>{draft.addons=[...row.querySelectorAll(':checked')].map(x=>x.value);update()};label.append(input,el('span',name+' +'+money(cost)));row.append(label)});
    const notes=el('details'),textarea=el('textarea'),count=el('small');textarea.maxLength=140;textarea.value=draft.notes;textarea.ariaLabel='Order note';textarea.oninput=()=>{draft.notes=textarea.value;count.textContent=draft.notes.length+' / 140'};textarea.oninput();notes.append(el('summary','Add a note'),textarea,count);options.append(notes);
    const quantity=el('div',undefined,'quantity'),num=el('span');
    const minus=button('−',()=>{draft.quantity--;update()}),plus=button('+',()=>{draft.quantity++;update()});minus.ariaLabel='Decrease quantity';plus.ariaLabel='Increase quantity';quantity.append(minus,num,plus);
    const add=button('',async()=>{
      if(add.disabled)return;add.disabled=true;
      const itemCopy=structuredClone(draft);
      if(editing>=0){state().cart[editing]=itemCopy;}
      else{
        const keyOf=x=>JSON.stringify([x.drinkId,x.size,x.temperature,x.temperature==='Iced'?x.ice:'',x.milk,[...x.addons].sort(),(x.notes||'').trim()]);
        const match=state().cart.find(x=>keyOf(x)===keyOf(itemCopy) && x.quantity+itemCopy.quantity<=10);
        if(match) match.quantity+=itemCopy.quantity;
        else state().cart.push(itemCopy);
      }
      OrderStore.save();add.textContent='✓';if(!motionOff()){await new Promise(resolve=>setTimeout(resolve,210));if(!img.isConnected||overlay.hidden)return;if(editing<0)flyToCart(img)}
      const wasEdit=editing>=0;close();if(wasEdit && location.hash==='#cart')cart();toast(wasEdit?'Changes saved':'Added · ',wasEdit?null:'View order',()=>route('#cart'));
    },'order-primary');foot.append(quantity,add);
    let frame=0,shown=OrderPricing.item(draft);
    price.setAttribute('aria-live','polite');
    function update(){
      temperature.style.setProperty('--segment',drink.options.temperatures.indexOf(draft.temperature));
      sugar.style.setProperty('--sugar',parseInt(draft.sugar)+'%');
      ice.disabled=draft.temperature==='Hot';
      img.style.scale=({Small:.86,Regular:1,Large:1.12})[draft.size];
      summary.textContent=[draft.size,draft.temperature,draft.sugar+' sugar',drink.options.milk?draft.milk+' milk':'',draft.addons.length?'+'+draft.addons.length+' add-on':''].filter(Boolean).join(' · ');
      tags.textContent=[draft.temperature,...drink.tags,...(drink.ingredients.some(x=>/espresso|matcha|green tea|black tea|earl grey/i.test(x))?['Caffeinated']:[])].join('  ·  ');
      bubble.textContent=draft.sugar;range.setAttribute('aria-valuetext',parseInt(draft.sugar)+' percent sugar');meter.value=parseInt(draft.sugar);
      legend.textContent='Add-ons · '+draft.addons.length+' of 3 selected';hint.textContent=draft.addons.length===3?'Remove an add-on to choose another.':'';
      row.querySelectorAll('input').forEach(x=>x.disabled=!x.checked&&draft.addons.length===3);
      num.textContent=draft.quantity;minus.disabled=draft.quantity<=1;plus.disabled=draft.quantity>=10;
      const total=OrderPricing.item(draft),prefix=editing>=0?'Save changes':'Add to order';price.textContent=money(total);add.ariaLabel=prefix+' · '+money(total);
      cancelAnimationFrame(frame);const from=shown,start=performance.now();
      function tick(now){const t=motionOff()?1:Math.min(1,(now-start)/170);shown=Math.round(from+(total-from)*t);add.textContent=prefix+' · '+money(shown);if(t<1&&shown!==total)frame=requestAnimationFrame(tick)}
      tick(start);
    }
    update();
    let y;stage.onpointerdown=e=>{y=undefined;if(e.target.closest('button')||innerWidth>=900)return;y=e.clientY;stage.setPointerCapture(e.pointerId)};stage.onpointerup=e=>{if(innerWidth<900&&e.clientY-y>65)close()};
    if(!motionOff())Array.from(options.children).forEach((child,i)=>interfaceAnimations.push(child.animate([{opacity:.4,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:230,delay:i*40,fill:'backwards'})));
  }
  function itemSummary(item) {return [item.size,item.temperature,item.sugar+' sugar',item.temperature==='Iced'?item.ice+' ice':'',OrderData.get(item.drinkId).options.milk?item.milk+' milk':'',...item.addons,item.notes].filter(Boolean).join(' · ')}
  function totals(container,delivery=false) {
    const t=OrderPricing.totals(state().cart,state().promo,delivery);
    [['Subtotal',t.subtotal],['Discount',-t.discount],['Demo tax (8%)',t.tax],['Delivery',t.fee],['Total',t.total]].forEach(([name,value])=>{if(!value && ['Discount','Delivery'].includes(name))return;const line=el('div',undefined,'total-line');line.append(el('span',name),el('strong',money(value)));container.append(line)});
  }
  function cart() {
    open('Your order');const body=el('div',undefined,'order-body');panel.append(body);
    if(!state().cart.length){body.append(el('p','Your order is empty.'),button('Explore the menu',()=>{close();location.hash='#full-menu'},'order-primary'));}
    const totalLines = el('div');
    const refreshTotals = () => { totalLines.replaceChildren(); totals(totalLines); };
    state().cart.forEach(item => {
      const drink = OrderData.get(item.drinkId);
      if (!drink) return;
      const card = el('article', undefined, 'cart-item'), img = el('img');
      img.src = drink.image; img.alt = '';
      const info = el('div'), cost = el('strong'), count = el('span');
      const actions = el('div', undefined, 'cart-actions');
      const minus = button('−', () => changeQuantity(-1));
      const plus = button('+', () => changeQuantity(1));
      function updateRow() {
        count.textContent = item.quantity;
        cost.textContent = money(OrderPricing.item(item));
        minus.disabled = item.quantity <= 1;
        plus.disabled = item.quantity >= 10;
      }
      function changeQuantity(delta) {
        item.quantity = Math.max(1, Math.min(10, Number(item.quantity) + delta));
        updateRow();
        refreshTotals();
        OrderStore.save();
      }
      function remove() {
        const index = state().cart.indexOf(item);
        if (index < 0) return;
        state().cart.splice(index, 1);
        const nextFocus = card.nextElementSibling?.querySelector('.cart-actions button:last-child')
          || card.previousElementSibling?.querySelector('.cart-actions button:last-child');
        card.remove();
        OrderStore.save();
        if (state().cart.length) { refreshTotals(); nextFocus?.focus({preventScroll:true}); }
        else cart();
        toast('Removed · ', 'Undo', () => {
          state().cart.splice(index, 0, item);
          OrderStore.save();
          if (location.hash === '#cart') cart();
          document.getElementById('order-toast').classList.remove('show');
          document.getElementById('order-toast').replaceChildren();
        });
      }
      updateRow();
      actions.append(minus, count, plus, button('Edit', () => customize(item.drinkId, state().cart.indexOf(item))),
        button('Duplicate', () => {state().cart.push(structuredClone(item)); OrderStore.save(); cart();}),
        button('Remove', remove));
      info.append(el('h3', drink.frenchName), el('p', itemSummary(item)), cost, actions);
      card.append(img, info); body.append(card);
    });
    if(state().cart.length){
      let promoDraft=state().promo||'';
      const promo=field('Demo promo code',promoDraft,v=>promoDraft=v);
      body.append(promo,button('Apply code',()=>{
        const code=promoDraft.trim().toUpperCase();
        if(!code){state().promo='';OrderStore.save();toast('Promo cleared');cart();return}
        if(OrderData.promos[code]){state().promo=code;OrderStore.save();toast('Promo applied');cart()}
        else{toast('Code not recognized')}
      }));
      body.append(totalLines);refreshTotals();body.append(el('p','Try WELCOME10 for 10% off. Tax and fees are demo amounts.','order-hint'),button('Continue to checkout',()=>{step=0;route('#checkout')},'order-primary'));
    }
    body.append(button('My orders',orders,'order-secondary'),button('Saved drinks',favorites,'order-secondary'));
  }
  function pickupSlots(now=Date.now()) {
    // Cambodia uses UTC+7 year-round. Round up after a 20-minute preparation window.
    const local = new Date(now + 7*3600000);
    const midnight = Date.UTC(local.getUTCFullYear(),local.getUTCMonth(),local.getUTCDate());
    const first = Math.ceil((local.getTime()-midnight+20*60000)/900000)*15;
    const {open,close} = OrderData.storeHours;
    const slots=[];
    for(let day=0;day<2;day++){
      const date=new Date(midnight+day*86400000).toISOString().slice(0,10);
      for(let minute=open*60;minute<close*60;minute+=15){
        if(day*1440+minute>=first)slots.push(date+' · '+String(Math.floor(minute/60)).padStart(2,'0')+':'+String(minute%60).padStart(2,'0'));
      }
    }
    return slots;
  }
  function checkoutScreen(error='') {
    if(!state().cart.length){route('#cart');return} open(['Pickup or delivery','Your details','Payment','Review'][step]);
    const body=el('div',undefined,'order-body');panel.append(body,el('p','Demo only, no real payment is taken.','demo-notice'));
    body.append(el('p','Step '+(step+1)+' of 4','order-hint'));
    if(error){const e=el('p',error,'order-error');e.setAttribute('role','alert');body.append(e)}
    if(step===0){
      body.append(group('How would you like your order?',['Pickup','Delivery'],checkout.method,v=>{checkout.method=v;checkoutScreen()}));
      if(checkout.method==='Pickup'){const slots=pickupSlots();if(!slots.includes(checkout.time))checkout.time=slots[0];const select=el('select');slots.forEach(v=>{const o=el('option',v);o.value=v;o.selected=checkout.time===v;select.append(o)});select.onchange=()=>checkout.time=select.value;const l=el('label','Pickup time · Cambodia time (09:00–18:00)','order-field');l.append(select);body.append(l)}
      else ['address','city','postal'].forEach(key=>body.append(field(({address:'Street address',city:'City',postal:'Postal code'})[key],checkout[key],v=>checkout[key]=v)));
    }
    if(step===1)body.append(button('Use sample details',()=>{
      Object.assign(checkout,{name:'Demo Guest',phone:'012345678',email:'guest@example.com'});
      checkoutScreen();
    },'order-secondary'));
    if(step===1)[['name','Name','text'],['phone','Phone','tel'],['email',checkout.method==='Pickup'?'Email (optional)':'Email','email']].forEach(([key,label,type])=>body.append(field(label,checkout[key],v=>checkout[key]=v,type)));
    if(step===2){body.append(group('Payment',['Cash','Card (demo)','QR payment (demo)'],checkout.payment,v=>{checkout.payment=v;checkoutScreen()}));body.append(el('p',checkout.payment==='Cash'?'Cash selected for this demo order.':checkout.payment==='QR payment (demo)'?'This demo does not request a QR payment.':'This demo does not collect card details.','order-hint'))}
    if(step===3){body.append(el('p',checkout.method+' · '+(checkout.method==='Pickup'?checkout.time:checkout.address+', '+checkout.city)),el('p',[checkout.name,checkout.phone,checkout.email].filter(Boolean).join(' · ')),el('p',checkout.payment));state().cart.forEach((item,index)=>{
      const row=el('article',undefined,'review-item'), name=OrderData.get(item.drinkId).frenchName;
      const edit=button('Edit',()=>customize(item.drinkId,index),'order-secondary');
      edit.ariaLabel='Edit '+name+', item '+(index+1);
      row.append(el('strong',name+' × '+item.quantity+' · '+money(OrderPricing.item(item))),el('p',itemSummary(item)),edit);
      body.append(row);
    });totals(body,checkout.method==='Delivery')}
    const nav=el('div',undefined,'checkout-actions');if(step>0)nav.append(button('Back',()=>{step--;checkoutScreen()},'order-secondary'));
    nav.append(button(step===3?'Place demo order':'Continue',async event=>{
      if(step===0&&checkout.method==='Delivery'&&(!checkout.address?.trim()||!checkout.city?.trim()||!checkout.postal?.trim()))return checkoutScreen('Enter your street address, city and postal code.');
      if(step===1){
        const inputs=body.querySelectorAll('.order-field input');
        const messages=[
          checkout.name?.trim() ? '' : 'Enter your name.',
          /^\+?\d{7,15}$/.test((checkout.phone||'').replace(/[\s()-]/g,'')) ? '' : 'Enter a phone number with 7 to 15 digits.',
          (!checkout.email && checkout.method==='Pickup') || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(checkout.email||'') ? '' : 'Enter a valid email address.'
        ];
        body.querySelectorAll('.order-error').forEach(node=>node.remove());
        inputs.forEach((input,i)=>{
          input.removeAttribute('aria-invalid');input.removeAttribute('aria-describedby');
          if(!messages[i])return;
          const hint=el('small',messages[i],'order-error');hint.id='detail-error-'+i;
          input.after(hint);input.setAttribute('aria-invalid','true');input.setAttribute('aria-describedby',hint.id);
        });
        const invalid=body.querySelector('[aria-invalid=true]');
        if(invalid){invalid.focus();return}
      }
      if(step===3 && checkout.method==='Pickup' && !pickupSlots().includes(checkout.time)){
        step=0;return checkoutScreen('Your pickup time has passed. Choose a new time.');
      }
      if(step<3){step++;checkoutScreen();return}
      event.currentTarget.disabled=true;
      try {
        const order=await OrderAPI.placeOrder({
          items:structuredClone(state().cart),
          totals:OrderPricing.totals(state().cart,state().promo,checkout.method==='Delivery'),
          method:checkout.method,
          time:checkout.method==='Pickup'?checkout.time:'',
          address:checkout.method==='Delivery'?[checkout.address,checkout.city,checkout.postal].filter(Boolean).join(', '):'',
          customer:{name:checkout.name||'',phone:checkout.phone||'',email:checkout.email||''},
          payment:checkout.payment,
          promo:state().promo||''
        });
        state().orders.unshift(order);state().cart=[];state().promo='';OrderStore.save();route('#order/'+order.id);
      }catch(e){checkoutScreen(e.message||'Unable to place the demo order. Please try again.')}
    },'order-primary'));body.append(nav);
  }
  function orders(){open('My orders');const body=el('div',undefined,'order-body');panel.append(body);if(!state().orders.length)body.append(el('p','No demo orders yet.'));state().orders.forEach(order=>body.append(button('Order #'+order.id,()=>route('#order/'+order.id),'order-secondary')))}
  function orderDetails(id){const order=state().orders.find(o=>o.id===id);if(!order){open('Order not found');panel.append(button('My orders',orders));return}open('Order #'+id);const body=el('div',undefined,'order-body');panel.append(body);body.append(el('p','Your demo order is confirmed.'));
    if(order.method==='Pickup' && order.time)body.append(el('p','Pickup · '+order.time));
    if(order.method==='Delivery' && order.address)body.append(el('p','Delivery · '+order.address));
    if(order.payment)body.append(el('p','Payment · '+order.payment));
    order.items.forEach(item=>{const drink=OrderData.get(item.drinkId);if(drink)body.append(el('strong',drink.frenchName+' × '+item.quantity),el('p',itemSummary(item)))});
    body.append(el('strong',money(order.totals.total)),button('Reorder',()=>{state().cart.push(...structuredClone(order.items));OrderStore.save();route('#cart')},'order-primary'),button('My orders',orders,'order-secondary'))}
  function favorites(){open('Saved drinks');const body=el('div',undefined,'order-body');panel.append(body);if(!state().favorites.length)body.append(el('p','Save drinks from the menu to find them here.'));state().favorites.forEach(id=>{const d=OrderData.get(id);if(d)body.append(button(d.frenchName,()=>customize(id),'order-secondary'))})}
  function renderRoute(){if(location.hash==='#cart')cart();else if(location.hash==='#checkout')checkoutScreen();else if(location.hash.startsWith('#order/'))orderDetails(location.hash.slice(7));else if(!overlay.hidden)close()}
  function init() {
    overlay=document.getElementById('order-overlay');panel=document.getElementById('order-panel');
    document.getElementById('hero-order').onclick=()=>customize(signatures[selected].id);
    document.getElementById('cart-button').onclick=()=>route('#cart');
    overlay.querySelector('.order-backdrop').onclick=close;
    document.addEventListener('keydown',e=>{if(overlay.hidden)return;if(e.key==='Escape'){e.preventDefault();close()}if(e.key==='Tab'){const nodes=[...panel.querySelectorAll('button:not(:disabled),input:not(:disabled),select:not(:disabled),textarea:not(:disabled),a[href],summary')];if(!nodes.length){e.preventDefault();return}const first=nodes[0],last=nodes[nodes.length-1];if(e.shiftKey&&(document.activeElement===first||document.activeElement===panel)){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}}});
    const updateBadge=s=>{document.getElementById('cart-count').textContent=s.cart.reduce((sum,item)=>sum+item.quantity,0)};
    OrderStore.subscribe(updateBadge);updateBadge(state());
    window.addEventListener('hashchange',renderRoute);renderRoute();
    document.querySelectorAll('.drink-card').forEach(card=>{const id=card.dataset.drinkId,drink=OrderData.get(id);if(drink.soldOut){const add=card.querySelector('.order-add');add.textContent='Back tomorrow';add.disabled=true;const explore=card.querySelector('.explore');if(explore)explore.disabled=true}const fav=button(state().favorites.includes(id)?'♥':'♡',()=>{const list=state().favorites;const i=list.indexOf(id);if(i<0)list.push(id);else list.splice(i,1);fav.textContent=i<0?'♥':'♡';fav.setAttribute('aria-pressed',String(i<0));OrderStore.save();if(selectedFilters.has('Saved'))document.getElementById('menu-search').dispatchEvent(new Event('input'))},'favorite');fav.setAttribute('aria-label','Save '+drink.frenchName);fav.setAttribute('aria-pressed',String(state().favorites.includes(id)));card.append(fav)});
    const filters=['Dairy-free','Vegan','Caffeine-free','Hot','Iced','Saved'], selectedFilters=new Set(), filterBox=document.getElementById('menu-filters');
    const searchable=value=>value.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
    function filter(){const q=searchable(document.getElementById('menu-search').value);document.querySelectorAll('.drink-card').forEach(card=>{const d=OrderData.get(card.dataset.drinkId), ingredients=d.ingredients.join(' ').toLowerCase();const dairy=/\b(?:milk|cream|butter)\b/.test(ingredients.replace(/oat milk|coconut milk/g,''));const flags={'Saved':state().favorites.includes(d.id),'Dairy-free':!dairy,'Vegan':!dairy&&!/honey/.test(ingredients),'Caffeine-free':!/espresso|coffee|matcha|green tea|black tea|earl grey|chocolate/.test(ingredients),'Hot':d.options.temperatures.includes('Hot'),'Iced':d.options.temperatures.includes('Iced')};card.hidden=!(searchable(d.frenchName+' '+d.englishName+' '+ingredients).includes(q)&&[...selectedFilters].every(f=>flags[f]))})}
    filters.forEach(f=>{const b=button(f,()=>{selectedFilters.has(f)?selectedFilters.delete(f):selectedFilters.add(f);b.setAttribute('aria-pressed',String(selectedFilters.has(f)));filter()},'filter-pill');b.setAttribute('aria-pressed','false');filterBox.append(b)});document.getElementById('menu-search').addEventListener('input',filter);
  }
  return {init,customize};
})();
