

const answers = JSON.parse(localStorage.getItem("answers")) || {};

const container = document.getElementById("review-container");

questions.forEach(q => {
    const userAnswer = answers[q.id];
    const div = document.createElement("div");

    div.innerHTML = `
    <h3>${q.text}</h3>
    <p>Jawaban kamu: ${q.options[userAnswer] ?? "Tidak dijawab"}</p>
    <p>Jawaban benar: ${q.options[q.correct]}</p>
    <p><b>Pembahasan:</b> ${q.explanation}</p>
    <hr>
    `;
    container.appendChild(div);
});



console.log("ANSWER: ", answers);