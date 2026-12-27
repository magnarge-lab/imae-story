/* Run after markup. Store only the viewer's selected palette on their browser. */
(() => {
 const key = 'imaeSiteThemeV2';
 const root = document.documentElement;
 const stylesheet = document.getElementById('imae-rose-theme');
 const button = document.getElementById('imae-theme-toggle');
 if (!stylesheet || !button) return;
 const read = () => root.dataset.imaeTheme === 'green' ? 'green' : 'rose';
 const describe = () => {
   const rose = read() === 'rose';
   const thai = root.lang === 'th';
   const label = thai ? (rose ? 'เขียวเข้ม' : 'โรสเบจ') : (rose ? 'Heritage Green' : 'Rose Beige');
   button.querySelector('span').textContent=label;
   button.setAttribute('aria-pressed', String(rose));
   button.setAttribute('aria-label', thai ? (rose ? 'สลับกลับเป็นธีมเขียวเข้ม' : 'สลับเป็นธีมโรสเบจ') : (rose ? 'Switch to Heritage Green' : 'Switch to Rose Beige'));
   button.title=button.getAttribute('aria-label');
 };
 const apply = (mode,remember) => {
   root.dataset.imaeTheme=mode;
   stylesheet.media=mode==='rose'?'all':'not all';
   if(remember){try{localStorage.setItem(key,mode)}catch(_){}}
   describe();
 };
 button.addEventListener('click',()=>apply(read()==='rose'?'green':'rose',true));
 new MutationObserver(describe).observe(root,{attributes:true,attributeFilter:['lang']});
 apply(read(),false);
})();
