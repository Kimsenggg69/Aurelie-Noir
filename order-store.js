window.OrderStore = (() => {
  const key='aurelie-order-demo-v1';
  const defaults=()=>({cart:[],orders:[],favorites:[],promo:''});
  let state=defaults(), listeners=[];
  try { const saved=JSON.parse(localStorage.getItem(key)); if(saved) state={...defaults(),...saved}; } catch (_) {}
  function notify() { listeners.forEach(fn=>fn(state)); }
  function save() { try { localStorage.setItem(key,JSON.stringify(state)); } catch (_) {} notify(); }
  window.addEventListener('storage',event=>{if(event.key===key){try{state={...defaults(),...JSON.parse(event.newValue || '{}')};notify()}catch(_){}}});
  return {get:()=>state, save, subscribe(fn){listeners.push(fn);return()=>listeners=listeners.filter(x=>x!==fn)}};
})();
