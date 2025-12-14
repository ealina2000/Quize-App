const quizData = [
  {
    question: "What is the capital of India?",
    answers: [
      { text: "Mumbai", correct: false },
      { text: "Delhi", correct: true },
      { text: "Kolkata", correct: false },
      { text: "Chennai", correct: false }
    ]
  },

  {
    question: "Which language runs in a web browser?",
    answers: [
      { text: "Python", correct: false },
      { text: "C++", correct: false },
      { text: "Java", correct: false },
      { text: "JavaScript", correct: true }
    ]
  },

  {
    question: "What does HTML stand for?",
    answers: [
      { text: "Hyper Text Markup Language", correct: true },
      { text: "Home Tool Markup Language", correct: false },
      { text: "Hyperlink Text Mark Language", correct: false },
      { text: "Hyper Tool Management Language", correct: false }
    ]
  },

  {
    question: "Which CSS property changes text color?",
    answers: [
      { text: "font-style", correct: false },
      { text: "color", correct: true },
      { text: "background", correct: false },
      { text: "text-align", correct: false }
    ]
  },

  {
    question: "Which method converts JSON string to object?",
    answers: [
      { text: "JSON.parse()", correct: true },
      { text: "JSON.stringify()", correct: false },
      { text: "JSON.object()", correct: false },
      { text: "JSON.convert()", correct: false }
    ]
  }
];


const question = document.getElementById('question');
const options = document.querySelector('.options');
const questionNo = document.getElementById('question-num');
const timerel = document.querySelector('.timer');
const timerbar = document.getElementById('timer-bar');
const restartBtn = document.getElementById('restart-btn');



let currentQuestionIndex = 0;
let score = 0;

let timeLeft = 10;
let timerInterval;
let isAnswered = false;

// Timer-logic
function startTimer() {
  timeLeft = 10;  // Reset timer to 20 sec
  timerel.textContent = timeLeft;
  timerbar.style.width = "100%";

  clearInterval(timerInterval); // prevent multiple timers

  timerInterval = setInterval(() => {
    timeLeft--;
    timerel.textContent = timeLeft;

    // Update progress bar width
    const widthPercent = (timeLeft / 10) * 100;
    timerbar.style.width = widthPercent + "%";

    // When timer ends
    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      showAnswer();
      setTimeout(() => {
        showNextQuestion();
      }, 800);

    }
  }, 1000);
}

// Highlight the correct answer and disabled the the others options
function showAnswer() {
  const ansOptions = document.querySelectorAll('.option');

  ansOptions.forEach(opt => {
    if (opt.dataset.correct === "true") {
      opt.classList.add('correct');
    }
    opt.disabled = true;
  });
}

// select-answer logic
function selectAnswer(e) {
  const selectedOption = e.target;
  const isCorrect = selectedOption.dataset.correct === 'true';
  if (isCorrect) {
    score++;
    selectedOption.classList.add('correct');
  } else {
    selectedOption.classList.add('wrong');
    showAnswer();
  }
  isAnswered = true;
  setTimeout(showNextQuestion, 1000);
  clearInterval(timerInterval);
  return;
}

// show-options logic
function showOptions(currentQuestion) {
  currentQuestion.answers.forEach(ans => {
    const option = document.createElement('button');
    option.textContent = ans.text;
    option.classList.add('option');
    options.appendChild(option);

    option.dataset.correct = ans.correct;
    option.addEventListener('click', selectAnswer);

  });
}

// show-question logic
function showQuestion() {
  const currentQuestion = quizData[currentQuestionIndex];
  const questionNum = currentQuestionIndex + 1;
  questionNo.textContent = `Q.${questionNum} of ${quizData.length}`;
  question.innerHTML = currentQuestion.question;

  // CLEAR OLD OPTIONS
  options.innerHTML = "";

  showOptions(currentQuestion);
  startTimer();
}

// show-nextquestion logic
function showNextQuestion() {
  clearInterval(timerInterval);
  currentQuestionIndex++;
  if (currentQuestionIndex < quizData.length) {
    showQuestion();
  } else {
    question.innerHTML = `Score: ${score} / ${quizData.length} Quiz Completed 🎉`;
    options.innerHTML = "";
    // questionNo.textContent = `Score: ${score} / ${quizData.length}`;
    timerel.textContent = "0";
    timerbar.style.width = "0%";
    restartBtn.style.display = "block";
  }

}


function startQuiz() {
  currentQuestionIndex = -1;
  score = 0;
  showNextQuestion();
}
startQuiz();

function restartQuiz() {
  clearInterval(timerInterval);

  currentQuestionIndex = 0;
  score = 0;
  isAnswered = false;

  timerel.textContent = "20";
  timerbar.style.width = "100%";

  restartBtn.style.display = "none";

  showQuestion(); // start again from Q1
}

restartBtn.addEventListener('click', restartQuiz);
