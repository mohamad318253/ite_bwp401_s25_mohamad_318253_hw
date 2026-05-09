const scrollBtn=document.getElementById('scrollTopBtn');
window.addEventListener('scroll',()=>{if(scrollBtn){scrollBtn.style.display=window.scrollY>200?'block':'none';}});
if(scrollBtn){scrollBtn.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));}
const contactForm=document.getElementById('contactForm');
if(contactForm){contactForm.addEventListener('submit',function(e){e.preventDefault();
const name=document.getElementById('name').value.trim();
const email=document.getElementById('email').value.trim();
const message=document.getElementById('message').value.trim();
const alertBox=document.getElementById('formAlert');
if(!name||!email||!message){alertBox.innerHTML='<div class="alert alert-danger">يرجى تعبئة جميع الحقول.</div>';return;}
alertBox.innerHTML='<div class="alert alert-success">تم إرسال الرسالة بنجاح!</div>'; contactForm.reset();});}
const categoryFilter=document.getElementById('categoryFilter');
if(categoryFilter){categoryFilter.addEventListener('change',function(){
const selected=this.value;
document.querySelectorAll('.event-card').forEach(card=>{
const category=card.dataset.category;
card.style.display=(selected==='all'||selected===category)?'block':'none';
});
localStorage.setItem('selectedCategory',selected);
});
const saved=localStorage.getItem('selectedCategory');
if(saved){categoryFilter.value=saved;categoryFilter.dispatchEvent(new Event('change'));}}
