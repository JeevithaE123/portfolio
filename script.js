const menuToggle=document.getElementById('menuToggle');
const navMenu=document.getElementById('navMenu');
menuToggle?.addEventListener('click',()=>{const open=navMenu.classList.toggle('open');menuToggle.setAttribute('aria-expanded',String(open));});
navMenu?.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{navMenu.classList.remove('open');menuToggle?.setAttribute('aria-expanded','false');}));
const modal=document.getElementById('certificateModal');
const modalImage=document.getElementById('modalImage');
const modalTitle=document.getElementById('modalTitle');
document.querySelectorAll('.cert-card').forEach(card=>card.addEventListener('click',()=>{modalTitle.textContent=card.dataset.title;modalImage.src=card.dataset.image;modal.classList.add('open');modal.setAttribute('aria-hidden','false');}));
function closeModal(){modal.classList.remove('open');modal.setAttribute('aria-hidden','true');modalImage.src='';}
document.getElementById('modalClose')?.addEventListener('click',closeModal);
modal?.addEventListener('click',event=>{if(event.target===modal)closeModal();});
document.addEventListener('keydown',event=>{if(event.key==='Escape')closeModal();});
document.getElementById('year').textContent=new Date().getFullYear();
