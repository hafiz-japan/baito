'use strict';
/* বাইতো সময় হিসাব — Creator by Hafiz
   Standalone PWA: all data lives in this device's localStorage. */

var STORAGE_KEY = 'baito-hisab-v1';
var JOB_COLORS = ['#0b7a5c', '#1f6feb', '#d97706', '#c0392b', '#7c3aed', '#db2777', '#0891b2', '#65a30d'];
var BN_MONTHS = ['জানুয়ারি', 'ফেব্রুয়ারি', 'মার্চ', 'এপ্রিল', 'মে', 'জুন', 'জুলাই', 'আগস্ট', 'সেপ্টেম্বর', 'অক্টোবর', 'নভেম্বর', 'ডিসেম্বর'];
var BN_DAYS = ['রবি', 'সোম', 'মঙ্গল', 'বুধ', 'বৃহঃ', 'শুক্র', 'শনি'];
var EN_DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

/* ---------- Pure calculation helpers (also unit-testable in Node) ---------- */

function timeToMinutes(t) {
  var parts = String(t).split(':');
  return (parseInt(parts[0], 10) || 0) * 60 + (parseInt(parts[1], 10) || 0);
}

/* Worked minutes for one shift. End <= start means the shift crosses midnight. */
function shiftMinutes(start, end, breakMin) {
  var s = timeToMinutes(start);
  var e = timeToMinutes(end);
  if (e <= s) e += 24 * 60;
  var worked = e - s - (parseInt(breakMin, 10) || 0);
  return worked > 0 ? worked : 0;
}

function minutesToDecimal(min) {
  return Math.round((min / 60) * 100) / 100;
}

function formatHM(min) {
  min = Math.max(0, Math.round(min));
  return Math.floor(min / 60) + ' ঘণ্টা ' + (min % 60) + ' মিনিট';
}

function formatDecimal(min) {
  return minutesToDecimal(min).toFixed(2) + ' h';
}

/* Dates are handled as local YYYY-MM-DD strings to avoid timezone drift. */
function parseDate(str) {
  var p = String(str).split('-');
  return new Date(parseInt(p[0], 10), parseInt(p[1], 10) - 1, parseInt(p[2], 10));
}

function toDateStr(d) {
  var m = String(d.getMonth() + 1).padStart(2, '0');
  var day = String(d.getDate()).padStart(2, '0');
  return d.getFullYear() + '-' + m + '-' + day;
}

function addDays(dateStr, n) {
  var d = parseDate(dateStr);
  d.setDate(d.getDate() + n);
  return toDateStr(d);
}

function isVacationDay(dateStr, vacations) {
  for (var i = 0; i < vacations.length; i++) {
    if (dateStr >= vacations[i].start && dateStr <= vacations[i].end) return true;
  }
  return false;
}

function limitForDate(dateStr, state) {
  return isVacationDay(dateStr, state.vacations)
    ? state.settings.vacationLimit
    : state.settings.normalLimit;
}

/* Rolling total of worked minutes for the 7 days ending on dateStr (inclusive). */
function rolling7Minutes(dateStr, shifts) {
  var from = addDays(dateStr, -6);
  var total = 0;
  for (var i = 0; i < shifts.length; i++) {
    var sh = shifts[i];
    if (sh.date >= from && sh.date <= dateStr) {
      total += shiftMinutes(sh.start, sh.end, sh.breakMin);
    }
  }
  return total;
}

function isOver(dateStr, state) {
  return rolling7Minutes(dateStr, state.shifts) > limitForDate(dateStr, state) * 60;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    shiftMinutes: shiftMinutes,
    minutesToDecimal: minutesToDecimal,
    formatHM: formatHM,
    addDays: addDays,
    isVacationDay: isVacationDay,
    limitForDate: limitForDate,
    rolling7Minutes: rolling7Minutes,
    isOver: isOver
  };
}

/* ---------- App (browser only) ---------- */

if (typeof document !== 'undefined') {
  (function () {
    var uid = function () {
      return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
    };

    function defaultState() {
      return {
        jobs: [{ id: uid(), name: 'Job 1', color: JOB_COLORS[0] }],
        shifts: [],
        vacations: [],
        settings: { normalLimit: 28, vacationLimit: 40, monthlyTarget: 120 },
        installDismissed: false
      };
    }

    function loadState() {
      try {
        var raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return defaultState();
        var s = JSON.parse(raw);
        if (!s || !Array.isArray(s.jobs) || !s.jobs.length) return defaultState();
        s.shifts = Array.isArray(s.shifts) ? s.shifts : [];
        s.vacations = Array.isArray(s.vacations) ? s.vacations : [];
        s.settings = Object.assign({ normalLimit: 28, vacationLimit: 40, monthlyTarget: 120 }, s.settings || {});
        return s;
      } catch (e) {
        return defaultState();
      }
    }

    var state = loadState();
    var today = new Date();
    var viewYear = today.getFullYear();
    var viewMonth = today.getMonth(); // 0-11
    var zoom = 1;

    function save() {
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) { /* storage full/blocked */ }
    }

    function $(id) { return document.getElementById(id); }
    function esc(s) {
      return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
        return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
      });
    }
    function jobById(id) {
      for (var i = 0; i < state.jobs.length; i++) if (state.jobs[i].id === id) return state.jobs[i];
      return state.jobs[0];
    }
    function monthPrefix() {
      return viewYear + '-' + String(viewMonth + 1).padStart(2, '0');
    }
    function shiftsInMonth() {
      var p = monthPrefix();
      return state.shifts.filter(function (s) { return s.date.indexOf(p) === 0; });
    }

    var toastTimer = null;
    function toast(msg) {
      var t = $('toast');
      t.textContent = msg;
      t.hidden = false;
      clearTimeout(toastTimer);
      toastTimer = setTimeout(function () { t.hidden = true; }, 2600);
    }

    /* ----- Rendering ----- */

    function renderSummary() {
      var monthShifts = shiftsInMonth();
      var monthMin = monthShifts.reduce(function (a, s) { return a + shiftMinutes(s.start, s.end, s.breakMin); }, 0);
      $('monthTotalValue').textContent = formatHM(monthMin);
      $('monthTotalSub').textContent = formatDecimal(monthMin) + ' · ' + monthShifts.length + 'টি শিফট';

      var todayStr = toDateStr(new Date());
      var weekMin = rolling7Minutes(todayStr, state.shifts);
      var limit = limitForDate(todayStr, state);
      var vac = isVacationDay(todayStr, state.vacations);
      $('weekTotalValue').textContent = formatDecimal(weekMin);
      $('weekLimitSub').textContent = 'সীমা ' + limit + 'h (' + (vac ? 'বন্ধের সময়' : 'সাধারণ') + ') · ' + formatHM(weekMin);

      var over = weekMin > limit * 60;
      var statusEl = $('statusValue');
      statusEl.textContent = over ? 'OVER ⚠️' : 'SAFE';
      statusEl.className = 'card-value ' + (over ? 'status-over' : 'status-safe');
      $('statusCard').classList.toggle('over', over);
      $('statusSub').textContent = over
        ? 'সীমা পেরিয়ে গেছে! সাবধান হও'
        : 'আরও ' + formatDecimal(limit * 60 - weekMin) + ' কাজ করা যাবে';

      var target = state.settings.monthlyTarget;
      var leftMin = target * 60 - monthMin;
      $('targetLeftValue').textContent = formatDecimal(Math.max(0, leftMin));
      $('targetSub').textContent = leftMin >= 0
        ? 'লক্ষ্য ' + target + 'h · বাকি ' + formatHM(leftMin)
        : 'লক্ষ্য ' + target + 'h পেরিয়ে গেছে (' + formatHM(-leftMin) + ' বেশি)';
    }

    function renderJobs() {
      var monthShifts = shiftsInMonth();
      var wrap = $('jobChips');
      wrap.innerHTML = '';
      state.jobs.forEach(function (job) {
        var min = monthShifts
          .filter(function (s) { return s.jobId === job.id; })
          .reduce(function (a, s) { return a + shiftMinutes(s.start, s.end, s.breakMin); }, 0);
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'job-chip';
        btn.innerHTML =
          '<span class="job-dot" style="background:' + esc(job.color) + '"></span>' +
          '<span class="job-name">' + esc(job.name) + '</span>' +
          '<span class="job-total">এই মাসে ' + formatDecimal(min) + ' (' + formatHM(min) + ')</span>';
        btn.addEventListener('click', function () { openJobModal(job.id); });
        wrap.appendChild(btn);
      });
    }

    function renderTable() {
      $('monthTitle').textContent = BN_MONTHS[viewMonth] + ' ' + viewYear;
      var daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
      var todayStr = toDateStr(new Date());
      var tbody = $('sheetBody');
      tbody.innerHTML = '';

      var byDate = {};
      state.shifts.forEach(function (s) {
        (byDate[s.date] = byDate[s.date] || []).push(s);
      });

      for (var d = 1; d <= daysInMonth; d++) {
        var dateStr = monthPrefix() + '-' + String(d).padStart(2, '0');
        var dateObj = parseDate(dateStr);
        var dow = dateObj.getDay();
        var dayShifts = (byDate[dateStr] || []).slice().sort(function (a, b) {
          return a.start < b.start ? -1 : 1;
        });
        var rollMin = rolling7Minutes(dateStr, state.shifts);
        var limit = limitForDate(dateStr, state);
        var over = rollMin > limit * 60;
        var vac = isVacationDay(dateStr, state.vacations);

        var rows = dayShifts.length ? dayShifts : [null];
        rows.forEach(function (shift, idx) {
          var tr = document.createElement('tr');
          if (dateStr === todayStr) tr.className = 'today';
          if (dow === 0 || dow === 6) tr.classList.add('weekend');

          var dateCell = idx === 0
            ? '<td class="date-cell">' + d + (vac ? '<span class="vacation-dot" title="বন্ধের দিন"></span>' : '') + '</td>' +
              '<td>' + BN_DAYS[dow] + ' <span class="en">' + EN_DAYS[dow] + '</span></td>'
            : '<td class="date-cell"></td><td></td>';

          var cells;
          if (shift) {
            var job = jobById(shift.jobId);
            var min = shiftMinutes(shift.start, shift.end, shift.breakMin);
            cells =
              '<td><span class="job-tag"><span class="job-dot" style="background:' + esc(job.color) + '"></span>' + esc(job.name) + '</span></td>' +
              '<td class="num">' + esc(shift.start) + '</td>' +
              '<td class="num">' + esc(shift.end) + '</td>' +
              '<td class="num">' + (shift.breakMin || 0) + ' মি.</td>' +
              '<td class="num strong">' + minutesToDecimal(min).toFixed(2) + '</td>';
          } else {
            cells =
              '<td class="empty-cell">＋ শিফট যোগ করো</td>' +
              '<td class="empty-cell">—</td><td class="empty-cell">—</td>' +
              '<td class="empty-cell">—</td><td class="empty-cell">—</td>';
          }

          var rollCell = idx === 0
            ? '<td class="num">' + minutesToDecimal(rollMin).toFixed(2) + ' / ' + limit + '</td>' +
              '<td><span class="pill ' + (over ? 'pill-over' : 'pill-safe') + '">' + (over ? 'OVER' : 'SAFE') + '</span></td>'
            : '<td></td><td></td>';

          tr.innerHTML = dateCell + cells + rollCell;
          tr.addEventListener('click', function () {
            if (shift) openShiftModal(shift.id);
            else openShiftModal(null, dateStr);
          });
          tbody.appendChild(tr);
        });
      }

      var monthMin = shiftsInMonth().reduce(function (a, s) {
        return a + shiftMinutes(s.start, s.end, s.breakMin);
      }, 0);
      $('footMonthTotal').textContent = minutesToDecimal(monthMin).toFixed(2);
      $('footMonthHM').textContent = formatHM(monthMin);
    }

    function renderVacations() {
      var wrap = $('vacationList');
      wrap.innerHTML = '';
      if (!state.vacations.length) {
        wrap.innerHTML = '<p class="vacation-empty">কোনো বন্ধ যোগ করা হয়নি। স্কুল বন্ধের তারিখ যোগ করলে সেই সময়ে সীমা ' +
          state.settings.vacationLimit + ' ঘণ্টা হবে।</p>';
        return;
      }
      state.vacations
        .slice()
        .sort(function (a, b) { return a.start < b.start ? -1 : 1; })
        .forEach(function (v) {
          var btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'vacation-item';
          btn.innerHTML = '<span class="vac-badge">বন্ধ</span><span>' + esc(v.start) + ' → ' + esc(v.end) +
            '</span><span class="en">সীমা ' + state.settings.vacationLimit + 'h/সপ্তাহ</span>';
          btn.addEventListener('click', function () { openVacationModal(v.id); });
          wrap.appendChild(btn);
        });
    }

    function render() {
      renderSummary();
      renderJobs();
      renderTable();
      renderVacations();
    }

    /* ----- Modals ----- */

    function openModal(id) { $(id).hidden = false; }
    function closeModal(el) { el.hidden = true; }
    document.querySelectorAll('.modal-backdrop').forEach(function (backdrop) {
      backdrop.addEventListener('click', function (e) {
        if (e.target === backdrop) closeModal(backdrop);
      });
      backdrop.querySelectorAll('[data-close]').forEach(function (btn) {
        btn.addEventListener('click', function () { closeModal(backdrop); });
      });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        document.querySelectorAll('.modal-backdrop:not([hidden])').forEach(closeModal);
      }
    });

    /* ----- Shift form ----- */

    function fillTimeSelects() {
      [['startHour', 24], ['endHour', 24], ['startMin', 60], ['endMin', 60]].forEach(function (pair) {
        var sel = $(pair[0]);
        sel.innerHTML = '';
        for (var i = 0; i < pair[1]; i++) {
          var opt = document.createElement('option');
          opt.value = String(i).padStart(2, '0');
          opt.textContent = opt.value;
          sel.appendChild(opt);
        }
      });
    }
    fillTimeSelects();

    var editingShiftId = null;

    function shiftFormValues() {
      return {
        date: $('shiftDate').value,
        jobId: $('shiftJob').value,
        start: $('startHour').value + ':' + $('startMin').value,
        end: $('endHour').value + ':' + $('endMin').value,
        breakMin: Math.max(0, parseInt($('shiftBreak').value, 10) || 0)
      };
    }

    function updateShiftPreview() {
      var v = shiftFormValues();
      var min = shiftMinutes(v.start, v.end, v.breakMin);
      $('shiftPreview').textContent = 'মোট: ' + formatHM(min) + ' (' + formatDecimal(min) + ')';
    }
    ['startHour', 'startMin', 'endHour', 'endMin', 'shiftBreak'].forEach(function (id) {
      $(id).addEventListener('change', updateShiftPreview);
      $(id).addEventListener('input', updateShiftPreview);
    });

    function openShiftModal(shiftId, presetDate) {
      editingShiftId = shiftId || null;
      var jobSel = $('shiftJob');
      jobSel.innerHTML = '';
      state.jobs.forEach(function (job) {
        var opt = document.createElement('option');
        opt.value = job.id;
        opt.textContent = job.name;
        jobSel.appendChild(opt);
      });

      var shift = shiftId ? state.shifts.find(function (s) { return s.id === shiftId; }) : null;
      $('shiftModalTitle').innerHTML = shift
        ? 'শিফট বদলাও <span class="en">Edit shift</span>'
        : 'শিফট যোগ করো <span class="en">Add shift</span>';
      $('deleteShiftBtn').hidden = !shift;

      if (shift) {
        $('shiftDate').value = shift.date;
        jobSel.value = shift.jobId;
        $('startHour').value = shift.start.split(':')[0];
        $('startMin').value = shift.start.split(':')[1];
        $('endHour').value = shift.end.split(':')[0];
        $('endMin').value = shift.end.split(':')[1];
        $('shiftBreak').value = shift.breakMin || 0;
      } else {
        $('shiftDate').value = presetDate || toDateStr(new Date());
        $('startHour').value = '18'; $('startMin').value = '00';
        $('endHour').value = '22'; $('endMin').value = '00';
        $('shiftBreak').value = 0;
      }
      updateShiftPreview();
      openModal('shiftModal');
    }

    $('shiftForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var v = shiftFormValues();
      if (!v.date) { toast('তারিখ বেছে নাও'); return; }
      if (shiftMinutes(v.start, v.end, v.breakMin) <= 0) {
        toast('সময় ঠিক আছে কিনা দেখো — বিরতি কাজের সময়ের চেয়ে বেশি হতে পারে না');
        return;
      }
      if (editingShiftId) {
        var s = state.shifts.find(function (x) { return x.id === editingShiftId; });
        if (s) Object.assign(s, v);
        toast('শিফট সেভ হয়েছে ✓');
      } else {
        state.shifts.push(Object.assign({ id: uid() }, v));
        toast('শিফট যোগ হয়েছে ✓');
      }
      save();
      closeModal($('shiftModal'));
      render();
    });

    $('deleteShiftBtn').addEventListener('click', function () {
      if (!editingShiftId) return;
      if (!confirm('এই শিফটটা মুছে ফেলবে?')) return;
      state.shifts = state.shifts.filter(function (s) { return s.id !== editingShiftId; });
      save();
      closeModal($('shiftModal'));
      render();
      toast('শিফট মোছা হয়েছে');
    });

    $('addShiftBtn').addEventListener('click', function () { openShiftModal(null); });

    /* ----- Job form ----- */

    var editingJobId = null;
    var selectedJobColor = JOB_COLORS[0];

    function renderColorSwatches() {
      var wrap = $('jobColors');
      wrap.innerHTML = '';
      JOB_COLORS.forEach(function (color) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'color-swatch' + (color === selectedJobColor ? ' selected' : '');
        btn.style.background = color;
        btn.setAttribute('aria-label', 'রং ' + color);
        btn.addEventListener('click', function () {
          selectedJobColor = color;
          renderColorSwatches();
        });
        wrap.appendChild(btn);
      });
    }

    function openJobModal(jobId) {
      editingJobId = jobId || null;
      var job = jobId ? state.jobs.find(function (j) { return j.id === jobId; }) : null;
      $('jobModalTitle').innerHTML = job
        ? 'জব বদলাও <span class="en">Edit job</span>'
        : 'নতুন জব <span class="en">New job</span>';
      $('jobName').value = job ? job.name : 'Job ' + (state.jobs.length + 1);
      selectedJobColor = job ? job.color : JOB_COLORS[state.jobs.length % JOB_COLORS.length];
      renderColorSwatches();

      var shiftCount = job ? state.shifts.filter(function (s) { return s.jobId === job.id; }).length : 0;
      var canDelete = !!job && state.jobs.length > 1 && shiftCount === 0;
      $('deleteJobBtn').hidden = !job;
      $('deleteJobBtn').disabled = !canDelete;
      $('deleteJobBtn').style.opacity = canDelete ? '1' : '.45';
      $('jobDeleteHint').textContent = !job ? ''
        : state.jobs.length <= 1 ? 'কমপক্ষে একটা জব থাকতেই হবে, তাই এটা মোছা যাবে না।'
        : shiftCount > 0 ? 'এই জবে ' + shiftCount + 'টি শিফট আছে — আগে শিফটগুলো মুছো বা অন্য জবে নাও, তারপর জব মোছা যাবে।'
        : '';
      openModal('jobModal');
      setTimeout(function () { $('jobName').focus(); $('jobName').select(); }, 60);
    }

    $('addJobBtn').addEventListener('click', function () { openJobModal(null); });

    $('jobForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var name = $('jobName').value.trim();
      if (!name) { toast('জবের নাম দাও'); return; }
      if (editingJobId) {
        var job = state.jobs.find(function (j) { return j.id === editingJobId; });
        if (job) { job.name = name; job.color = selectedJobColor; }
        toast('জব সেভ হয়েছে ✓');
      } else {
        state.jobs.push({ id: uid(), name: name, color: selectedJobColor });
        toast('নতুন জব যোগ হয়েছে ✓');
      }
      save();
      closeModal($('jobModal'));
      render();
    });

    $('deleteJobBtn').addEventListener('click', function () {
      if (!editingJobId) return;
      var shiftCount = state.shifts.filter(function (s) { return s.jobId === editingJobId; }).length;
      if (state.jobs.length <= 1 || shiftCount > 0) return; // protected
      if (!confirm('এই জবটা মুছে ফেলবে?')) return;
      state.jobs = state.jobs.filter(function (j) { return j.id !== editingJobId; });
      save();
      closeModal($('jobModal'));
      render();
      toast('জব মোছা হয়েছে');
    });

    /* ----- Vacation form ----- */

    var editingVacationId = null;

    function openVacationModal(vacationId) {
      editingVacationId = vacationId || null;
      var v = vacationId ? state.vacations.find(function (x) { return x.id === vacationId; }) : null;
      $('vacationModalTitle').innerHTML = v
        ? 'বন্ধ বদলাও <span class="en">Edit vacation</span>'
        : 'বন্ধ যোগ করো <span class="en">Add vacation</span>';
      $('deleteVacationBtn').hidden = !v;
      $('vacationLimitHint').textContent = state.settings.vacationLimit;
      $('vacationStart').value = v ? v.start : toDateStr(new Date());
      $('vacationEnd').value = v ? v.end : addDays(toDateStr(new Date()), 13);
      openModal('vacationModal');
    }

    $('addVacationBtn').addEventListener('click', function () { openVacationModal(null); });

    $('vacationForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var start = $('vacationStart').value;
      var end = $('vacationEnd').value;
      if (!start || !end) { toast('দুইটা তারিখই বেছে নাও'); return; }
      if (end < start) { toast('শেষের তারিখ শুরুর আগের হতে পারে না'); return; }
      if (editingVacationId) {
        var v = state.vacations.find(function (x) { return x.id === editingVacationId; });
        if (v) { v.start = start; v.end = end; }
        toast('বন্ধ সেভ হয়েছে ✓');
      } else {
        state.vacations.push({ id: uid(), start: start, end: end });
        toast('বন্ধ যোগ হয়েছে — এই সময়ে সীমা ' + state.settings.vacationLimit + ' ঘণ্টা ✓');
      }
      save();
      closeModal($('vacationModal'));
      render();
    });

    $('deleteVacationBtn').addEventListener('click', function () {
      if (!editingVacationId) return;
      if (!confirm('এই বন্ধের সময়টা মুছে ফেলবে?')) return;
      state.vacations = state.vacations.filter(function (v) { return v.id !== editingVacationId; });
      save();
      closeModal($('vacationModal'));
      render();
      toast('বন্ধ মোছা হয়েছে');
    });

    /* ----- Settings / delete all ----- */

    $('settingsBtn').addEventListener('click', function () {
      $('normalLimit').value = state.settings.normalLimit;
      $('vacationLimit').value = state.settings.vacationLimit;
      $('monthlyTarget').value = state.settings.monthlyTarget;
      openModal('settingsModal');
    });

    $('settingsForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var normal = parseFloat($('normalLimit').value);
      var vac = parseFloat($('vacationLimit').value);
      var target = parseFloat($('monthlyTarget').value);
      if (!(normal > 0) || !(vac > 0) || !(target >= 0)) {
        toast('ঠিক সংখ্যা বসাও');
        return;
      }
      state.settings = { normalLimit: normal, vacationLimit: vac, monthlyTarget: target };
      save();
      closeModal($('settingsModal'));
      render();
      toast('সেটিংস সেভ হয়েছে ✓');
    });

    $('deleteAllBtn').addEventListener('click', function () {
      if (!confirm('সব শিফট, জব আর বন্ধের তথ্য মুছে একদম নতুন করে শুরু করবে? এটা ফেরানো যাবে না।')) return;
      if (!confirm('নিশ্চিত তো? সব ডেটা চিরতরে মুছে যাবে।')) return;
      state = defaultState();
      save();
      render();
      toast('সব ডেটা মোছা হয়েছে — নতুন করে শুরু');
    });

    /* ----- Month navigation & zoom ----- */

    $('prevMonthBtn').addEventListener('click', function () {
      viewMonth--; if (viewMonth < 0) { viewMonth = 11; viewYear--; }
      render();
    });
    $('nextMonthBtn').addEventListener('click', function () {
      viewMonth++; if (viewMonth > 11) { viewMonth = 0; viewYear++; }
      render();
    });
    $('todayBtn').addEventListener('click', function () {
      var now = new Date();
      viewYear = now.getFullYear(); viewMonth = now.getMonth();
      render();
    });

    function applyZoom() {
      document.documentElement.style.setProperty('--zoom', zoom);
      $('zoomLabel').textContent = Math.round(zoom * 100) + '%';
    }
    $('zoomInBtn').addEventListener('click', function () {
      zoom = Math.min(1.6, Math.round((zoom + 0.1) * 10) / 10);
      applyZoom();
    });
    $('zoomOutBtn').addEventListener('click', function () {
      zoom = Math.max(0.6, Math.round((zoom - 0.1) * 10) / 10);
      applyZoom();
    });
    $('zoomFitBtn').addEventListener('click', function () {
      zoom = 1; applyZoom();
      var wrap = $('tableWrap');
      var table = $('sheetTable');
      var ratio = table.scrollWidth > 0 ? wrap.clientWidth / table.scrollWidth : 1;
      zoom = Math.max(0.6, Math.min(1, Math.floor(ratio * 20) / 20 || 1));
      applyZoom();
      toast('স্ক্রিনে ফিট করা হয়েছে (' + Math.round(zoom * 100) + '%)');
    });

    /* ----- Help & install ----- */

    $('helpBtn').addEventListener('click', function () { openModal('helpModal'); });

    var deferredInstallPrompt = null;
    var isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
    var isStandalone = window.matchMedia('(display-mode: standalone)').matches ||
      window.navigator.standalone === true;

    function refreshInstallUI() {
      var show = !isStandalone && !state.installDismissed;
      $('installBanner').hidden = !show;
      $('installBtn').hidden = isStandalone;
      if (isIOS) {
        $('installBannerHint').textContent =
          'iPhone-এ: Safari-তে Share বোতাম → Add to Home Screen → Add';
      } else if (!deferredInstallPrompt) {
        $('installBannerHint').textContent =
          'Android-এ: Chrome মেনু (⋮) → Install app / অ্যাপ ইনস্টল করুন';
      } else {
        $('installBannerHint').textContent = 'এক চাপেই হোম স্ক্রিনে অ্যাপ বসে যাবে।';
      }
    }

    window.addEventListener('beforeinstallprompt', function (e) {
      e.preventDefault();
      deferredInstallPrompt = e;
      refreshInstallUI();
    });
    window.addEventListener('appinstalled', function () {
      deferredInstallPrompt = null;
      isStandalone = true;
      refreshInstallUI();
      toast('অ্যাপ ইনস্টল হয়েছে 🎉');
    });

    function promptInstall() {
      if (deferredInstallPrompt) {
        deferredInstallPrompt.prompt();
        deferredInstallPrompt.userChoice.then(function (choice) {
          if (choice.outcome === 'accepted') {
            state.installDismissed = true;
            save();
          }
          deferredInstallPrompt = null;
          refreshInstallUI();
        });
      } else {
        openModal('helpModal');
      }
    }
    $('installBtn').addEventListener('click', promptInstall);
    $('installBannerBtn').addEventListener('click', promptInstall);
    $('installBannerClose').addEventListener('click', function () {
      state.installDismissed = true;
      save();
      refreshInstallUI();
    });

    /* ----- Boot ----- */

    save(); // persist defaults on first open
    applyZoom();
    render();
    refreshInstallUI();

    if ('serviceWorker' in navigator) {
      window.addEventListener('load', function () {
        navigator.serviceWorker.register('sw.js').catch(function () { /* offline support optional */ });
      });
    }
  })();
}
