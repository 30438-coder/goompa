/* ไฟล์กลาง: Navbar + Footer + Lightbox + สีของธีม (ใช้ร่วมกันทุกหน้า) */
tailwind.config={theme:{extend:{colors:{navy:'#14284B',gold:'#C9972B',mist:'#F3F5F9'},fontFamily:{sans:['Sarabun','sans-serif'],head:['"Noto Serif Thai"','serif']}}}};
document.addEventListener('DOMContentLoaded',()=>{
const page=document.body.dataset.page;
const links=[['index','หน้าแรก'],['about','ประวัติส่วนตัว'],['projects','ผลงาน'],['activities','กิจกรรมและเกียรติบัตร'],['contact','ติดต่อ']];
document.getElementById('navbar').innerHTML=`<header class="bg-navy text-white sticky top-0 z-40 shadow"><div class="max-w-6xl mx-auto px-4 flex items-center justify-between h-16">
<a href="index.html" class="font-head font-bold text-lg">ณัฐธิดา · Portfolio</a>
<button id="menuBtn" class="md:hidden text-2xl" aria-label="เมนู">☰</button>
<nav id="menu" class="hidden md:flex gap-1 absolute md:static top-16 left-0 right-0 bg-navy flex-col md:flex-row p-2 md:p-0">${links.map(([p,t])=>`<a href="${p}.html" class="px-3 py-2 rounded ${p===page?'bg-white text-navy font-semibold':'hover:bg-white/10'}">${t}</a>`).join('')}</nav></div></header>`;
document.getElementById('menuBtn').onclick=()=>document.getElementById('menu').classList.toggle('hidden');
document.getElementById('footer').innerHTML=`<footer class="bg-navy text-white/80 mt-16"><div class="max-w-6xl mx-auto px-4 py-8 flex flex-col md:flex-row justify-between gap-3 text-sm">
<p>© 2026 นางสาวณัฐธิดา ใจดี · Student Portfolio สำหรับ TCAS รอบ Portfolio</p><p>nattida.portfolio@example.com · 081-234-5678</p></div></footer>`;
const lb=document.createElement('div');
lb.className='fixed inset-0 bg-black/85 z-50 hidden items-center justify-center p-4 cursor-zoom-out';
lb.innerHTML='<img class="max-h-[90vh] max-w-full rounded shadow-2xl" alt="">';
document.body.appendChild(lb);
lb.onclick=()=>{lb.classList.add('hidden');lb.classList.remove('flex')};
document.addEventListener('keydown',e=>{if(e.key==='Escape')lb.click()});
document.querySelectorAll('img[data-lightbox]').forEach(i=>{i.classList.add('cursor-zoom-in');i.onclick=()=>{lb.querySelector('img').src=i.dataset.full||i.src;lb.querySelector('img').alt=i.alt;lb.classList.remove('hidden');lb.classList.add('flex')}});
});
