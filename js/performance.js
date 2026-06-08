/**
 * HexStarHR - Performance Management JavaScript
 * Handles performance ratings, evaluation forms, and progress bars.
 */

// ============================================
// SIMULATED PERFORMANCE DATA
// ============================================

/**
 * Array of employee performance records.
 * Rating is a score from 0 to 100.
 */
let performanceData = [
  { id: 'EMP001001', name: 'Solomon Sebbayor', department: 'Human Resources', rating: 92, category: 'Excellent' },
  { id: 'EMP001002', name: 'Nasaadeen Insah', department: 'Information Technology', rating: 88, category: 'Good' },
  { id: 'EMP001003', name: 'Mohammed Aminu', department: 'Finance', rating: 75, category: 'Average' },
  { id: 'EMP001004', name: 'Sarah Koomson', department: 'Marketing', rating: 95, category: 'Excellent' },
  { id: 'EMP001005', name: 'Belinda Boakye', department: 'Operations', rating: 60, category: 'Poor' }
];

/**
 * Returns the performance category based on a rating score.
 * @param {number} rating - Score from 0 to 100
 * @returns {string} Category label
 */
function getRatingCategory(rating) {
  if (rating >= 90) return 'Excellent';
  if (rating >= 75) return 'Good';
  if (rating >= 60) return 'Average';
  return 'Poor';
}

/**
 * Returns the CSS class for a rating badge.
 */
function getRatingClass(category) {
  const classes = {
    'Excellent': 'rating-excellent',
    'Good': 'rating-good',
    'Average': 'rating-average',
    'Poor': 'rating-poor'
  };
  return classes[category] || 'rating-average';
}

// ============================================
// RENDER PERFORMANCE TABLE
// ============================================

/**
 * Displays performance records in the table.
 */
function renderPerformanceTable() {
  const tableBody = document.getElementById('performanceTableBody');
  if (!tableBody) return;

  tableBody.innerHTML = '';

  performanceData.forEach(function (record) {
    const row = document.createElement('tr');
    const badgeClass = getRatingClass(record.category);

    row.innerHTML =
      '<td>' + record.id + '</td>' +
      '<td>' + record.name + '</td>' +
      '<td>' + record.department + '</td>' +
      '<td>' + record.rating + '/100</td>' +
      '<td><span class="rating-badge ' + badgeClass + '">' + record.category + '</span></td>';
    tableBody.appendChild(row);
  });
}

// ============================================
// RENDER PROGRESS BARS (Charts)
// ============================================

/**
 * Creates animated progress bars showing each employee's performance.
 */
function renderProgressBars() {
  const container = document.getElementById('progressBarsContainer');
  if (!container) return;

  container.innerHTML = '';

  performanceData.forEach(function (record) {
    const item = document.createElement('div');
    item.className = 'progress-item';
    item.innerHTML =
      '<div class="progress-header">' +
        '<span>' + record.name + ' (' + record.department + ')</span>' +
        '<span>' + record.rating + '%</span>' +
      '</div>' +
      '<div class="progress-bar">' +
        '<div class="progress-fill" data-width="' + record.rating + '"></div>' +
      '</div>';

    container.appendChild(item);
  });

  // Animate progress bars after a short delay (for visual effect)
  setTimeout(function () {
    const fills = container.querySelectorAll('.progress-fill');
    fills.forEach(function (fill) {
      fill.style.width = fill.getAttribute('data-width') + '%';
    });
  }, 300);
}

// ============================================
// PERFORMANCE EVALUATION FORM
// ============================================

/**
 * Handles the performance evaluation form submission.
 */
function handlePerformanceForm(event) {
  event.preventDefault();

  const empSelect = document.getElementById('perfEmployee');
  const ratingInput = document.getElementById('perfRating');
  const commentsInput = document.getElementById('perfComments');

  let isValid = true;
  isValid = validateField(empSelect, 'perfEmpError', isNotEmpty) && isValid;
  isValid = validateField(ratingInput, 'perfRatingError', function (value) {
    const num = parseInt(value, 10);
    return !isNaN(num) && num >= 0 && num <= 100;
  }) && isValid;

  if (!isValid) return;

  const selectedId = empSelect.value;
  const newRating = parseInt(ratingInput.value, 10);
  const newCategory = getRatingCategory(newRating);

  // Update existing record or note that employee wasn't found
  const existingIndex = performanceData.findIndex(function (p) {
    return p.id === selectedId;
  });

  if (existingIndex !== -1) {
    performanceData[existingIndex].rating = newRating;
    performanceData[existingIndex].category = newCategory;
  }

  // Refresh displays
  renderPerformanceTable();
  renderProgressBars();
  showSuccessMessage('perfSuccessMsg');

  event.target.reset();
}

// ============================================
// INITIALIZE PERFORMANCE PAGE
// ============================================

document.addEventListener('DOMContentLoaded', function () {
  renderPerformanceTable();
  renderProgressBars();

  const perfForm = document.getElementById('performanceForm');
  if (perfForm) {
    perfForm.addEventListener('submit', handlePerformanceForm);
  }
});
