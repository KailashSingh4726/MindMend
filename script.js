// DOM Elements
const moodButtons = document.querySelectorAll('.mood-btn');
const submitBtn = document.getElementById('submitBtn');
const resultsSection = document.querySelector('.results');
const trendsSection = document.querySelector('.trends');
const moodDisplay = document.getElementById('moodDisplay');
const tipText = document.getElementById('tipText');
const viewTrendsBtn = document.getElementById('viewTrendsBtn');
const backBtn = document.getElementById('backBtn');

// Store mood history
let moodHistory = JSON.parse(localStorage.getItem('mindmendMoods')) || [];

// Emotion Tips (based on mood)
const tips = {
  '😊': [
    " You're glowing today! Keep spreading that light 💫 Great job staying positive — take a moment to celebrate!"
  ],
  '😐': [
    "It’s okay to be neutral. You’re doing just fine Just showing up is enough. Be proud of yourself."
  ],
  '😞': [
    "it's okay to feel sad sometimes Try writing down one thing that made you smile today."
  ],
  '😫': [
    " Stress is real. Take a 5-minute walk or deep breath. Break big tasks into small steps — you’ve got this!"
  ],
  '😰': [
    " Overwhelmed? Try the 4-7-8 breathing method: Inhale 4 sec, Hold 7, Exhale 8 You don’t have to do it all at once. Just one thing right now."
  ]
};

// Select mood
moodButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    moodButtons.forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
  });
});

// Submit mood
submitBtn.addEventListener('click', () => {
  const selectedBtn = document.querySelector('.mood-btn.selected');
  if (!selectedBtn) {
    alert("Please choose how you feel!");
    return;
  }

  const mood = selectedBtn.getAttribute('data-mood');
  const date = new Date().toLocaleDateString();

  // Save to localStorage
  moodHistory.unshift({ date, mood });
  localStorage.setItem('mindmendMoods', JSON.stringify(moodHistory));

  // Show result
  moodDisplay.textContent = mood;
  const randomTip = tips[mood][Math.floor(Math.random() * tips[mood].length)];
  tipText.textContent = randomTip;

  // Show results section
  resultsSection.classList.remove('hidden');
  document.querySelector('.checkin').classList.add('hidden');
});

// View trends
viewTrendsBtn.addEventListener('click', () => {
  trendsSection.classList.remove('hidden');
  resultsSection.classList.add('hidden');

  // Render chart using Chart.js (we'll include it via CDN)
  renderChart();
});

// Back to check-in
backBtn.addEventListener('click', () => {
  trendsSection.classList.add('hidden');
  resultsSection.classList.remove('hidden');
});

// Render Chart using Chart.js (CDN version)
function renderChart() {
  const ctx = document.getElementById('trendChart').getContext('2d');

  // Extract last 7 days
  const recentData = moodHistory.slice(0, 7).map(item => item.mood);

  // Count frequency
  const counts = { '😊': 0, '😐': 0, '😞': 0, '😫': 0, '😰': 0 };
  recentData.forEach(mood => {
    counts[mood]++;
  });

  // Create chart
  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['Day 7', 'Day 6', 'Day 5', 'Day 4', 'Day 3', 'Day 2', 'Day 1'],
      datasets: [{
        label: 'Mood',
        data: Object.values(counts),
        backgroundColor: [
          '#6a994e', '#9cc387', '#e0c98e', '#d77c5f', '#c55d5d'
        ],
        borderColor: '#4b7c5d',
        borderWidth: 1
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: { display: false },
        title: { display: true, text: 'Your Mood Trends (Last 7 Days)' }
      },
      scales: {
        y: { beginAtZero: true }
      }
    }
  });
}

// Load chart on page load if trends are visible
window.onload = function () {
  const savedMoods = localStorage.getItem('mindmendMoods');
  if (savedMoods) {
    moodHistory = JSON.parse(savedMoods);
  }
};