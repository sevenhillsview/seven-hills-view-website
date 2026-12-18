/* ==========================================================================
   Seven Hills View — site scripts
   Plain JavaScript, no framework and no build step.
   1. Contact form: validates the fields, then sends the request to our
      info@ inbox via Web3Forms (with a prefilled email fallback if
      sending fails).
   2. Revenue Leak Calculator: updates the estimate as the sliders move.
   3. Sample report: the Proof section's sample report card opens a modal
      with a full fictional sample report.
   4. Legal sections: opens a policy <details> box when linked by #hash.
   ========================================================================== */
document.getElementById('contactForm').addEventListener('submit', function(e){
  e.preventDefault();
  var form = e.target;
  var name=document.getElementById('f-name').value.trim();
  var biz=document.getElementById('f-biz').value.trim();
  var contact=document.getElementById('f-contact').value.trim();
  var need=document.getElementById('f-need').value;
  var message=document.getElementById('f-msg').value.trim();
  var optin=document.getElementById('f-text-optin').checked ? 'Yes' : 'No';
  var status=document.getElementById('formStatus');
  var button=document.getElementById('submitBtn');
  function showStatus(ok, text){
    status.style.display='block';
    if(ok){
      status.style.background='#EEF5F0'; status.style.borderColor='#BFD8C6';
    } else {
      status.style.background='#FDF0EE'; status.style.borderColor='#E5B4AC';
    }
    status.textContent=text;
    status.scrollIntoView({behavior:'smooth',block:'center'});
  }
  if(!name||!biz||!contact){
    showStatus(false, 'Please add your name, business name, and a phone or email so we can reply.');
    return;
  }
  var originalText = button.textContent;
  button.disabled = true;
  button.textContent = 'Sending…';
  fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
    body: JSON.stringify({
      access_key: '2b102536-e434-4f13-8d4e-28b0a513ebb7',
      subject: 'Revenue Leak Report request — ' + biz,
      from_name: 'Seven Hills View Website',
      name: name,
      business: biz,
      contact: contact,
      need: need,
      message: message,
      'text-optin': optin,
      botcheck: ''
    })
  }).then(function(res){
    if(!res.ok){ throw new Error('Send failed'); }
    return res.json();
  }).then(function(data){
    if(!data || data.success !== true){ throw new Error('Send failed'); }
    button.disabled = false;
    button.textContent = originalText;
    form.reset();
    showStatus(true, 'Request received — thank you, ' + name + '. We’ll reply to ' + contact + ' within one business day with your free Revenue Leak Report. — Seven Hills View');
  }).catch(function(){
    button.disabled = false;
    button.textContent = originalText;
    var body = 'Name: ' + name + '\n'
      + 'Business: ' + biz + '\n'
      + 'Phone or email: ' + contact + '\n'
      + 'What I need most: ' + need + '\n'
      + 'Anything else: ' + message + '\n'
      + 'Text me about services: ' + optin;
    window.location.href = 'mailto:info@sevenhillsview.com'
      + '?subject=' + encodeURIComponent('Free Revenue Leak Report request')
      + '&body=' + encodeURIComponent(body);
    showStatus(false, 'We couldn’t send the form directly, so we’ve opened your email app with everything filled in — just press Send there and it comes straight to us. If nothing opened, email us at info@sevenhillsview.com.');
  });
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
// Sample report modal
(function(){
  var card=document.getElementById('sampleReportCard');
  var modal=document.getElementById('sampleModal');
  var closeBtn=document.getElementById('sampleModalClose');
  if(!card||!modal||!closeBtn){ return; }
  function openModal(){
    modal.classList.add('open');
    closeBtn.focus();
  }
  function closeModal(){
    modal.classList.remove('open');
    card.focus();
  }
  card.addEventListener('click', openModal);
  card.addEventListener('keydown', function(e){
    if(e.key==='Enter'||e.key===' '){ e.preventDefault(); openModal(); }
  });
  closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', function(e){
    if(e.target===modal){ closeModal(); }
  });
  document.addEventListener('keydown', function(e){
    if(e.key==='Escape' && modal.classList.contains('open')){ closeModal(); }
  });
})();
// Open legal box when linked from footer
function openLegal(){
  var h=window.location.hash.replace('#','');
  var el=document.getElementById(h);
  if(el && el.tagName==='DETAILS'){ el.open=true; }
}
window.addEventListener('hashchange', openLegal);
openLegal();
