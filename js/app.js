// AI Tool Router — 3-Step Wizard (Global Nav)

let currentStep = 1;
let selectedCategory = null;
let selectedConstraints = [];

const stepIndicators = [
  document.getElementById('ind-1'),
  document.getElementById('ind-2'),
  document.getElementById('ind-3')
];
const step1 = document.getElementById('step1');
const step2 = document.getElementById('step2');
const step3 = document.getElementById('step3');
const btnNext = document.getElementById('btn-next');
const btnBack = document.getElementById('btn-back');

// Step 1 — Category
document.querySelectorAll('.cat-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
    selectedCategory = btn.dataset.cat;
    btnNext.disabled = false;
  });
});

// Step 2 — Constraints
document.querySelectorAll('.constraint-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    btn.classList.toggle('selected');
    const val = btn.dataset.constraint;
    selectedConstraints = selectedConstraints.includes(val)
      ? selectedConstraints.filter(c => c !== val)
      : [...selectedConstraints, val];
  });
});

// Navigation
btnNext.addEventListener('click', () => {
  if (currentStep === 1) {
    currentStep = 2;
    renderStep(2);
  } else if (currentStep === 2) {
    currentStep = 3;
    renderResult();
    renderStep(3);
  } else if (currentStep === 3) {
    reset();
  }
});

btnBack.addEventListener('click', () => {
  if (currentStep > 1) {
    currentStep--;
    renderStep(currentStep);
  }
});

function renderStep(n) {
  stepIndicators.forEach((s, i) => {
    s.classList.remove('active', 'done');
    if (i + 1 < n) s.classList.add('done');
    if (i + 1 === n) s.classList.add('active');
  });

  step1.classList.add('hidden');
  step2.classList.add('hidden');
  step3.classList.add('hidden');

  if (n === 1) {
    step1.classList.remove('hidden');
    btnBack.classList.add('hidden');
    btnNext.textContent = 'Next →';
    btnNext.disabled = !selectedCategory;
  } else if (n === 2) {
    step2.classList.remove('hidden');
    btnBack.classList.remove('hidden');
    btnNext.textContent = 'Find My Tool →';
    btnNext.disabled = false;
  } else if (n === 3) {
    step3.classList.remove('hidden');
    btnBack.classList.add('hidden');
    btnNext.textContent = '🔄 Start Over';
    btnNext.disabled = false;
  }
}

function renderResult() {
  const tool = routeTool(selectedCategory, selectedConstraints);
  document.getElementById('result-icon').textContent = tool.icon;
  document.getElementById('result-name').textContent = tool.name;
  document.getElementById('result-desc').textContent = tool.description;
  document.getElementById('result-link').href = tool.url;
  document.getElementById('result-rating').textContent = `★ ${tool.rating}/5`;
  document.getElementById('result-reviews').textContent = `👥 ${tool.reviews.toLocaleString()} reviews`;
  document.getElementById('result-category').textContent = catLabel(selectedCategory);
}

function catLabel(cat) {
  return { writing: '✍️ 写作', coding: '💻 代码', analysis: '🔍 分析', creative: '🎨 创意' }[cat] || cat;
}

function reset() {
  currentStep = 1;
  selectedCategory = null;
  selectedConstraints = [];
  document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('selected'));
  document.querySelectorAll('.constraint-btn').forEach(b => b.classList.remove('selected'));
  renderStep(1);
}

// Init
renderStep(1);