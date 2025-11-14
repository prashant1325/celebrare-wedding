
document.getElementById('demo-form').addEventListener('submit', function(e){
  e.preventDefault();
  const result = document.getElementById('form-result');
  result.textContent = 'Submitting...';
  const data = new FormData(e.target);
 
  setTimeout(()=>{
    result.textContent = 'Thanks ' + (data.get('name') || '') + '! Your demo info has been received.';
    e.target.reset();
  }, 700);
});
