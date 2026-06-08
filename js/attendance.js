/**
 * HexStarHR - Attendance Management JavaScript
 * Simulates check-in/check-out and attendance tracking.
 */

// ============================================
// SIMULATED ATTENDANCE DATA
// ============================================

/**
 * Array of attendance records - our simulated database.
 */
let attendanceRecords = [
  { id: 'EMP001001', name: 'Solomon Sebbayor', date: '2026-06-07', checkIn: '08:45 AM', checkOut: '05:30 PM', status: 'Present' },
  { id: 'EMP001002', name: 'Nasaadeen Insah', date: '2026-06-07', checkIn: '09:15 AM', checkOut: '06:00 PM', status: 'Late' },
  { id: 'EMP001003', name: 'Mohammed Aminu', date: '2026-06-07', checkIn: '08:30 AM', checkOut: '05:15 PM', status: 'Present' },
  { id: 'EMP001004', name: 'Sarah Koomson', date: '2026-06-07', checkIn: '--', checkOut: '--', status: 'Absent' },
  { id: 'EMP001005', name: 'Belinda Boakye', date: '2026-06-07', checkIn: '08:50 AM', checkOut: '05:45 PM', status: 'Present' },
  { id: 'EMP001006', name: 'David Thompson', date: '2026-06-07', checkIn: '08:50 AM', checkOut: '05:45 PM', status: 'Present' },
  { id: 'EMP001007', name: 'Grace Ama Boateng', date: '2026-06-07', checkIn: '08:50 AM', checkOut: '05:45 PM', status: 'Present' },
  { id: 'EMP001008', name: 'Bilal Abdul-Rahman', date: '2026-06-07', checkIn: '08:50 AM', checkOut: '05:45 PM', status: 'Present' }
];

// Track current user's check-in state
let isCheckedIn = false;
let currentCheckInTime = null;

// ============================================
// RENDER ATTENDANCE TABLE
// ============================================

/**
 * Displays attendance records in the table.
 */
function renderAttendanceTable() {
  const tableBody = document.getElementById('attendanceTableBody');
  if (!tableBody) return;

  tableBody.innerHTML = '';

  attendanceRecords.forEach(function (record) {
    const row = document.createElement('tr');

    // Apply status-specific CSS class
    let statusClass = '';
    if (record.status === 'Present') statusClass = 'status-present';
    else if (record.status === 'Absent') statusClass = 'status-absent';
    else if (record.status === 'Late') statusClass = 'status-late';

    row.innerHTML =
      '<td>' + record.id + '</td>' +
      '<td>' + record.name + '</td>' +
      '<td>' + record.date + '</td>' +
      '<td>' + record.checkIn + '</td>' +
      '<td>' + record.checkOut + '</td>' +
      '<td class="' + statusClass + '">' + record.status + '</td>';
    tableBody.appendChild(row);
  });
}

// ============================================
// ATTENDANCE SUMMARY STATISTICS
// ============================================

/**
 * Calculates and displays attendance summary stats.
 */
function updateAttendanceSummary() {
  const totalEl = document.getElementById('totalEmployeesAtt');
  const presentEl = document.getElementById('presentCount');
  const absentEl = document.getElementById('absentCount');
  const rateEl = document.getElementById('attendanceRateValue');

  if (!totalEl) return;

  const total = attendanceRecords.length;
  const present = attendanceRecords.filter(function (r) {
    return r.status === 'Present' || r.status === 'Late';
  }).length;
  const absent = attendanceRecords.filter(function (r) {
    return r.status === 'Absent';
  }).length;
  const rate = total > 0 ? Math.round((present / total) * 100) : 0;

  totalEl.textContent = total;
  presentEl.textContent = present;
  absentEl.textContent = absent;
  rateEl.textContent = rate + '%';
}

// ============================================
// CHECK-IN / CHECK-OUT SIMULATION
// ============================================

/**
 * Gets the current time formatted as HH:MM AM/PM.
 */
function getCurrentTime() {
  const now = new Date();
  let hours = now.getHours();
  const minutes = String(now.getMinutes()).padStart(2, '0');
  const ampm = hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12 || 12;
  return hours + ':' + minutes + ' ' + ampm;
}

/**
 * Gets today's date formatted as YYYY-MM-DD.
 */
function getTodayDate() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return year + '-' + month + '-' + day;
}

/**
 * Handles the Check-In button click.
 * Simulates an employee checking in for the day.
 */
function handleCheckIn() {
  const statusDisplay = document.getElementById('checkInStatus');

  if (isCheckedIn) {
    statusDisplay.textContent = 'You are already checked in!';
    statusDisplay.style.color = '#f39c12';
    return;
  }

  currentCheckInTime = getCurrentTime();
  isCheckedIn = true;

  // Determine if late (after 9:00 AM)
  const now = new Date();
  const status = now.getHours() >= 9 && (now.getHours() > 9 || now.getMinutes() > 0) ? 'Late' : 'Present';

  // Add a new attendance record for the simulated user
  const newRecord = {
    id: 'EMP001009',
    name: 'Current User',
    date: getTodayDate(),
    checkIn: currentCheckInTime,
    checkOut: '--',
    status: status
  };

  attendanceRecords.push(newRecord);
  renderAttendanceTable();
  updateAttendanceSummary();

  statusDisplay.textContent = 'Checked in at ' + currentCheckInTime + ' - Status: ' + status;
  statusDisplay.style.color = '#27ae60';
}

/**
 * Handles the Check-Out button click.
 * Simulates an employee checking out for the day.
 */
function handleCheckOut() {
  const statusDisplay = document.getElementById('checkInStatus');

  if (!isCheckedIn) {
    statusDisplay.textContent = 'Please check in first!';
    statusDisplay.style.color = '#e74c3c';
    return;
  }

  const checkOutTime = getCurrentTime();
  isCheckedIn = false;

  // Update the last record (current user) with check-out time
  const lastRecord = attendanceRecords[attendanceRecords.length - 1];
  if (lastRecord && lastRecord.id === 'EMP001009') {
    lastRecord.checkOut = checkOutTime;
  }

  renderAttendanceTable();

  statusDisplay.textContent = 'Checked out at ' + checkOutTime + '. Have a great day!';
  statusDisplay.style.color = '#0A3D62';
  currentCheckInTime = null;
}

// ============================================
// INITIALIZE ATTENDANCE PAGE
// ============================================

document.addEventListener('DOMContentLoaded', function () {
  renderAttendanceTable();
  updateAttendanceSummary();

  const checkInBtn = document.getElementById('checkInBtn');
  const checkOutBtn = document.getElementById('checkOutBtn');

  if (checkInBtn) checkInBtn.addEventListener('click', handleCheckIn);
  if (checkOutBtn) checkOutBtn.addEventListener('click', handleCheckOut);
});
