const quizData = [
  { type:"single", question:"What is 2 + 2?", options:["3","4","5"], answer:"4" },
  { type:"single", question:"Capital of India?", options:["Delhi","Mumbai","Chennai"], answer:"Delhi" },
  { type:"multi", question:"Select programming languages", options:["HTML","Java","CSS","Python"], answer:["Java","Python"] },
  { type:"text", question:"HTML stands for ____", answer:"hypertext markup language" }
];

let current=0, score=0, answered=false, timeLeft=10, timerInterval;

const quiz=document.getElementById("quiz");
const nextBtn=document.getElementById("nextBtn");
const result=document.getElementById("result");
const progress=document.getElementById("progress");
const timerEl=document.getElementById("timer");

function startTimer(){
  clearInterval(timerInterval);
  timeLeft=10;
  timerEl.innerText=`Time left: ${timeLeft}s`;

  timerInterval=setInterval(()=>{
    timeLeft--;
    timerEl.innerText=`Time left: ${timeLeft}s`;

    if(timeLeft<=0){
      clearInterval(timerInterval);
      if(!answered){
        answered=true;
        showCorrect(quizData[current].answer);
        nextBtn.disabled=false;
      }
    }
  },1000);
}

function loadQuestion(){
  answered=false;
  nextBtn.disabled=true;

  let q=quizData[current];
  progress.innerText=`Question ${current+1} / ${quizData.length}`;
  quiz.innerHTML=`<h3>${q.question}</h3>`;

  startTimer();

  if(q.type==="single"){
    q.options.forEach(opt=>{
      let div=document.createElement("div");
      div.className="option";
      div.innerText=opt;

      div.onclick=()=>{
        if(answered) return;
        answered=true;
        clearInterval(timerInterval);

        if(opt===q.answer){
          div.classList.add("correct");
          score++;
        } else {
          div.classList.add("wrong");
        }

        highlightCorrect(q.answer);
        nextBtn.disabled=false;
      };

      quiz.appendChild(div);
    });
  }

  if(q.type==="multi"){
    let selected=[];

    q.options.forEach(opt=>{
      let div=document.createElement("div");
      div.className="option";
      div.innerText=opt;

      div.onclick=()=>{
        if(answered) return;

        if(selected.includes(opt)){
          selected=selected.filter(x=>x!==opt);
          div.style.background="#333";
        } else {
          selected.push(opt);
          div.style.background="#555";
        }
      };

      quiz.appendChild(div);
    });

    let submitBtn=document.createElement("button");
    submitBtn.innerText="Submit Answer";

    submitBtn.onclick=()=>{
      if(answered) return;
      answered=true;
      clearInterval(timerInterval);

      let correctAnswers=q.answer;
      let isCorrect = correctAnswers.every(a => selected.includes(a)) &&
                      selected.every(a => correctAnswers.includes(a));

      if(isCorrect) score++;

      highlightCorrect(q.answer);
      nextBtn.disabled=false;
    };

    quiz.appendChild(submitBtn);
  }

  if(q.type==="text"){
    let input=document.createElement("input");
    input.placeholder="Type answer...";
    input.style.width="100%";

    let submitBtn=document.createElement("button");
    submitBtn.innerText="Submit Answer";

    submitBtn.onclick=()=>{
      if(answered) return;
      answered=true;
      clearInterval(timerInterval);

      let val=input.value.toLowerCase().trim();
      if(val.includes(q.answer)) score++;

      showCorrect(q.answer);
      nextBtn.disabled=false;
    };

    quiz.appendChild(input);
    quiz.appendChild(submitBtn);
  }
}

function highlightCorrect(ans){
  document.querySelectorAll('.option').forEach(opt=>{
    if(Array.isArray(ans)){
      if(ans.includes(opt.innerText)) opt.classList.add('correct');
    } else {
      if(opt.innerText===ans) opt.classList.add('correct');
    }
  });
}

function showCorrect(ans){
  let info=document.createElement("div");
  info.innerHTML=`Correct Answer: <b>${Array.isArray(ans)?ans.join(', '):ans}</b>`;
  quiz.appendChild(info);
}

nextBtn.onclick=()=>{
  current++;

  if(current<quizData.length){
    loadQuestion();
  } else {
    quiz.innerHTML="";
    nextBtn.style.display="none";
    timerEl.innerText="";
    progress.innerText="";
    result.innerHTML=`<h3>Your Score: ${score}/${quizData.length}</h3>`;
  }
};

loadQuestion();