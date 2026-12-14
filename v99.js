/* v99: تصغير أيقونات وكروت الرئيسية وبقائها مضغوطة زي موبايل M55.
   المقاس الأصغر على شاشة الرئيسية بس — باقي شاشات التطبيق زي ما هي.
   مفيش أي عنصر أو زر أو قسم اتشال: نفس محتوى v98 بالظبط بمقاس أصغر وأقرب لبعضه. */
(function(){
var css=[
 'body[data-tab=home] #sc{zoom:1.18}',
 'body[data-tab=home] main{padding:10px}',
 'body[data-tab=home] .cover{border-radius:10px;margin-bottom:8px;max-height:118px;object-fit:cover}',
 'body[data-tab=home] .grid{gap:6px;margin-bottom:6px}',
 'body[data-tab=home] .kpi{padding:7px 4px;font-size:10px;border-top-width:2px}',
 'body[data-tab=home] .kpi b{font-size:17px}',
 'body[data-tab=home] h2{font-size:12px;margin:10px 0 6px;padding-bottom:3px}',
 'body[data-tab=home] .plot{min-height:74px;padding:9px;border-radius:6px}',
 'body[data-tab=home] .plot .n{font-size:19px}',
 'body[data-tab=home] .plot .n span{font-size:10px}',
 'body[data-tab=home] .plot b{font-size:12px}',
 'body[data-tab=home] .card{padding:8px;margin-bottom:7px}',
 'body[data-tab=home] .btn{padding:9px;font-size:12.5px;margin-top:6px;border-radius:4px}',
 'body[data-tab=home] .btn.s{font-size:11.5px}',
 'body[data-tab=home] .row{padding:6px 0}',
 'body[data-tab=home] .row .t{font-size:12px}',
 'body[data-tab=home] .row .s{font-size:10px}',
 'body[data-tab=home] .dot{width:26px;height:26px;font-size:12px;border-radius:4px}',
 'body[data-tab=home] .tag{font-size:10px;padding:2px 7px}'
].join('\n');
var st=document.createElement('style');st.id='v99css';st.textContent=css;document.head.appendChild(st);
function mark(){try{document.body.setAttribute('data-tab',tab)}catch(e){}}
if(typeof render==='function'){
 var _r=render;
 window.render=function(){var o=_r.apply(this,arguments);mark();return o};
}
mark();
var v=document.getElementById('ver');if(v)v.textContent='v99 · اضغط للتحديث';
try{render()}catch(e){}
})();
