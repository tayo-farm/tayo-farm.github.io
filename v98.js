/* v98: رجّع شكل الداشبورد اللي كان على موبايل M55 — صورة المزرعة فوق، 520 فدان إجمالي، المزروع، آخر الأعمال، أزرار الخريطة.
   كل حاجة اتضافت بعد v69 لسه موجودة: شريط المزامنة، عمليات/مصروف/إيراد النهارده، تحذير المخزن، تقرير وعمالة الأسبوع، بطاقة تنزيل التطبيق. */
(function(){
R.home=function(){
 var d=today(),
     L=S.logs.filter(function(x){return x.date==d}),
     C=S.cash.filter(function(x){return x.date==d&&x.dir=='out'}),
     I=S.cash.filter(function(x){return x.date==d&&x.dir!='out'}),
     T=S.tasks.filter(function(t){return !t.end}),
     sum=function(a){return a.reduce(function(s,x){return s+num(x.amt)},0)};
 var B=Object.entries(balances()).filter(function(e){return e[1]<=0}).length;
 var A=vArea(),gt=A.reduce(function(s,a){return s+a[1]},0);
 var on=!!syCode(),t=SY.last?new Date(SY.last).toLocaleTimeString('ar-EG',{hour:'2-digit',minute:'2-digit'}):'';
 var h='<img class="cover" src="banner.jpg" alt="دير مواس">';
 h+='<div style="display:flex;align-items:center;gap:8px;font-size:12px;color:'+(SY.err?(SY.err[0]=='أ'?'#8a6d1d':'#c0392b'):'#5b6b4f')+';margin-bottom:8px"><span style="flex:1">☁️ '+(on?(SY.err||(t?'متزامن · '+t:'بيتزامن…')):'المزامنة مش متفعلة · الشغل على التليفون ده بس')+'</span><button class="tag" style="border:0" onclick="'+(on?"syncNow(true).then(render)":"syCodeDlg()")+'">'+(on?'تحديث':'تفعيل')+'</button></div>';
 h+='<div class="grid" style="grid-template-columns:repeat(3,1fr)"><div class="kpi"><b>520</b>فدان إجمالي</div><div class="kpi"><b>'+(Math.round((15+gt)*100)/100).toFixed(2)+'</b>فدان مزروع (صافي)</div><div class="kpi"><b>'+T.length+'</b>مهام شغالة</div></div>';
 h+='<div class="grid" style="grid-template-columns:repeat(3,1fr)"><div class="kpi"><b>'+L.length+'</b>عمليات النهارده</div><div class="kpi"><b>'+fmtM(sum(C))+'</b>مصروف النهارده</div><div class="kpi"><b>'+fmtM(sum(I))+'</b>إيراد النهارده</div></div>';
 if(B)h+='<div class="card" onclick="go(\'stores\')" style="cursor:pointer;background:#fdebd0;font-size:13px">⚠ '+B+' صنف خلصان في المخزن · دوس للتفاصيل</div>';
 h+='<h2>المزروع (العنب صافي من الشتلات · النخيل حسب الشيت)</h2>';
 h+='<div class="grid"><div class="plot" onclick="go(\'var\')" style="background:#2e7d32;cursor:pointer"><b>عنب</b><div class="n">'+(Math.round(gt*100)/100).toFixed(2)+' <span>فدان صافي</span></div><div style="font-size:11px;opacity:.9;margin-top:4px">'+A.map(function(a){return esc(a[0].split(' (')[0])+' '+(Math.round(a[1]*100)/100).toFixed(2)}).join(' · ')+'</div></div><div class="plot" onclick="go(\'var\')" style="background:#d32f2f;cursor:pointer"><b>نخيل (مجدول)</b><div class="n">15 <span>فدان</span></div><div style="font-size:11px;opacity:.9;margin-top:4px">حسب الشيت</div></div></div>';
 h+='<div class="card" style="margin-top:10px"><button class="btn" onclick="go(\'crops\')">+ سجّل شغل النهارده</button></div>';
 var last=feedAll().slice(0,10);if(last.length)h+='<h2>آخر الأعمال</h2><div class="card">'+last.map(function(r){return feedRow(r)}).join('')+'</div>';
 h+='<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px"><button class="btn s" onclick="go(\'land\')">🗺️ خريطة الأرض والقطع</button><button class="btn s" onclick="go(\'live\')">🛰️ الخريطة الحية</button></div>';
 h+='<div class="two" style="margin-top:4px"><button class="btn s" onclick="sub.team=&quot;rep&quot;;go(&quot;team&quot;)">📋 تقرير الأسبوع</button><button class="btn s" onclick="sub.team=&quot;labor&quot;;go(&quot;team&quot;)">👷 عمالة الأسبوع</button></div>';
 if(!isApp())h+='<div class="card" style="display:flex;align-items:center;gap:10px;background:#e6efd9;margin-top:10px"><div class="t" style="flex:1;font-size:13px"><b>نزّل التطبيق على موبايلك</b><div class="s" style="font-size:11px;color:#5b6b4f">أيقونة على الشاشة الرئيسية وبيفتح من غير متصفح</div></div><button class="btn" style="width:auto;margin:0;padding:10px 16px" onclick="installApp()">📲 تنزيل</button></div>';
 return h};
var v=document.getElementById('ver');if(v)v.textContent='v98 · اضغط للتحديث';
try{render()}catch(e){}
})();
