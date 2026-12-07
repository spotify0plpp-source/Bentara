/* ===== ROUTER ===== */
function go(){pageIn();const r=(location.hash||"#beranda").slice(1),k=V[r]?r:"beranda";app.innerHTML=V[k]();document.title=(R.find(x=>x[0]==k)[1])+" — BENTARA";document.querySelectorAll("nav a").forEach(a=>a.classList.toggle("on",a.dataset.r==k));$("#nav").classList.remove("open");scrollTo(0,0);
if(k=="belajar"){modList();$("#q").oninput=modList}
if(k=="tutor"){const on=()=>{$("#od").className="dot"+(navigator.onLine?"":" off");$("#os").textContent=navigator.onLine?"Online. ":"Offline. "};on();addEventListener("online",on);addEventListener("offline",on);const h=st.get("chat",[]);if(h.length)h.forEach(m=>{const d=document.createElement("div");d.className="m "+m[0];d.textContent=m[1];$("#chat").append(d)});else say("b","Halo, aku asisten belajar BENTARA. Tanyakan sesuatu tentang bela negara atau teknologi.");
$("#cs").onclick=()=>send($("#ci").value);$("#ci").onkeydown=e=>{if(e.key=="Enter")send($("#ci").value)};$("#cc").onclick=()=>{st.set("chat",[]);go();toast("Percakapan dihapus")};document.querySelectorAll(".chip").forEach(b=>b.onclick=()=>send(b.dataset.c))}
if(k=="kuis")$("#qs").onclick=()=>{const c=$("#qc").value;const l=Q.filter(q=>!c||q[0]==c).sort(()=>Math.random()-.5).slice(0,10);runQuiz(l)};
if(k=="misi")document.querySelectorAll("[data-m]").forEach(c=>c.onchange=()=>{const p=st.get("mis",{});p[c.dataset.m]=c.checked;st.set("mis",p);toast(c.checked?"Langkah selesai":"Langkah dibatalkan")});
if(k=="simulasi")document.querySelectorAll("[data-sim]").forEach(b=>b.onclick=()=>runSim(b.dataset.sim));reveal()}
app.addEventListener("click",e=>{const d=e.target.dataset.done;if(d!==undefined){const p=st.get("mod",[]),i=+d;if(!p.includes(i)){p.push(i);st.set("mod",p);toast("Materi ditandai selesai")}modList();$("#pg").textContent=p.length+" dari "+MOD.length+" materi selesai"}});
const RM=matchMedia("(prefers-reduced-motion:reduce)").matches;
function count(el){const n=+el.dataset.n;if(RM){el.textContent=n;return}const t0=performance.now();(function f(t){const p=Math.min((t-t0)/1200,1);el.textContent=Math.round(n*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)})(t0)}
const io="IntersectionObserver"in window?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");e.target.querySelectorAll("[data-n]").forEach(count);io.unobserve(e.target)}}),{threshold:.15}):null;
function reveal(){app.querySelectorAll(".split,.stats,#app>details,#app>.soft,#app>h1").forEach(el=>{if(RM||!io){el.querySelectorAll("[data-n]").forEach(count);return}el.classList.add("rv");io.observe(el)})}
function pageIn(){app.style.animation="none";void app.offsetWidth;app.style.animation="";$("#mb").textContent="Menu";$("#mb").setAttribute("aria-expanded",false)}
document.addEventListener("pointerdown",e=>{const b=e.target.closest(".btn,.opt,.chip");if(!b||RM||b.disabled)return;const r=b.getBoundingClientRect(),s=Math.max(r.width,r.height)*2,p=document.createElement("span");p.className="rip";p.style.cssText=`width:${s}px;height:${s}px;left:${e.clientX-r.left-s/2}px;top:${e.clientY-r.top-s/2}px`;b.append(p);setTimeout(()=>p.remove(),600)});
addEventListener("scroll",()=>document.querySelector("header").classList.toggle("sc",scrollY>10),{passive:true});
if(!RM&&io){$("#ft").classList.add("rv");io.observe($("#ft"))}
(()=>{const l=$("#ld");if(!l)return;let seen;try{seen=sessionStorage.getItem("bt_ld")}catch(e){}if(RM||seen){l.remove();return}try{sessionStorage.setItem("bt_ld","1")}catch(e){}l.querySelector("b").innerHTML=[..."BENTARA"].map((c,i)=>`<span style="animation-delay:${i*60}ms">${c}</span>`).join("");setTimeout(()=>{l.classList.add("out");go();setTimeout(()=>l.remove(),500)},1200)})();
addEventListener("hashchange",go);go();

/* PWA: service worker untuk mode offline */
if("serviceWorker" in navigator&&location.protocol.indexOf("http")==0){addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}))}
