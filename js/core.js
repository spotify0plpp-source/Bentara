const CFG={sekolah:"",tim:""};
const $=s=>document.querySelector(s),app=$("#app");
const st={get(k,d){try{return JSON.parse(localStorage.getItem("bt_"+k))??d}catch(e){return d}},set(k,v){try{localStorage.setItem("bt_"+k,JSON.stringify(v))}catch(e){}}};
const toast=m=>{const t=$("#toast");t.textContent=m;t.style.display="block";clearTimeout(toast.i);toast.i=setTimeout(()=>t.style.display="none",2200)};
const R=[["beranda","Beranda"],["bela-negara","Tentang Bela Negara"],["belajar","Pusat Pembelajaran"],["inovasi","Inovasi Teknologi"],["simulasi","Simulasi"],["kuis","Kuis"],["misi","Misi"],["tutor","AI Tutor"]];
$("#nav").innerHTML=R.map((r,i)=>`<a href="#${r[0]}" data-r="${r[0]}" style="--i:${i}">${r[1]}</a>`).join("");
$("#mb").onclick=()=>{const o=$("#nav").classList.toggle("open");$("#mb").textContent=o?"Tutup":"Menu";$("#mb").setAttribute("aria-expanded",o)};
