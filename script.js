const questions = [];

function generateQuestion(num) {
  const a = Math.floor(Math.random() * 20) + 1;
  const b = Math.floor(Math.random() * 20) + 1;
  const correctAnswer = a + b;

  const choicesSet = new Set();
  choicesSet.add(correctAnswer);

  while (choicesSet.size < 4) {
    const wrong = correctAnswer + Math.floor(Math.random() * 10) - 5;
    if (wrong >= 0) choicesSet.add(wrong);
  }

  const choices = Array.from(choicesSet).sort(() => Math.random() - 0.5).map(String);

  return {
    question: `سؤال رقم ${num}: ما ناتج ${a} + ${b}؟`,
    choices: choices,
    answer: String(correctAnswer)
  };
}

// إنشاء 60 سؤال
for (let i = 1; i <= 60; i++) {
  questions.push(generateQuestion(i));
}

let currentQuestion = 0;

function showQuestion() {
  const q = questions[currentQuestion];
  document.getElementById("question-title").textContent = `السؤال رقم ${currentQuestion + 1}:`;
  document.getElementById("question-text").textContent = q.question;

  const choicesDiv = document.getElementById("choices-container");
  choicesDiv.innerHTML = "";
  document.getElementById("result").textContent = "";

  q.choices.forEach(choice => {
    const btn = document.createElement("button");
    btn.className = "choice";
    btn.textContent = choice;
    btn.onclick = () => checkAnswer(btn, choice === q.answer);
    choicesDiv.appendChild(btn);
  });
}

function checkAnswer(button, isCorrect) {
  const result = document.getElementById("result");
  const allChoices = document.querySelectorAll(".choice");
  allChoices.forEach(btn => btn.disabled = true);

  if (isCorrect) {
    result.textContent = "إجابة صحيحة ✅ يا قوي استمر يا وحش 💪🔥";
    result.style.color = "green";
    button.style.backgroundColor = "#b2f7b2";
  } else {
    result.textContent = "إجابة خاطئة ❌ يا هطف 😂";
    result.style.color = "red";
    button.style.backgroundColor = "#f7b2b2";
  }

  setTimeout(() => {
    if (currentQuestion < questions.length - 1) {
      currentQuestion++;
      showQuestion();
    } else {
      result.textContent = "🎉 انتهت اللعبة! ممتاز يا وحش 🔥";
    }
  }, 1500);
}

showQuestion();
