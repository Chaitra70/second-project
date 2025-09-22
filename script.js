const quizData = [
  { question: "What does HTML stand for?", options: ["Hyper Text Markup Language", "High Text Machine Language", "Hyper Tabular Markup Language", "None"], answer: "Hyper Text Markup Language" },
  { question: "Which of the following is not a programming language?", options: ["Python", "HTML", "Ruby", "Java"], answer: "HTML" },
  { question: "Which company developed Java?", options: ["Sun Microsystems", "Oracle", "Microsoft", "IBM"], answer: "Sun Microsystems" },
  { question: "What does CSS stand for?", options: ["Cascading Style Sheets", "Computer Style System", "Colorful Style Sheets", "Creative Styling Syntax"], answer: "Cascading Style Sheets" },
  { question: "Which language is used for styling web pages?", options: ["HTML", "JQuery", "CSS", "XML"], answer: "CSS" },
];

const quiz = document.getElementById("quiz");
const user = document.getElementById("user");
const submitBtn = document.getElementById("submit");
const result = document.getElementById("result");

if(user) user.innerText = localStorage.getItem("username");

function loadQuiz() {
  quizData.forEach((q, index) => {
    let questionHTML = `
      <div class="question">
        <p>${index + 1}. ${q.question}</p>
        ${q.options.map(opt => `
          <label>
            <input type="radio" name="q${index}" value="${opt}"> ${opt}
          </label><br>
        `).join("")}
      </div>
    `;
    quiz.innerHTML += questionHTML;
  });
}

loadQuiz();

submitBtn.addEventListener("click", () => {
  let score = 0;
  quizData.forEach((q, index) => {
    const selected = document.querySelector(`input[name="q${index}"]:checked`);
    if(selected && selected.value === q.answer) {
      score++;
    }
  });
  result.innerHTML = `<h3>You scored ${score} out of ${quizData.length}</h3>`;
});