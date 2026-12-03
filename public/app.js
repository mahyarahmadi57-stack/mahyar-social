const KEY = "mahyar-social-v1";
const defaults = {
  businesses: [{id:"b1",name:"مصالح ساختمانی مهیار احمدی",category:"مصالح ساختمانی",website:"",phone:"09127149304",info:"فروش عمده و جزئی مصالح ساختمانی؛ تأمین از انبار و کارخانه. قیمت و موجودی فقط از اطلاعات تأییدشده اعلام شود."}],
  active:"b1",
  channels:[
    {name:"Instagram",type:"تبلیغات و معرفی محصول",mode:"با تأیید مدیر"},
    {name:"WhatsApp",type:"لیست قیمت و اطلاعیه",mode:"دستی"},
    {name:"Rubika",type:"لیست قیمت و اطلاعیه",mode:"دستی"},
    {name:"Telegram",type:"قابل تنظیم",mode:"دستی"},
    {name:"Bale",type:"قابل تنظیم",mode:"دستی"}
  ],
  posts:[],sites:[],
  ai:{provider:"openai",mode:"پیشنهاد پاسخ برای تأیید مدیر",tone:"حرفه‌ای و محترمانه",authority:"محدود",instructions:"قیمت، موجودی، زمان ارسال و شرایط فروش را حدس نزن. فقط از اطلاعات تأییدشده کسب‌وکار استفاده کن و در نبود اطلاعات، موضوع را به مدیر ارجاع بده."}
};
let state = load();
function load(){try{return {...defaults,...JSON.parse(localStorage.getItem(KEY)||"{}")}}catch{return structuredClone(defaults)}}
function save(){localStorage.setItem(KEY,JSON.stringify(state));renderAll()}
function activeBiz(){return state.businesses.find(x=>x.id===state.active)||state.businesses[0]}
function esc(s=""){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
const $=id=>document.getElementById(id);
function go(view){document.querySelectorAll(".view").forEach(x=>x.classList.toggle("active",x.id==="view-"+view));document.querySelectorAll(".nav-item").forEach(x=>x.classList.toggle("active",x.dataset.view===view));const titles={dashboard:"داشبورد",business:"کسب‌وکارها",social:"شبکه‌های اجتماعی",content:"مدیریت محتوا",websites:"مدیریت سایت‌ها",seo:"مدیریت سئو",ai:"مرکز هوش مصنوعی",settings:"تنظیمات"};$("pageTitle").textContent=titles[view]||"داشبورد"}
document.querySelectorAll(".nav-item").forEach(b=>b.addEventListener("click",()=>go(b.dataset.view)));
document.querySelectorAll("[data-go]").forEach(b=>b.addEventListener("click",()=>go(b.dataset.go)));
function renderBusinesses(){
  $("businessSelect").innerHTML=state.businesses.map(b=>`<option value="${esc(b.id)}" ${b.id===state.active?"selected":""}>${esc(b.name)}</option>`).join("");
  const b=activeBiz();$("bizName").value=b.name||"";$("bizCategory").value=b.category||"";$("bizWebsite").value=b.website||"";$("bizPhone").value=b.phone||"";$("bizInfo").value=b.info||"";
  $("statBusinesses").textContent=state.businesses.length;
}
$("businessSelect").addEventListener("change",e=>{state.active=e.target.value;save();renderAll()});
$("addBusiness").addEventListener("click",()=>{const name=prompt("نام کسب‌وکار جدید را وارد کنید:");if(!name?.trim())return;const b={id:"b"+Date.now(),name:name.trim(),category:"",website:"",phone:"",info:""};state.businesses.push(b);state.active=b.id;save();go("business")});
$("saveBusiness").addEventListener("click",()=>{const b=activeBiz();Object.assign(b,{name:$("bizName").value.trim(),category:$("bizCategory").value.trim(),website:$("bizWebsite").value.trim(),phone:$("bizPhone").value.trim(),info:$("bizInfo").value.trim()});save();alert("اطلاعات کسب‌وکار ذخیره شد.")});
function renderChannels(){
 $("channelList").innerHTML=state.channels.map((c,i)=>`<article class="channel-card"><div><div class="channel-title">${esc(c.name)}</div><small>تنظیم مستقل برای این کسب‌وکار</small></div><label>نوع محتوا<select data-ch-type="${i}">${["قابل تنظیم","لیست قیمت","تبلیغات و معرفی محصول","اطلاعیه","مقاله و لینک سایت","پشتیبانی و پاسخ‌گویی"].map(v=>`<option ${c.type===v?"selected":""}>${v}</option>`).join("")}</select></label><label>روش انتشار<select data-ch-mode="${i}">${["دستی","با تأیید مدیر","خودکار (پس از اتصال API)"].map(v=>`<option ${c.mode===v?"selected":""}>${v}</option>`).join("")}</select></label><small>وضعیت: تعریف‌شده، اتصال واقعی انجام نشده</small></article>`).join("");
 document.querySelectorAll("[data-ch-type]").forEach(el=>el.addEventListener("change",e=>{state.channels[+e.target.dataset.chType].type=e.target.value;persistOnly()}));
 document.querySelectorAll("[data-ch-mode]").forEach(el=>el.addEventListener("change",e=>{state.channels[+e.target.dataset.chMode].mode=e.target.value;persistOnly()}));
 $("statChannels").textContent=state.channels.length;
}
function persistOnly(){localStorage.setItem(KEY,JSON.stringify(state))}
function renderPosts(){
 $("postChannels").innerHTML=state.channels.map(c=>`<label><input type="checkbox" value="${esc(c.name)}" checked> ${esc(c.name)}</label>`).join("");
 $("postList").innerHTML=state.posts.filter(p=>p.biz===state.active).map(p=>`<div class="post-item"><div><b>${esc(p.title)}</b><small>${esc(p.type)} · ${esc(p.channels.join("، "))} · ${new Date(p.date).toLocaleDateString("fa-IR")}</small></div><span class="tag">پیش‌نویس</span></div>`).join("")||'<div class="muted">هنوز پیش‌نویسی ثبت نشده است.</div>';
 $("statPosts").textContent=state.posts.length;
}
$("savePost").addEventListener("click",()=>{const title=$("postTitle").value.trim(),body=$("postBody").value.trim();if(!title||!body)return alert("عنوان و متن محتوا را وارد کنید.");const channels=[...document.querySelectorAll("#postChannels input:checked")].map(x=>x.value);state.posts.unshift({id:Date.now(),biz:state.active,title,body,type:$("postType").value,channels,date:new Date().toISOString()});$("postTitle").value="";$("postBody").value="";save();alert("پیش‌نویس ذخیره شد.")});
$("aiDraft").addEventListener("click",()=>{const p=$("postBody").value.trim();$("aiPrompt").value="برای کسب‌وکار "+activeBiz().name+" یک متن مناسب برای "+$("postType").value+" بنویس. موضوع: "+($("postTitle").value||p||"معرفی خدمات") ;go("ai")});
function renderSites(){
 $("siteList").innerHTML=state.sites.filter(s=>s.biz===state.active).map(s=>`<div class="site-item"><div><b>${esc(s.name)}</b><small>${esc(s.url)} · ${esc(s.platform)}</small></div><span class="tag">ثبت‌شده؛ پایش فعال نیست</span></div>`).join("")||'<div class="muted">سایتی برای این کسب‌وکار ثبت نشده است.</div>';
 $("statSites").textContent=state.sites.length;
}
$("addSite").addEventListener("click",()=>{const name=$("siteName").value.trim(),url=$("siteUrl").value.trim();if(!name||!/^https?:\/\//i.test(url))return alert("نام سایت و آدرس معتبر با https:// وارد کنید.");state.sites.unshift({id:Date.now(),biz:state.active,name,url,platform:$("sitePlatform").value});$("siteName").value="";$("siteUrl").value="";save()});
function renderAI(){const a=activeBiz().ai||state.ai;$("aiProvider").value=a.provider||"openai";$("aiMode").value=a.mode||state.ai.mode;$("aiTone").value=a.tone||state.ai.tone;$("aiAuthority").value=a.authority||state.ai.authority;$("aiInstructions").value=a.instructions||state.ai.instructions}
$("saveAI").addEventListener("click",()=>{activeBiz().ai={provider:$("aiProvider").value,mode:$("aiMode").value,tone:$("aiTone").value,authority:$("aiAuthority").value,instructions:$("aiInstructions").value};save();alert("تنظیمات دستیار این کسب‌وکار ذخیره شد.")});
$("runAI").addEventListener("click",async()=>{const prompt=$("aiPrompt").value.trim();if(!prompt)return alert("درخواست را بنویسید.");$("aiStatus").textContent="در حال ارسال درخواست...";$("runAI").disabled=true;try{const a=activeBiz().ai||state.ai;const system=`نام کسب‌وکار: ${activeBiz().name}\nاطلاعات تأییدشده: ${activeBiz().info||"ارائه نشده"}\nلحن: ${a.tone}\nدستورالعمل: ${a.instructions}\nقیمت، موجودی یا سیاست تجاری را جعل نکن.`;const r=await fetch("/api/ai/chat",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({provider:a.provider,prompt,system})});const data=await r.json();if(!r.ok)throw new Error(data.error||"خطا");$("aiResult").textContent=data.text||"پاسخی دریافت نشد.";$("aiStatus").textContent="پاسخ از "+(data.provider==="anthropic"?"Claude":"OpenAI");}catch(e){$("aiResult").textContent=e.message+"\n\nبرای استفاده، سرور را اجرا و کلید API را در فایل .env وارد کنید.";$("aiStatus").textContent="اتصال برقرار نشد";}finally{$("runAI").disabled=false}});
$("exportData").addEventListener("click",()=>{const blob=new Blob([JSON.stringify(state,null,2)],{type:"application/json"}),a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="mahyar-social-backup.json";a.click();URL.revokeObjectURL(a.href)});
$("importData").addEventListener("change",async e=>{const f=e.target.files[0];if(!f)return;try{const d=JSON.parse(await f.text());if(!Array.isArray(d.businesses))throw Error();state={...defaults,...d};save();alert("بازیابی انجام شد.")}catch{alert("فایل پشتیبان معتبر نیست.")}e.target.value=""});
function renderAll(){renderBusinesses();renderChannels();renderPosts();renderSites();renderAI()}
$("year").textContent=new Date().getFullYear();renderAll();
