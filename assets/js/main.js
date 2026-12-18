/* ==========================================================================
   Seven Hills View — site scripts
   Plain JavaScript, no framework and no build step.
   1. Contact form: validates the fields, then opens a Messenger chat with
      the Seven Hills View Facebook Page.
   2. Revenue Leak Calculator: updates the estimate as the sliders move.
   3. Legal sections: opens a policy <details> box when linked by #hash.
   ========================================================================== */
document.getElementById('contactForm').addEventListener('submit', function(e){
  e.preventDefault();
  var name=document.getElementById('f-name').value.trim();
  var biz=document.getElementById('f-biz').value.trim();
  var contact=document.getElementById('f-contact').value.trim();
  var status=document.getElementById('formStatus');
  if(!name||!biz||!contact){
    status.style.display='block';
    status.style.background='#FDF0EE'; status.style.borderColor='#E5B4AC';
    status.textContent='Please add your name, business name, and a phone or email so we can reply.';
    status.scrollIntoView({behavior:'smooth',block:'center'});
    return;
  }
  window.open('https://m.me/61596175393561','_blank');
  status.style.display='block';
  status.style.background='#EEF5F0'; status.style.borderColor='#BFD8C6';
  status.textContent='Messenger should now be open in a new tab, chatting with our Facebook Page — say hello and tell us about your business, and we’ll get your free Revenue Leak Report started. If it didn’t open, use the Messenger or email options on this page.';
  status.scrollIntoView({behavior:'smooth',block:'center'});
});
// Revenue Leak Calculator
(function(){
  var jobs=document.getElementById('calc-jobs');
  var missed=document.getElementById('calc-missed');
  var value=document.getElementById('calc-value');
  if(!jobs||!missed||!value){ return; }
  var jobsOut=document.getElementById('calc-jobs-out');
  var missedOut=document.getElementById('calc-missed-out');
  var valueOut=document.getElementById('calc-value-out');
  var total=document.getElementById('calc-total');
  function money(n){ return '$'+Math.round(n).toLocaleString('en-US'); }
  function update(){
    var j=parseFloat(jobs.value), m=parseFloat(missed.value), v=parseFloat(value.value);
    jobsOut.textContent=j;
    missedOut.textContent=m+'%';
    valueOut.textContent=money(v);
    total.textContent=money(j*(m/100)*v*4.33);
  }
  jobs.addEventListener('input',update);
  missed.addEventListener('input',update);
  value.addEventListener('input',update);
  update();
})();
// Open legal box when linked from footer
function openLegal(){
  var h=window.location.hash.replace('#','');
  var el=document.getElementById(h);
  if(el && el.tagName==='DETAILS'){ el.open=true; }
}
window.addEventListener('hashchange', openLegal);
openLegal();
