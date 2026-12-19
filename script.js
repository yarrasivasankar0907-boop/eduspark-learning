let student = null;
let savedJobs = 0;
let interviewStep = 0;

function showPage(page){
 document.querySelectorAll('.view').forEach(v=>v.classList.add('hidden'));
 document.getElementById(page).classList.remove('hidden');
 document.getElementById('navigation').classList.remove('show');
 window.scrollTo({top:0,behavior:'smooth'});
 if(page==='support'){
  if(!student){alert('Please login first.');showPage('login');return;}
  document.getElementById('supportName').value=student.name;
  document.getElementById('supportEmail').value=student.email;
 }
}
function toggleMenu(){document.getElementById('navigation').classList.toggle('show')}
function updateNav(){
 document.getElementById('loginNav').classList.toggle('hidden',!!student);
 document.getElementById('signupNav').classList.toggle('hidden',!!student);
 document.getElementById('dashboardNav').classList.toggle('hidden',!student);
 document.getElementById('logoutNav').classList.toggle('hidden',!student);
}
function protectedPage(page){
 if(!student){alert('Please login or register to continue.');showPage('login');}
 else showPage(page);
}
function signupUser(e){
 e.preventDefault();
 student={name:document.getElementById('studentName').value,email:document.getElementById('studentEmail').value};
 updateNav();
 document.getElementById('welcome').textContent='Welcome back, '+student.name+'!';
 showPage('dashboard');
 alert('Demo account created for this browser session.');
}
function loginUser(e){
 e.preventDefault();
 const email=document.getElementById('loginEmail').value;
 student={name:email.split('@')[0],email:email};
 updateNav();
 document.getElementById('welcome').textContent='Welcome back, '+student.name+'!';
 showPage('dashboard');
 alert('Demo login successful. Real authentication is not connected.');
}
function logout(){student=null;updateNav();showPage('home');alert('You have logged out.');}

const questions={
 'Aptitude':{q:'If 5 workers complete a task in 10 days, how many days will 10 workers take at the same rate?',a:['2 days','5 days','10 days','20 days'],correct:1,explain:'Double the workers means half the time: 5 days.'},
 'Logical Reasoning':{q:'Find the next number: 2, 4, 8, 16, __',a:['18','24','32','36'],correct:2,explain:'Each number is multiplied by 2. The next number is 32.'},
 'Verbal Ability':{q:'Choose the correct synonym for “Abundant”.',a:['Rare','Plentiful','Empty','Small'],correct:1,explain:'Abundant means plentiful or available in large quantities.'},
 'Technical Knowledge':{q:'Which data structure follows the FIFO principle?',a:['Stack','Queue','Tree','Graph'],correct:1,explain:'A queue follows First In, First Out.'},
 'HR Questions':{q:'What is a good way to answer “Tell me about yourself”?',a:['Share unrelated personal details','Give a brief professional introduction','Only say your name','Avoid answering'],correct:1,explain:'Give a concise introduction covering your education, skills and career interests.'},
 'Course-Specific':{q:'What should guide your preparation for a role in your chosen field?',a:['Only memorising answers','Relevant subject knowledge and practical skills','Ignoring the job description','Avoiding practice'],correct:1,explain:'Build relevant knowledge and practical skills for the target role.'}
};
function startPractice(category){
 const q=questions[category];
 document.getElementById('questionArea').classList.remove('hidden');
 document.getElementById('questionCategory').textContent=category.toUpperCase();
 document.getElementById('questionText').textContent=q.q;
 document.getElementById('answerResult').textContent='';
 document.getElementById('questionOptions').innerHTML=q.a.map((a,i)=>`<label class="option"><input type="radio" name="practiceAnswer" value="${i}"> ${a}</label>`).join('');
 document.getElementById('questionArea').dataset.category=category;
 document.getElementById('questionArea').scrollIntoView({behavior:'smooth'});
}
function checkAnswer(){
 const selected=document.querySelector('input[name="practiceAnswer"]:checked');
 if(!selected){alert('Please select an answer.');return;}
 const q=questions[document.getElementById('questionArea').dataset.category];
 const result=document.getElementById('answerResult');
 result.textContent=Number(selected.value)===q.correct?'✓ Correct! ':'✗ Not quite. ';
 result.textContent+=q.explain;
 result.style.cssText='margin-top:15px;padding:12px;background:#f1edff;border-radius:9px;font-size:13px;color:#39218c';
}
const interviewQuestions=[
 'Tell me about yourself and your educational background.',
 'What are your strongest skills, and how have you developed them?',
 'Describe a challenge you faced while learning and how you handled it.',
 'Why are you interested in this job role?'
];
function startInterview(){
 interviewStep=0;
 document.getElementById('interviewBox').classList.remove('hidden');
 document.getElementById('aiQuestion').textContent=interviewQuestions[0];
 document.getElementById('interviewAnswer').value='';
 document.getElementById('interviewAnswer').classList.remove('hidden');
 document.getElementById('interviewFeedback').textContent='';
}
function nextInterviewQuestion(){
 const answer=document.getElementById('interviewAnswer').value.trim();
 if(!answer){alert('Please type your answer.');return;}
 interviewStep++;
 if(interviewStep<interviewQuestions.length){
  document.getElementById('aiQuestion').textContent=interviewQuestions[interviewStep];
  document.getElementById('interviewAnswer').value='';
  document.getElementById('interviewFeedback').textContent='Answer recorded in this demo. Continue to the next question.';
 }else{
  document.getElementById('aiQuestion').textContent='Interview practice completed!';
  document.getElementById('interviewAnswer').classList.add('hidden');
  document.getElementById('interviewFeedback').textContent='You completed the sample interview. Real AI evaluation and personalised feedback will be connected later.';
 }
}
function resumeDemo(){
 const f=document.getElementById('resumeFile').files[0];
 const box=document.getElementById('resumeMessage');
 box.classList.remove('hidden');
 box.textContent=f?'File selected: '+f.name+'. AI resume analysis will be enabled when the backend is connected.':'Please select a resume file first.';
}
function saveJob(button){
 if(button.textContent==='Saved'){button.textContent='Save Job';savedJobs--;}
 else{button.textContent='Saved';savedJobs++;}
 document.getElementById('savedCount').textContent=savedJobs;
}
function filterJobs(){
 const query=document.getElementById('jobSearch').value.toLowerCase();
 document.querySelectorAll('.job').forEach(job=>{
  job.style.display=job.dataset.title.toLowerCase().includes(query)?'flex':'none';
 });
}
function submitSupport(e){
 e.preventDefault();
 document.getElementById('supportResult').classList.remove('hidden');
 document.getElementById('supportResult').textContent='Your demo enquiry has been submitted on this screen. Secure storage and support email delivery will be connected later.';
 e.target.reset();
}
updateNav();
