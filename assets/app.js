(function(){
var b=document.querySelector('.menu'),n=document.getElementById('nav');
b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o)});
var f=document.getElementById('quote');if(!f)return;
f.addEventListener('submit',function(e){e.preventDefault();var s=document.getElementById('status');s.textContent='Sending...';
fetch(f.action,{method:'POST',body:new FormData(f),headers:{Accept:'application/json'}}).then(function(r){
if(r.ok){f.reset();s.textContent='Thanks. Your message was sent and we\u2019ll reply by email.'}else{s.textContent='Something went wrong. Please check the form and try again.'}
}).catch(function(){s.textContent='Could not send. Check your connection and try again.'})});
})();
