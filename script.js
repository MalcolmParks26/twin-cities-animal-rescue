'use strict';
const form = document.getElementById('contact-form');
const topic = document.getElementById('topic');
const subject = document.getElementById('subject');
const help = document.getElementById('topic-help');
const status = document.getElementById('form-status');
const key = 'tcar-inquiry-topic';
const subjectKey = 'tcar-suggested-subject';
const guidance = {Adoption:'Tell us which animal you are interested in and any adoption questions.',Volunteering:'Tell us your availability and the type of volunteer work you enjoy.',Fostering:'Tell us about your household and fostering availability.',General:'Tell us how we can help.'};
const suggestedSubjects = {Adoption:'Animal adoption inquiry',Volunteering:'Volunteer opportunities',Fostering:'Foster program inquiry',General:'General inquiry'};
const validators = {
 name: field => field.value.trim() ? '' : 'Please enter your full name.',
 email: field => !field.value.trim() ? 'Please enter your email address.' : field.validity.typeMismatch ? 'Please enter a valid email address.' : '',
 subject: field => field.value.trim() ? '' : 'Please enter a subject.',
 message: field => !field.value.trim() ? 'Please enter a message.' : field.value.trim().length < 10 ? 'Please enter at least 10 characters.' : ''
};
function updateTopic() {
 help.textContent = guidance[topic.value] || 'Choose a topic for guidance. The topic and suggested subject are remembered for this browser tab.';
}
function saveTopic() {
 try {
  if (topic.value) { sessionStorage.setItem(key,topic.value); sessionStorage.setItem(subjectKey,suggestedSubjects[topic.value]); }
  else { sessionStorage.removeItem(key); sessionStorage.removeItem(subjectKey); }
 } catch (error) {}
}
function restoreTopic() {
 try {
  const saved = sessionStorage.getItem(key), savedSubject = sessionStorage.getItem(subjectKey);
  if (saved && Object.hasOwn(guidance,saved)) {topic.value=saved; if(savedSubject===suggestedSubjects[saved]) subject.value=savedSubject;}
 } catch (error) {}
 updateTopic();
}
function validateField(id) {
 const field = document.getElementById(id), error = validators[id](field);
 document.getElementById(id+'-error').textContent=error;
 field.setAttribute('aria-invalid',error ? 'true':'false');
 return !error;
}
function validateForm() {
 const invalid = Object.keys(validators).filter(id=>!validateField(id));
 if (invalid.length) { status.textContent='Please correct the highlighted fields before submitting.'; document.getElementById(invalid[0]).focus(); return false; }
 return true;
}
form.noValidate=true;
restoreTopic();
topic.addEventListener('change',()=>{
 const previousSuggestion=Object.values(suggestedSubjects).includes(subject.value);
 if(!subject.value.trim() || previousSuggestion) subject.value=suggestedSubjects[topic.value] || '';
 updateTopic(); saveTopic();
 if(subject.getAttribute('aria-invalid')==='true') validateField('subject');
});
document.getElementById('clear-topic').addEventListener('click',()=>{
 if(Object.values(suggestedSubjects).includes(subject.value)) subject.value='';
 topic.value=''; updateTopic(); saveTopic(); status.textContent='Saved topic cleared.';
});
Object.keys(validators).forEach(id=>document.getElementById(id).addEventListener('input',()=>{
 if(document.getElementById(id).getAttribute('aria-invalid')==='true') validateField(id);
}));
form.addEventListener('submit',event=>{
 event.preventDefault();
 if(validateForm()) status.textContent='Your form passed validation. No message was sent in this demonstration.';
});
