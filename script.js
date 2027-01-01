const toggle=document.querySelector('.menu-toggle');const nav=document.querySelector('.nav');if(toggle&&nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Close navigation':'Open navigation')});nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false')}))}const year=document.querySelector('#year');if(year)year.textContent=new Date().getFullYear();const revealTargets=document.querySelectorAll('.service-card,.project-card,.about-panel,.intro-grid,.company-card');revealTargets.forEach(el=>el.classList.add('reveal'));if('IntersectionObserver'in window){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.12});revealTargets.forEach(el=>observer.observe(el))}else{revealTargets.forEach(el=>el.classList.add('visible'))}
const enquiryForm=document.querySelector('#project-enquiry-form');
if(enquiryForm){
  enquiryForm.addEventListener('submit',async event=>{
    event.preventDefault();
    if(!enquiryForm.reportValidity())return;
    const submitButton=enquiryForm.querySelector('button[type="submit"]');
    const status=document.querySelector('#enquiry-status');
    const data=new FormData(enquiryForm);
    const payload={
      name:String(data.get('name')||'').trim(),
      email:String(data.get('email')||'').trim(),
      business:String(data.get('business')||'').trim(),
      projectType:String(data.get('project')||'').trim(),
      budget:String(data.get('budget')||'').trim(),
      timeline:String(data.get('timeline')||'').trim(),
      details:String(data.get('details')||'').trim()
    };
    if(payload.details.length<20){status.textContent='Please add at least 20 characters describing your project.';return}
    submitButton.disabled=true;
    submitButton.setAttribute('aria-busy','true');
    status.textContent='Submitting your enquiry securely…';
    try{
      const response=await fetch('https://sgp.cloud.appwrite.io/v1/tablesdb/blitzed-studio-db/tables/project_enquiries/rows',{
        method:'POST',
        headers:{
          'Content-Type':'application/json',
          'X-Appwrite-Project':'6b37432e00261bbff27d',
          'X-Appwrite-Response-Format':'1'
        },
        body:JSON.stringify({rowId:crypto.randomUUID(),data:payload})
      });
      const result=await response.json().catch(()=>({}));
      if(!response.ok)throw new Error(result.message||'The enquiry could not be saved.');
      enquiryForm.reset();
      status.textContent='Thank you — your enquiry has been submitted successfully. The Blitzed Studio team can now review it.';
    }catch(error){
      status.textContent=(error&&error.message?error.message:'Something went wrong.')+' Please try again later.';
    }finally{
      submitButton.disabled=false;
      submitButton.removeAttribute('aria-busy');
    }
  });
}