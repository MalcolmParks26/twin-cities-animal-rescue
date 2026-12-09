'use strict';
const form = document.getElementById('contact-form');
const topic = document.getElementById('topic');
const help = document.getElementById('topic-help');
const status = document.getElementById('form-status');
const key = 'tcar-inquiry-topic';
const guidance = {Adoption:'Tell us which animal you are interested in and any adoption questions.',Volunteering:'Tell us your availability and the type of volunteer work you enjoy.',Fostering:'Tell us about your household and fostering availability.',General:'Tell us how we can help.'};
function updateTopic() {
  help.textContent = guidance[topic.value] || 'Choose a topic for guidance. Only the topic is remembered for this browser tab.';
}
try { const saved = sessionStorage.getItem(key); if (saved && Object.hasOwn(guidance,saved)) topic.value=saved; } catch (error) {}
updateTopic();
topic.addEventListener('change', () => {
  updateTopic();
  try { if (topic.value) sessionStorage.setItem(key, topic.value); else sessionStorage.removeItem(key); } catch (error) {}
});
document.getElementById('clear-topic').addEventListener('click', () => {
  topic.value=''; updateTopic();
  try { sessionStorage.removeItem(key); } catch (error) {}
  status.textContent='Saved topic cleared.';
});
form.addEventListener('invalid', event => {
  const label = event.target.labels?.[0]?.textContent || 'this field';
  status.textContent='Please check '+label.replace(/:$/, '')+' — '+event.target.validationMessage;
}, true);
form.addEventListener('submit', event => {
  event.preventDefault();
  status.textContent='Your form passed validation. No message was sent in this demonstration.';
});