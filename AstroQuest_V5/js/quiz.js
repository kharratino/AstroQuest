import { questions } from './questions.js';
import { read, write } from './storage.js';
export function initQuiz() { const quiz = document.querySelector('#quiz'); if (!quiz)
    return; const q = document.querySelector('#question'), answers = document.querySelector('#answers'), next = document.querySelector('#next'), feedback = document.querySelector('#feedback'), progress = document.querySelector('#progress'), label = document.querySelector('#progress-text'), best = document.querySelector('#best'); let i = 0, score = 0, done = false; function showBest() { best.textContent = `Meilleur score : ${read('astro-best-v3', '0')} / ${questions.length}`; } function render() { done = false; next.textContent = 'Suivant'; next.disabled = true; feedback.textContent = ''; answers.replaceChildren(); label.textContent = `Question ${i + 1} / ${questions.length}`; progress.value = i; q.textContent = questions[i][0]; questions[i][1].forEach((answer, j) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'button'; b.textContent = answer; b.addEventListener('click', () => { const correct = questions[i][2]; if (j === correct)
    score++; for (const [k, el] of [...answers.children].entries()) {
    el.disabled = true;
    if (k === correct)
        el.classList.add('correct');
} feedback.textContent = j === correct ? 'Bonne réponse !' : `La bonne réponse est ${questions[i][1][correct]}.`; progress.value = i + 1; next.disabled = false; next.focus(); }); answers.append(b); }); } next.addEventListener('click', () => { if (done) {
    i = 0;
    score = 0;
    render();
    q.focus();
    return;
} i++; if (i < questions.length) {
    render();
    q.focus();
    return;
} done = true; answers.replaceChildren(); label.textContent = 'Mission terminée'; q.textContent = `Ton score : ${score} / ${questions.length}`; feedback.textContent = 'Quiz terminé.'; write('astro-best-v3', Math.max(score, Number(read('astro-best-v3', '0')) || 0)); showBest(); next.textContent = 'Recommencer'; q.focus(); }); progress.max = questions.length; quiz.hidden = false; document.querySelector('#correction').open = false; render(); showBest(); }
