

const answers = JSON.parse(localStorage.getItem("answers"));

let correctCount = 0;

questions.forEach(q => {
    if(answers[q.id] === q.correct) {
        correctCount++;
    }
});

const total = questions.length;
const score = (correctCount / total) * 100;

document.getElementById("score").innerText =
    `skor: ${score.toFixed(0)}`;

document.getElementById("detail").innerText = 
    `Benar: ${correctCount} dari ${total}`;

function goToReview() {
    window.location.href = "review.html";
}

