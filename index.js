const startBtn = document.getElementById("startBtn");

const landingPage = document.querySelector(".landing-page");
const loadingScreen = document.querySelector(".loading-screen");
const registrationSection = document.querySelector(".registration-section");
const examSection = document.querySelector(".exam-section");
const resultLoading = document.querySelector(".result-loading");
const resultSection = document.querySelector(".result-section");

const registrationForm = document.getElementById("registrationForm");

const firstName = document.getElementById("firstName");
const lastName = document.getElementById("lastName");
const email = document.getElementById("email");

const submitExamBtn = document.getElementById("submitExam");

const timerDisplay = document.getElementById("timer");

const studentNameDisplay = document.getElementById("studentName");
const scoreDisplay = document.getElementById("score");
const percentageDisplay = document.getElementById("percentage");
const gradeDisplay = document.getElementById("grade");

const warningMessage = document.querySelector(".warning-message");


const questions = [
{
    question: "What is the correct way to declare an array in JavaScript?",
    correctAnswer: "A"
},
{
    question: "Which method adds an element to the end of an array?",
    correctAnswer: "C"
},
{
    question: "Which keyword is used to declare a variable that cannot be reassigned?",
    correctAnswer: "B"
},
{
    question: "What does 'typeof []' return in JavaScript?",
    correctAnswer: "D"
},
{
    question: "Which method converts a string to uppercase?",
    correctAnswer: "A"
},
{
    question: "How do you find the length of a string?",
    correctAnswer: "B"
},
{
    question: "Which method removes the last element of an array?",
    correctAnswer: "C"
},
{
    question: "What is the index of the first element in an array?",
    correctAnswer: "A"
},
{
    question: "Which operator is used for strict equality?",
    correctAnswer: "D"
},
{
    question: "What does push() do in an array?",
    correctAnswer: "B"
},
{
    question: "Which method joins array elements into a string?",
    correctAnswer: "A"
},
{
    question: "Which of these is NOT a JavaScript data type?",
    correctAnswer: "C"
},
{
    question: "How do you write a comment in JavaScript?",
    correctAnswer: "B"
},
{
    question: "Which method removes the first element of an array?",
    correctAnswer: "D"
},
{
    question: "What is the output of '2' + 2 in JavaScript?",
    correctAnswer: "A"
},
{
    question: "Which method finds the index of an element in an array?",
    correctAnswer: "C"
},
{
    question: "What does split() do?",
    correctAnswer: "B"
},
{
    question: "Which loop is best for arrays?",
    correctAnswer: "A"
},
{
    question: "What does pop() do?",
    correctAnswer: "D"
},
{
    question: "Which symbol is used for AND operator?",
    correctAnswer: "C"
}
];


function hideAll() {
landingPage.classList.add("hidden");
loadingScreen.classList.add("hidden");
registrationSection.classList.add("hidden");
examSection.classList.add("hidden");
resultLoading.classList.add("hidden");
resultSection.classList.add("hidden");
}


startBtn.addEventListener("click", () => {

hideAll();
loadingScreen.classList.remove("hidden");

setTimeout(() => {

    hideAll();
    registrationSection.classList.remove("hidden");

}, 2000);

});


registrationForm.addEventListener("submit", function(e) {

    e.preventDefault();

    if(
        firstName.value.trim() === "" ||
        lastName.value.trim() === "" ||
        email.value.trim() === ""
    ){
        alert("Please complete all fields.");
        return;
    }

    hideAll();

    loadingScreen.classList.remove("hidden");

    setTimeout(() => {

        hideAll();

        examSection.classList.remove("hidden");

       
        timeLeft = 1800;   
        startTimer();      

        renderQuestions(); 

    }, 2000);

});

function renderQuestions() {

const container = document.getElementById("questions-container");
container.innerHTML = "";

questions.forEach((q, index) => {

    container.innerHTML += `
    <div class="question-card">

        <h4>${index + 1}. ${q.question}</h4>

        <div class="option">
            <label><input type="radio" name="question${index}" value="A"> A</label>
        </div>

        <div class="option">
            <label><input type="radio" name="question${index}" value="B"> B</label>
        </div>

        <div class="option">
            <label><input type="radio" name="question${index}" value="C"> C</label>
        </div>

        <div class="option">
            <label><input type="radio" name="question${index}" value="D"> D</label>
        </div>

    </div>
    `;
});

}


function startTimer() {

    clearInterval(timer);

    timer = setInterval(() => {

        if(timeLeft <= 0){
            clearInterval(timer);
            submitExamFlow();
            return;
        }

        let minutes = Math.floor(timeLeft / 60);
        let seconds = timeLeft % 60;

        timerDisplay.textContent =
            String(minutes).padStart(2,"0") + ":" +
            String(seconds).padStart(2,"0");

        if(timeLeft === 300){
            warningMessage.textContent = "⚠️ 5 minutes remaining.";
        }

        if(timeLeft === 60){
            warningMessage.textContent = "⚠️ Final minute remaining.";
        }

        timeLeft--;

    }, 1000);
}



submitExamBtn.addEventListener("click", () => {
submitExamFlow();
});


function submitExamFlow() {

clearInterval(timer);

hideAll();
resultLoading.classList.remove("hidden");

setTimeout(() => {

    hideAll();
    resultSection.classList.remove("hidden");

    calculateResult();

}, 2000);


}


function calculateResult() {

let score = 0;

questions.forEach((q, index) => {

    const selected = document.querySelector(
        `input[name="question${index}"]:checked`
    );

    if(selected && selected.value === q.correctAnswer){
        score += 5;
    }

});

const total = questions.length * 5;
const percentage = ((score / total) * 100).toFixed(2);

let grade = "";

if(percentage >= 70) grade = "A";
else if(percentage >= 60) grade = "B";
else if(percentage >= 50) grade = "C";
else if(percentage >= 45) grade = "D";
else grade = "F";

studentNameDisplay.textContent =
    firstName.value + " " + lastName.value;

scoreDisplay.textContent = `${score} / ${total}`;
percentageDisplay.textContent = `${percentage}%`;
gradeDisplay.textContent = grade;


}
