const allQuestions = [
  {
    type: "single",
    question: "Which language is used for styling web pages?",
    options: ["HTML", "CSS", "Python", "Java"],
    answer: "CSS"
  },
  {
    type: "single",
    question: "Which company developed Java?",
    options: ["Microsoft", "Sun Microsystems", "Google", "Apple"],
    answer: "Sun Microsystems"
  },
  {
    type: "multi",
    question: "Select JavaScript frameworks:",
    options: ["React", "Laravel", "Vue", "Django"],
    answer: ["React", "Vue"]
  },
  {
    type: "fill",
    question: "HTML stands for ________.",
    answer: "HyperText Markup Language"
  },
  {
    type: "single",
    question: "Which tag inserts images in HTML?",
    options: ["<img>", "<image>", "<pic>", "<src>"],
    answer: "<img>"
  },
  {
    type: "single",
    question: "Which property changes text color in CSS?",
    options: ["font-color", "text-color", "color", "background"],
    answer: "color"
  },
  {
    type: "fill",
    question: "CSS stands for ________.",
    answer: "Cascading Style Sheets"
  },
  {
    type: "single",
    question: "Which symbol is used for comments in JavaScript?",
    options: ["//", "##", "<!-- -->", "**"],
    answer: "//"
  },
  {
    type: "single",
    question: "Which HTML tag creates a hyperlink?",
    options: ["<link>", "<a>", "<href>", "<url>"],
    answer: "<a>"
  },
  {
    type: "multi",
    question: "Select backend languages:",
    options: ["Python", "PHP", "HTML", "Java"],
    answer: ["Python", "PHP", "Java"]
  }
];

let quizData = [];
let currentQuestion = 0;
let userAnswers = [];
let score = 0;

/* ELEMENTS */
const startScreen = document.getElementById("startScreen");
const quizScreen = document.getElementById("quizScreen");
const resultScreen = document.getElementById("resultScreen");

const questionText = document.getElementById("questionText");
const optionsContainer = document.getElementById("optionsContainer");
const progress = document.getElementById("progress");
const liveScore = document.getElementById("liveScore");

const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");

/* START */
document.getElementById("startBtn").addEventListener("click", () => {

  const count = parseInt(
    document.getElementById("questionCount").value
  );

  quizData = allQuestions.slice(0, count);

  userAnswers = new Array(quizData.length).fill(null);
  currentQuestion = 0;
  score = 0;

  startScreen.style.display = "none";
  resultScreen.style.display = "none";
  quizScreen.style.display = "block";

  loadQuestion();
});

/* LOAD QUESTION */
function loadQuestion() {

  const q = quizData[currentQuestion];

  progress.innerText =
    `Question ${currentQuestion + 1} of ${quizData.length}`;

  questionText.innerText = q.question;

  optionsContainer.innerHTML = "";

  if (q.type === "single") {

    q.options.forEach(option => {

      const label = document.createElement("label");
      label.classList.add("option");

      const radio = document.createElement("input");
      radio.type = "radio";
      radio.name = "answer";
      radio.value = option;

      label.appendChild(radio);
      label.appendChild(
        document.createTextNode(" " + option)
      );

      optionsContainer.appendChild(label);

    });

  }

  else if (q.type === "multi") {

    q.options.forEach(option => {

      const label = document.createElement("label");
      label.classList.add("option");

      const checkbox =
        document.createElement("input");

      checkbox.type = "checkbox";
      checkbox.value = option;

      label.appendChild(checkbox);
      label.appendChild(
        document.createTextNode(" " + option)
      );

      optionsContainer.appendChild(label);

    });

  }

  else if (q.type === "fill") {

    const input =
      document.createElement("input");

    input.type = "text";
    input.classList.add("fill-input");
    input.placeholder =
      "Type your answer...";

    optionsContainer.appendChild(input);

  }

  prevBtn.style.display =
    currentQuestion === 0
      ? "none"
      : "block";

  nextBtn.innerText =
    currentQuestion === quizData.length - 1
      ? "Finish"
      : "Next";
}
/* SAVE ANSWER */
function saveAnswer() {

  const q = quizData[currentQuestion];

  if (q.type === "single") {

    const selected =
      document.querySelector(
        'input[name="answer"]:checked'
      );

    userAnswers[currentQuestion] =
      selected
        ? selected.value
        : null;

  }

  else if (q.type === "multi") {

    const selected =
      document.querySelectorAll(
        'input[type="checkbox"]:checked'
      );

    userAnswers[currentQuestion] =
      Array.from(selected)
        .map(item => item.value);

  }

  else {

    const input =
      document.querySelector(
        ".fill-input"
      );

    userAnswers[currentQuestion] =
      input
        ? input.value.trim()
        : "";

  }

}

/* NEXT */
nextBtn.addEventListener("click", () => {

  saveAnswer();

  if (
    currentQuestion <
    quizData.length - 1
  ) {

    currentQuestion++;

    loadQuestion();

  }

  else {

    showResult();

  }

});

/* PREVIOUS */
prevBtn.addEventListener("click", () => {

  saveAnswer();

  if (currentQuestion > 0) {

    currentQuestion--;

    loadQuestion();

  }

});

/* RESULT */
function showResult() {

  score = 0;

  quizData.forEach((q, index) => {

    const userAnswer =
      userAnswers[index];

    if (q.type === "single") {

      if (
        userAnswer === q.answer
      ) {
        score++;
      }

    }

    else if (q.type === "multi") {

      const userSorted =
        (userAnswer || [])
          .sort()
          .join(",");

      const correctSorted =
        q.answer
          .slice()
          .sort()
          .join(",");

      if (
        userSorted ===
        correctSorted
      ) {
        score++;
      }

    }

    else {

      if (
        userAnswer &&
        userAnswer
          .toLowerCase()
          .trim() ===
        q.answer
          .toLowerCase()
          .trim()
      ) {
        score++;
      }

    }

  });

  quizScreen.style.display =
    "none";

  resultScreen.style.display =
    "block";

  liveScore.innerText = score;

  document.getElementById(
    "finalScore"
  ).innerText =
    `${score} / ${quizData.length}`;

  const resultMessage =
    document.getElementById(
      "resultMessage"
    );

  const emoji =
    document.getElementById(
      "emojiResult"
    );

  if (
    score === quizData.length
  ) {

    resultMessage.innerText =
      "Outstanding Performance! 🏆";

    emoji.innerText = "🏆";

  }

  else if (
    score >= quizData.length / 2
  ) {

    resultMessage.innerText =
      "Great Job! 😎";

    emoji.innerText = "🎉";

  }

  else {

    resultMessage.innerText =
      "Keep Practicing 💪";

    emoji.innerText = "😅";

  }

}

/* SHOW ANSWERS */
document.getElementById(
  "showAnswersBtn"
).addEventListener(
  "click",
  () => {

    const box =
      document.getElementById(
        "answersBox"
      );

    box.innerHTML = "";

    quizData.forEach(
      (q, index) => {

        const div =
          document.createElement(
            "div"
          );

        div.classList.add(
          "answer-item"
        );

        div.innerHTML = `
          <h3>
            Q${index + 1}. ${q.question}
          </h3>

          <p>
            <b>Your Answer:</b>
            ${
              Array.isArray(
                userAnswers[index]
              )
                ? userAnswers[index].join(", ")
                : userAnswers[index] || "Not Answered"
            }
          </p>

          <p>
            <b>Correct Answer:</b>
            ${
              Array.isArray(q.answer)
                ? q.answer.join(", ")
                : q.answer
            }
          </p>
        `;

        box.appendChild(div);

      }
    );

  }
);

/* RESTART */
function restartQuiz() {

  currentQuestion = 0;
  score = 0;
  userAnswers = [];

  resultScreen.style.display =
    "none";

  quizScreen.style.display =
    "none";

  startScreen.style.display =
    "block";

}