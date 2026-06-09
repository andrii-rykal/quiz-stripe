const QUESTIONS = [
  {
    question: 'Яка мова програмування працює у браузері?',
    answers: ['Python', 'JavaScript', 'C++', 'Go'],
    correct: 1,
  },
  {
    question: 'Що означає абревіатура HTML?',
    answers: [
      'HyperText Markup Language',
      'High Tech Modern Language',
      'Home Tool Markup Language',
      'Hyperlink Text Mode Language',
    ],
    correct: 0,
  },
  {
    question: 'Який сервіс ми використовуємо для оплати?',
    answers: ['PayPal', 'Stripe', 'Klarna', 'Revolut'],
    correct: 1,
  },
];

const quizEl = document.getElementById('quiz');
const finishEl = document.getElementById('finish');
const stepLabel = document.getElementById('stepLabel');
const questionText = document.getElementById('questionText');
const answersEl = document.getElementById('answers');
const progressBar = document.getElementById('progressBar');
const resultText = document.getElementById('resultText');
const checkoutBtn = document.getElementById('checkoutBtn');
const errorText = document.getElementById('errorText');

let current = 0;
let score = 0;

function renderQuestion() {
  const q = QUESTIONS[current];
  stepLabel.textContent = `Питання ${current + 1} з ${QUESTIONS.length}`;
  questionText.textContent = q.question;
  progressBar.style.width = `${(current / QUESTIONS.length) * 100}%`;

  answersEl.innerHTML = '';
  q.answers.forEach((answer, index) => {
    const btn = document.createElement('button');
    btn.className = 'answer';
    btn.textContent = answer;
    btn.addEventListener('click', () => selectAnswer(index));
    answersEl.appendChild(btn);
  });
}

function selectAnswer(index) {
  if (index === QUESTIONS[current].correct) {
    score += 1;
  }
  current += 1;

  if (current < QUESTIONS.length) {
    renderQuestion();
  } else {
    showFinish();
  }
}

function showFinish() {
  progressBar.style.width = '100%';
  quizEl.classList.add('hidden');
  finishEl.classList.remove('hidden');
  resultText.textContent = `Ваш результат: ${score} з ${QUESTIONS.length} правильних відповідей.`;
}

async function goToCheckout() {
  checkoutBtn.disabled = true;
  checkoutBtn.textContent = 'Перенаправляємо…';
  errorText.classList.add('hidden');

  try {
    const res = await fetch('/create-checkout-session', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ score }),
    });

    if (!res.ok) throw new Error('Request failed');

    const { url } = await res.json();
    if (!url) throw new Error('No checkout URL returned');

    window.location.href = url; // redirect to Stripe Checkout
  } catch (err) {
    console.error(err);
    errorText.textContent =
      'Не вдалося відкрити оплату. Перевірте, що сервер запущено й ключ Stripe вказано.';
    errorText.classList.remove('hidden');
    checkoutBtn.disabled = false;
    checkoutBtn.textContent = 'Перейти до оплати';
  }
}

checkoutBtn.addEventListener('click', goToCheckout);

renderQuestion();
