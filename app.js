'use strict';
/* বাইতো সময় হিসাব — Created by Mohammad Hafiz
   Standalone PWA: all data lives in this device's localStorage.
   UI languages: Bengali (বাংলা), English, Japanese (日本語). */

var STORAGE_KEY = 'baito-hisab-v1';
var LANG_KEY = 'baito-lang-v1';
var ZOOM_KEY = 'baito-zoom-v1';
var WELCOME_KEY = 'baito-welcome-v1';
var BACKUP_APP_ID = 'baito-hisab';
var BACKUP_VERSION = 1;
var ZOOM_MIN = 0.25;
var ZOOM_MAX = 1.6;
var JOB_COLORS = ['#0b7a5c', '#1f6feb', '#d97706', '#c0392b', '#7c3aed', '#db2777', '#0891b2', '#65a30d'];

/* ---------- Translations ---------- */

var I18N = {
  bn: {
    appTitle: 'বাইতো সময় হিসাব',
    brandSub: 'Baito Hours Calculator',
    installApp: 'অ্যাপ ইনস্টল করো',
    install: 'ইনস্টল',
    help: 'সাহায্য',
    helpAbout: 'সাহায্য ও ব্যবহারের নিয়ম (ইউজার ম্যানুয়াল)',
    close: 'বন্ধ করো',
    installBannerTitle: 'ফোনে অ্যাপের মতো ব্যবহার করো',
    welcomeTitle: '👋 স্বাগতম! বাইতো সময় হিসাব',
    welcomeText: 'তোমার বাইতোর সময় হিসাব এখন সহজেই রাখতে পারবে।',
    welcomeGuide: 'ব্যবহারের নিয়ম দেখো',
    installHintIOS: 'iPhone-এ: Safari-তে Share বোতাম → Add to Home Screen → Add',
    installHintAndroid: 'Android-এ: Chrome মেনু (⋮) → Install app / অ্যাপ ইনস্টল করুন',
    installHintReady: 'এক চাপেই হোম স্ক্রিনে অ্যাপ বসে যাবে।',
    summary: 'সারাংশ',
    monthTotal: 'এই মাসের মোট',
    last7: 'শেষ ৭ দিন',
    status: 'অবস্থা',
    shiftsCount: '{n}টি শিফট',
    limitLine: 'সীমা {limit}h ({period}) · {hm}',
    normalPeriod: 'সাধারণ',
    vacationPeriod: 'বন্ধের সময়',
    overMsg: 'সীমা পেরিয়ে গেছে! সাবধান হও',
    canWorkMore: 'আরও {x} কাজ করা যাবে',
    myJobs: 'আমার জব',
    addJob: 'জব যোগ করো',
    jobsHint: 'জবের নামে চাপ দিলে নাম/রং বদলাতে পারবে। সব জবের ঘণ্টা মিলিয়েই সীমা হিসাব হয়।',
    jobThisMonth: 'এই মাসে {dec} ({hm})',
    monthTable: 'মাসের হিসাব',
    monthSheets: 'মাসের শিট',
    dateInMonth: 'তারিখ (এই মাসের শিটে)',
    dayOfMonth: 'মাসের তারিখ',
    shiftMonthHint: 'শুধু তারিখটা বেছে নাও — মাসটা এই শিটেরই থাকবে।',
    prevMonth: 'আগের মাস',
    nextMonth: 'পরের মাস',
    today: 'আজ',
    zoom: 'জুম',
    zoomOut: 'ছোট করো',
    zoomIn: 'বড় করো',
    fit: 'ফিট',
    addShift: 'শিফট যোগ করো',
    savePdf: 'PDF সেভ করো',
    backupSave: 'ব্যাকআপ সেভ করো',
    backupRestore: 'ব্যাকআপ ফিরিয়ে আনো',
    backupHint: 'ব্যাকআপ ফাইলটা Google Drive বা নিরাপদ জায়গায় রেখে দাও। ফোন বদলালে নতুন ফোনে "ব্যাকআপ ফিরিয়ে আনো" দিয়ে ওই ফাইলটা বেছে দিলেই সব হিসাব ফিরে আসবে।',
    backupSaved: 'ব্যাকআপ ফাইল সেভ হয়েছে ✓ নিরাপদ জায়গায় রেখে দাও',
    backupRestored: 'ব্যাকআপ ফিরিয়ে আনা হয়েছে ✓ সব হিসাব ফিরে এসেছে',
    backupInvalid: 'এই ফাইলটা ঠিক ব্যাকআপ ফাইল না — তোমার বর্তমান হিসাব বদলায়নি',
    confirmRestoreBackup: 'এই ব্যাকআপটা ফিরিয়ে আনবে? এতে {n}টি শিফট আছে। তোমার বর্তমান সব হিসাব মুছে ব্যাকআপের হিসাব বসবে।',
    pdfHintIOS: 'Share স্ক্রিনে "Save to Files" বেছে নিলেই PDF সেভ হবে',
    pdfDownloading: 'PDF ডাউনলোড হচ্ছে…',
    pdfError: 'PDF তৈরি করা যায়নি — আবার চেষ্টা করো',
    pdfAllSafe: 'এই মাসে সব দিন সীমার ভেতরে — SAFE',
    pdfOverDays: 'এই মাসে {n} দিন সীমা পেরিয়েছে — OVER',
    editShift: 'শিফট বদলাও',
    colDate: 'তারিখ',
    colDay: 'বার',
    colJob: 'জব',
    colStart: 'শুরু',
    colEnd: 'শেষ',
    colBreak: 'বিরতি',
    colHours: 'ঘণ্টা',
    col7day: '৭ দিনের মোট',
    footMonthTotal: 'মাসের মোট (সব জব)',
    tableHint: 'তারিখের সারিতে চাপ দিলে শিফট যোগ/বদলানো যাবে। <span class="vacation-dot"></span> মানে বন্ধের দিন। বিস্তারিত উপরের সাহায্য বোতামে।',
    breakUnit: 'মি.',
    vacationDay: 'বন্ধের দিন',
    vacationSettings: 'বন্ধ ও সেটিংস',
    vacation: 'বন্ধের সময়',
    addVacation: 'বন্ধ যোগ করো',
    editVacation: 'বন্ধ বদলাও',
    vacationHint: 'বন্ধের সময়ে সপ্তাহে {vac} ঘণ্টা পর্যন্ত কাজ করা যায়, সাধারণ সময়ে {normal} ঘণ্টা।',
    vacationEmpty: 'কোনো বন্ধ যোগ করা হয়নি। স্কুল বন্ধের তারিখ যোগ করলে সেই সময়ে সীমা {vac} ঘণ্টা হবে।',
    vacationBadge: 'বন্ধ',
    vacationPerWeek: 'সীমা {vac}h/সপ্তাহ',
    settings: 'সেটিংস',
    deleteAll: 'সব ডেটা মুছো',
    footerNote: 'তোমার হিসাব শুধু তোমার নিজের ফোন/ব্রাউজারেই থাকে, অন্য কেউ দেখতে পারে না।',
    start24: 'শুরু (24h)',
    end24: 'শেষ (24h)',
    startHour: 'শুরুর ঘণ্টা',
    startMin: 'শুরুর মিনিট',
    endHour: 'শেষের ঘণ্টা',
    endMin: 'শেষের মিনিট',
    breakMinutes: 'বিরতি (মিনিট)',
    previewTotal: 'মোট: {hm} ({dec})',
    nextDay: 'পরের দিন',
    overnightHint: 'রাত পেরোনো শিফটে শেষের ঘণ্টা 24–32 দিয়ে বেছে নাও (যেমন পরের দিন সকাল ৬টা = 30:00)। শেষের সময় শুরুর চেয়ে আগে দিলেও পরের দিন ধরা হবে।',
    delete: 'মুছো',
    cancel: 'বাতিল',
    save: 'সেভ করো',
    ok: 'বুঝেছি',
    jobName: 'জবের নাম',
    jobNamePh: 'যেমন: রামেন দোকান',
    color: 'রং',
    deleteJob: 'জব মুছো',
    newJob: 'নতুন জব',
    editJob: 'জব বদলাও',
    jobKeepOne: 'কমপক্ষে একটা জব থাকতেই হবে, তাই এটা মোছা যাবে না।',
    jobHasShifts: 'এই জবে {n}টি শিফট আছে — আগে শিফটগুলো মুছো বা অন্য জবে নাও, তারপর জব মোছা যাবে।',
    vacFrom: 'বন্ধ শুরু',
    vacTo: 'বন্ধ শেষ',
    vacationModalHint: 'এই সময়ে সপ্তাহের সীমা হবে <strong>{vac}</strong> ঘণ্টা। বন্ধ মাস পেরিয়েও হতে পারে।',
    normalLimitLabel: 'সাধারণ সময়ে সপ্তাহের সীমা (ঘণ্টা)',
    vacationLimitLabel: 'বন্ধের সময়ে সপ্তাহের সীমা (ঘণ্টা)',
    pickDate: 'তারিখ বেছে নাও',
    pickDayOption: '— তারিখ বেছে নাও —',
    pickJobOption: '— জব বেছে নাও —',
    pickJob: 'কোন জব, সেটা বেছে নাও',
    checkTimes: 'সময় ঠিক আছে কিনা দেখো — শেষের সময় শুরুর পরে হতে হবে, আর বিরতি কাজের সময়ের চেয়ে বেশি হতে পারে না',
    shiftSaved: 'শিফট সেভ হয়েছে ✓',
    shiftAdded: 'শিফট যোগ হয়েছে ✓',
    confirmDeleteShift: 'এই শিফটটা মুছে ফেলবে?',
    shiftDeleted: 'শিফট মোছা হয়েছে',
    enterJobName: 'জবের নাম দাও',
    jobSaved: 'জব সেভ হয়েছে ✓',
    jobAdded: 'নতুন জব যোগ হয়েছে ✓',
    confirmDeleteJob: 'এই জবটা মুছে ফেলবে?',
    jobDeleted: 'জব মোছা হয়েছে',
    pickBothDates: 'দুইটা তারিখই বেছে নাও',
    endBeforeStart: 'শেষের তারিখ শুরুর আগের হতে পারে না',
    vacationSaved: 'বন্ধ সেভ হয়েছে ✓',
    vacationAdded: 'বন্ধ যোগ হয়েছে — এই সময়ে সীমা {vac} ঘণ্টা ✓',
    confirmDeleteVacation: 'এই বন্ধের সময়টা মুছে ফেলবে?',
    vacationDeleted: 'বন্ধ মোছা হয়েছে',
    enterNumbers: 'ঠিক সংখ্যা বসাও',
    settingsSaved: 'সেটিংস সেভ হয়েছে ✓',
    confirmDeleteAll1: 'সব শিফট, জব আর বন্ধের তথ্য মুছে একদম নতুন করে শুরু করবে? এটা ফেরানো যাবে না।',
    confirmDeleteAll2: 'নিশ্চিত তো? সব ডেটা চিরতরে মুছে যাবে।',
    allDeleted: 'সব ডেটা মোছা হয়েছে — নতুন করে শুরু',
    zoomFitted: 'স্ক্রিনে ফিট করা হয়েছে ({pct}%)',
    appInstalled: 'অ্যাপ ইনস্টল হয়েছে 🎉',
    months: ['জানুয়ারি', 'ফেব্রুয়ারি', 'মার্চ', 'এপ্রিল', 'মে', 'জুন', 'জুলাই', 'আগস্ট', 'সেপ্টেম্বর', 'অক্টোবর', 'নভেম্বর', 'ডিসেম্বর'],
    monthTitle: '{month} {year}',
    days: ['রবি', 'সোম', 'মঙ্গল', 'বুধ', 'বৃহঃ', 'শুক্র', 'শনি'],
    hm: '{h} ঘণ্টা {m} মিনিট',
    helpBody:
      '<p><strong>বাইতো সময় হিসাব</strong> — Created by Mohammad Hafiz</p>' +
      '<p>জাপানে বাইতো করা ছাত্রদের জন্য। শিফট বসালেই হিসাব নিজে নিজে হবে: কোন দিন কত ঘণ্টা, মাসে মোট কত, আর সপ্তাহের সীমা পেরোলে <strong>OVER</strong> সতর্কবার্তা। নিচে প্রতিটা অপশন দিয়ে কী করতে হয়, ধাপে ধাপে দেওয়া আছে।</p>' +
      '<h4>১. শিফট যোগ করা</h4><ol>' +
      '<li>যে মাসে শিফট, সেই মাসের শিট খোলো (নিচের ৪ নম্বর দেখো)।</li>' +
      '<li><strong>＋ শিফট যোগ করো</strong> বোতামে চাপ দাও, অথবা টেবিলে ওই তারিখের খালি সারিতে চাপ দাও।</li>' +
      '<li><strong>তারিখ</strong> বেছে নাও। টেবিলে ওই তারিখের সারিতে চাপ দিয়ে খুললে তারিখটা আগেই বসানো থাকবে; <strong>＋ শিফট যোগ করো</strong> বোতাম থেকে খুললে নিজে বেছে নিতে হবে, যাতে ভুল তারিখে সেভ না হয়। মাসটা শিটের মাসই থাকবে।</li>' +
      '<li><strong>জব</strong> বেছে নাও — কোন জবের শিফট, সেটাও নিজে সিলেক্ট করতে হবে।</li>' +
      '<li><strong>শুরু</strong> আর <strong>শেষ</strong> সময় বসাও (২৪ ঘণ্টার হিসাবে)। রাত পেরিয়ে শেষ হলে শেষের ঘণ্টায় 24, 25, 26… বেছে নাও — যেমন রাত ১টায় শেষ হলে 25:00।</li>' +
      '<li><strong>বিরতি</strong> কত মিনিট ছিল বসাও (না থাকলে 0)। শুরু/শেষের সময়ে তোমার সবচেয়ে বেশি ব্যবহার করা সময়টাই আগে থেকে বসানো থাকবে — আলাদা হলে শুধু বদলে নাও।</li>' +
      '<li>নিচে মোট ঘণ্টা দেখে <strong>সেভ</strong> চাপো। তারিখ বা জব বেছে না নিলে সেভ হবে না, মনে করিয়ে দেবে।</li></ol>' +
      '<h4>২. শিফট বদলানো বা মোছা</h4><p>টেবিলে শিফটের সারিতে চাপ দিলেই ওই শিফট খুলবে। বদলে <strong>সেভ</strong> চাপো, আর মুছতে চাইলে নিচের <strong>মুছে ফেলো</strong> বোতাম।</p>' +
      '<h4>৩. জব যোগ করা ও বদলানো</h4><p>একাধিক জব থাকলে <strong>＋ জব যোগ করো</strong> চাপ দিয়ে নতুন জব বানাও, নাম আর রং বেছে নাও। জবের নামে চাপ দিলে নাম/রং বদলানো যায়। মনে রেখো: সপ্তাহের সীমা <strong>সব জবের ঘণ্টা মিলিয়ে</strong> হিসাব হয়, আলাদা আলাদা নয়।</p>' +
      '<h4>৪. মাসের শিট ও জুম</h4><p>প্রতিটা মাস আলাদা শিট — টেবিলের উপরের ট্যাবে চাপ দিয়ে মাস বদলাও, অথবা ◀ ▶ বোতামে আগের/পরের মাসে যাও। টেবিল বড়-ছোট করতে <strong>＋ / −</strong> জুম বোতাম, আর পুরো সারি এক লাইনে দেখতে <strong>ফিট</strong> বোতাম।</p>' +
      '<h4>৫. বন্ধের সময় যোগ করা</h4><ol>' +
      '<li>নিচের <strong>বন্ধ ও সেটিংস</strong> অংশে <strong>＋ বন্ধ যোগ করো</strong> চাপো।</li>' +
      '<li>স্কুল বন্ধের <strong>শুরুর তারিখ</strong> আর <strong>শেষের তারিখ</strong> বসিয়ে সেভ করো। বন্ধ মাস পেরিয়েও হতে পারে (যেমন ২৪ ডিসেম্বর–৫ জানুয়ারি)।</li>' +
      '<li>বন্ধের দিনগুলো টেবিলে ছোট্ট চিহ্ন দিয়ে দেখানো হয়।</li></ol>' +
      '<h4>৬. সীমার নিয়ম (সবচেয়ে জরুরি)</h4><ul>' +
      '<li>সাধারণ সময়ে: সপ্তাহে সর্বোচ্চ <strong>28 ঘণ্টা</strong>। স্কুল বন্ধের সময়ে: সপ্তাহে সর্বোচ্চ <strong>40 ঘণ্টা</strong>।</li>' +
      '<li>বন্ধ আর সাধারণ সময়ের হিসাব <strong>আলাদা, মিশে না</strong> — বন্ধের ৪০ ঘণ্টার হিসাব শুধু বন্ধের দিনগুলোর মধ্যে।</li>' +
      '<li>বন্ধের <strong>আগের</strong> সাধারণ দিনগুলো বন্ধের <strong>পরের</strong> সাধারণ দিনের সাথে <strong>যুক্ত</strong> থাকে — মাঝখানের বন্ধের দিন বাদ দিয়ে শেষ ৭টা সাধারণ দিন গোনা হয়। তাই বন্ধের আগে বেশি কাজ করে থাকলে, বন্ধ শেষের প্রথম দিনেই OVER হতে পারে।</li>' +
      '<li>৭ দিনের হিসাব মাস/বছর পেরিয়েও যুক্ত থাকে।</li>' +
      '<li>উপরে <strong>শেষ ৭ দিন</strong> আর <strong>অবস্থা</strong> দেখায় আজকের হিসাব: SAFE মানে সীমার ভেতরে, OVER মানে পেরিয়ে গেছো। টেবিলের প্রতিটা সারিতেও ওই দিন পর্যন্ত ৭ দিনের মোট ও অবস্থা থাকে।</li></ul>' +
      '<h4>৭. মাসের PDF সেভ</h4><p>যে মাসের শিট খোলা আছে, টেবিলের উপরের <strong>PDF সেভ করো</strong> বোতামে চাপ দিলে ওই মাসের পুরো হিসাব এক পেজের PDF হয়ে সেভ হবে — শিক্ষককে দেখানোর জন্য ভালো। iPhone-এ Share স্ক্রিন আসবে, <strong>Save to Files</strong> বেছে নাও। Android/ল্যাপটপে সরাসরি ডাউনলোড হবে।</p>' +
      '<h4>৮. ব্যাকআপ সেভ ও ফিরিয়ে আনা</h4><p>নিচের <strong>ব্যাকআপ সেভ করো</strong> চাপলে সব হিসাব (শিফট, জব, বন্ধ, সেটিংস) একটা ছোট ফাইল হয়ে সেভ হবে — Google Drive-এর মতো নিরাপদ জায়গায় রেখে দাও। ফোন বদলালে নতুন ফোনে <strong>ব্যাকআপ ফিরিয়ে আনো</strong> চাপ দিয়ে ওই ফাইল বেছে দিলেই সব ফিরে আসবে। মনে রেখো: <strong>PDF দেখার/দেখানোর জন্য, ব্যাকআপ ফাইল হিসাব ফিরিয়ে আনার জন্য।</strong></p>' +
      '<h4>৯. ভাষা বদলানো</h4><p>উপরে <strong>বাংলা | English | 日本語</strong> থেকে পছন্দের ভাষা বেছে নাও। ভাষা বদলালে হিসাবের কিছুই বদলায় না।</p>' +
      '<h4>১০. সব মুছে নতুন করে শুরু</h4><p>সেটিংসের নিচে <strong>সব ডেটা মুছে ফেলো</strong> আছে। চাপলে সব শিফট, জব আর বন্ধ মুছে অ্যাপ একদম নতুন হয়ে যাবে — ফিরিয়ে আনা যাবে না, তাই আগে ব্যাকআপ সেভ করে নিও।</p>' +
      '<h4>১১. ফোনে ইনস্টল</h4>' +
      '<p><strong>Android:</strong> লিংক Chrome-এ খুলো → "অ্যাপ ইনস্টল করো" বোতাম। বোতাম না এলে Chrome মেনু (⋮) → "Install app"।</p>' +
      '<p><strong>iPhone:</strong> লিংক Safari-তে খুলো → <strong>Share</strong> → <strong>Add to Home Screen</strong> → <strong>Add</strong>।</p>' +
      '<p>Play Store/App Store লাগবে না। ইনস্টলের পর ইন্টারনেট ছাড়াও চলবে।</p>' +
      '<h4>১২. সেটিংস (⚙️ বোতাম)</h4><p>নিচের <strong>বন্ধ ও সেটিংস</strong> অংশে <strong>⚙️ সেটিংস</strong> বোতাম আছে। ওখানে সাধারণ সময়ের সীমা (সাধারণত 28) আর বন্ধের সময়ের সীমা (সাধারণত 40) বদলানো যায় — স্কুলের নিয়ম আলাদা হলে শুধু তখনই বদলাও, না হলে যেমন আছে তেমনই রাখো। একই অংশে ব্যাকআপ সেভ/ফিরিয়ে আনা আর সব ডেটা মোছার অপশনও আছে।</p>' +
      '<h4>প্রথমবার ব্যবহারের সঠিক ক্রম</h4><ol><li>ভাষা বেছে নাও।</li><li>নিজের জবের নাম ঠিক করো, দরকার হলে আরেকটা জব যোগ করো।</li><li>স্কুল বন্ধের তারিখ জানা থাকলে বন্ধ যোগ করো।</li><li>এবার একে একে শিফট যোগ করো — প্রতিবার তারিখ আর জব নিজে বেছে নিয়ে।</li><li>উপরে শেষ ৭ দিন আর SAFE/OVER দেখে নাও।</li><li>মাঝে মাঝে ব্যাকআপ সেভ করে Google Drive-এ রেখে দাও।</li></ol>' +
      '<h4>তোমার ডেটা</h4>' +
      '<p>সব হিসাব শুধু তোমার নিজের ফোন/ব্রাউজারেই সেভ থাকে, অন্য কেউ দেখতে পারে না। ফোন বদলালে বা ব্রাউজারের ডেটা মুছলে হিসাবও মুছবে — তাই মাঝে মাঝে ব্যাকআপ সেভ করে রেখো। শুধু কয়জন অ্যাপটা খুললো সেই সংখ্যাটা বেনামে গোনা হয়; কারো নাম, অ্যাকাউন্ট বা শিফট কোথাও পাঠানো হয় না।</p>'
  },
  en: {
    appTitle: 'Baito Hours Calculator',
    brandSub: 'Baito time tracker for students in Japan',
    installApp: 'Install app',
    install: 'Install',
    help: 'Help',
    helpAbout: 'Help & User Manual',
    close: 'Close',
    installBannerTitle: 'Use it like an app on your phone',
    welcomeTitle: '👋 Welcome! Baito Hours Calculator',
    welcomeText: 'Keep track of your baito hours easily.',
    welcomeGuide: 'See how to use',
    installHintIOS: 'iPhone: in Safari tap Share → Add to Home Screen → Add',
    installHintAndroid: 'Android: Chrome menu (⋮) → Install app',
    installHintReady: 'One tap puts the app on your home screen.',
    summary: 'Summary',
    monthTotal: 'Month total',
    last7: 'Last 7 days',
    status: 'Status',
    shiftsCount: '{n} shifts',
    limitLine: 'Limit {limit}h ({period}) · {hm}',
    normalPeriod: 'normal',
    vacationPeriod: 'vacation',
    overMsg: 'Over the limit! Be careful',
    canWorkMore: 'You can work {x} more',
    myJobs: 'My jobs',
    addJob: 'Add job',
    jobsHint: 'Tap a job name to change its name/color. The limit is calculated across all jobs combined.',
    jobThisMonth: 'this month {dec} ({hm})',
    monthTable: 'Monthly sheet',
    monthSheets: 'Month sheets',
    dateInMonth: 'Date (in this month sheet)',
    dayOfMonth: 'Day of month',
    shiftMonthHint: 'Just pick the day — the month stays as this sheet.',
    prevMonth: 'Previous month',
    nextMonth: 'Next month',
    today: 'Today',
    zoom: 'Zoom',
    zoomOut: 'Zoom out',
    zoomIn: 'Zoom in',
    fit: 'Fit',
    addShift: 'Add shift',
    savePdf: 'Save PDF',
    backupSave: 'Save backup',
    backupRestore: 'Restore backup',
    backupHint: 'Keep the backup file somewhere safe, like Google Drive. On a new phone, tap "Restore backup" and choose that file to bring all your records back.',
    backupSaved: 'Backup file saved ✓ Keep it somewhere safe',
    backupRestored: 'Backup restored ✓ All your records are back',
    backupInvalid: 'That is not a valid backup file — your current records were not changed',
    confirmRestoreBackup: 'Restore this backup? It contains {n} shifts. Your current records will be replaced by the backup.',
    pdfHintIOS: 'In the share screen, choose "Save to Files" to save the PDF',
    pdfDownloading: 'Downloading PDF…',
    pdfError: 'Could not create the PDF — please try again',
    pdfAllSafe: 'Every day this month is within the limit — SAFE',
    pdfOverDays: '{n} day(s) this month went over the limit — OVER',
    editShift: 'Edit shift',
    colDate: 'Date',
    colDay: 'Day',
    colJob: 'Job',
    colStart: 'Start',
    colEnd: 'End',
    colBreak: 'Break',
    colHours: 'Hours',
    col7day: '7-day total',
    footMonthTotal: 'Month total (all jobs)',
    tableHint: 'Tap a date row to add or edit a shift. <span class="vacation-dot"></span> marks a vacation day. Details in Help above.',
    breakUnit: 'min',
    vacationDay: 'Vacation day',
    vacationSettings: 'Vacation & settings',
    vacation: 'Vacation',
    addVacation: 'Add vacation',
    editVacation: 'Edit vacation',
    vacationHint: 'During vacation you can work up to {vac} hours a week; in normal periods, {normal} hours.',
    vacationEmpty: 'No vacation added yet. Add your school holiday dates and the limit becomes {vac} hours for that period.',
    vacationBadge: 'Vacation',
    vacationPerWeek: 'limit {vac}h/week',
    settings: 'Settings',
    deleteAll: 'Delete all data',
    footerNote: 'Your records stay only on your own phone/browser. Nobody else can see them.',
    start24: 'Start (24h)',
    end24: 'End (24h)',
    startHour: 'Start hour',
    startMin: 'Start minute',
    endHour: 'End hour',
    endMin: 'End minute',
    breakMinutes: 'Break (minutes)',
    previewTotal: 'Total: {hm} ({dec})',
    nextDay: 'next day',
    overnightHint: 'For overnight shifts pick an end hour of 24–32 (e.g. 06:00 next morning = 30:00). An end earlier than the start also counts as the next day.',
    delete: 'Delete',
    cancel: 'Cancel',
    save: 'Save',
    ok: 'OK',
    jobName: 'Job name',
    jobNamePh: 'e.g. Ramen shop',
    color: 'Color',
    deleteJob: 'Delete job',
    newJob: 'New job',
    editJob: 'Edit job',
    jobKeepOne: 'At least one job must remain, so this one cannot be deleted.',
    jobHasShifts: 'This job has {n} shifts — delete them or move them to another job first, then the job can be deleted.',
    vacFrom: 'Vacation from',
    vacTo: 'Vacation to',
    vacationModalHint: 'The weekly limit in this period will be <strong>{vac}</strong> hours. A vacation can span across months.',
    normalLimitLabel: 'Normal weekly limit (hours)',
    vacationLimitLabel: 'Vacation weekly limit (hours)',
    pickDate: 'Pick a date',
    pickDayOption: '— Pick a date —',
    pickJobOption: '— Pick a job —',
    pickJob: 'Pick which job this is',
    checkTimes: 'Check the times — the end must be after the start, and the break cannot be longer than the shift',
    shiftSaved: 'Shift saved ✓',
    shiftAdded: 'Shift added ✓',
    confirmDeleteShift: 'Delete this shift?',
    shiftDeleted: 'Shift deleted',
    enterJobName: 'Enter a job name',
    jobSaved: 'Job saved ✓',
    jobAdded: 'New job added ✓',
    confirmDeleteJob: 'Delete this job?',
    jobDeleted: 'Job deleted',
    pickBothDates: 'Pick both dates',
    endBeforeStart: 'The end date cannot be before the start date',
    vacationSaved: 'Vacation saved ✓',
    vacationAdded: 'Vacation added — limit is {vac} hours in this period ✓',
    confirmDeleteVacation: 'Delete this vacation period?',
    vacationDeleted: 'Vacation deleted',
    enterNumbers: 'Enter valid numbers',
    settingsSaved: 'Settings saved ✓',
    confirmDeleteAll1: 'Delete all shifts, jobs and vacations and start fresh? This cannot be undone.',
    confirmDeleteAll2: 'Are you sure? All data will be permanently deleted.',
    allDeleted: 'All data deleted — fresh start',
    zoomFitted: 'Fitted to screen ({pct}%)',
    appInstalled: 'App installed 🎉',
    months: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
    monthTitle: '{month} {year}',
    days: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    hm: '{h}h {m}m',
    helpBody:
      '<p><strong>Baito Hours Calculator</strong> — Created by Mohammad Hafiz</p>' +
      '<p>For students working part-time (baito) in Japan. Enter your shifts and it calculates automatically: hours per day, the monthly total, and an <strong>OVER</strong> warning if you pass the weekly limit. Below is what every option does, step by step.</p>' +
      '<h4>1. Adding a shift</h4><ol>' +
      '<li>Open the sheet for the month of the shift (see 4 below).</li>' +
      '<li>Tap <strong>+ Add shift</strong>, or tap the empty row for that date in the table.</li>' +
      '<li>Pick the <strong>date</strong>. If you opened the form by tapping that date row, the date is already filled in; from the <strong>+ Add shift</strong> button you pick it yourself, so a shift never lands on the wrong date. The month stays the sheet month.</li>' +
      '<li>Pick the <strong>job</strong> — which job this shift belongs to must also be chosen by hand.</li>' +
      '<li>Set <strong>start</strong> and <strong>end</strong> times (24-hour). If the shift ends after midnight, choose end hour 24, 25, 26… — for example 25:00 for 1 a.m.</li>' +
      '<li>Enter the <strong>break</strong> in minutes (0 if none).</li>' +
      '<li>Check the total at the bottom and tap <strong>Save</strong>. If date or job is not picked, it will remind you instead of saving.</li></ol>' +
      '<h4>2. Editing or deleting a shift</h4><p>Tap a shift row in the table to open it. Change it and tap <strong>Save</strong>, or use the <strong>Delete</strong> button at the bottom to remove it.</p>' +
      '<h4>3. Adding and editing jobs</h4><p>With more than one job, tap <strong>+ Add job</strong> and choose a name and color. Tap a job name to change its name/color. Remember: the weekly limit is calculated across <strong>all jobs combined</strong>, never per job.</p>' +
      '<h4>4. Month sheets and zoom</h4><p>Each month is its own sheet — tap the tabs above the table to change month, or use ◀ ▶ for previous/next month. Use <strong>+ / −</strong> to zoom the table, and <strong>Fit</strong> to see a full row on one line.</p>' +
      '<h4>5. Adding a vacation period</h4><ol>' +
      '<li>In <strong>Vacation &amp; settings</strong> below, tap <strong>+ Add vacation</strong>.</li>' +
      '<li>Enter the school holiday <strong>start</strong> and <strong>end</strong> dates and save. A vacation can span months (e.g. 24 Dec – 5 Jan).</li>' +
      '<li>Vacation days are marked with a small dot in the table.</li></ol>' +
      '<h4>6. The limit rules (most important)</h4><ul>' +
      '<li>Normal periods: max <strong>28 hours</strong> a week. School vacation: max <strong>40 hours</strong> a week.</li>' +
      '<li>Vacation and normal periods are counted <strong>separately and never mix</strong> — the 40-hour count covers vacation days only.</li>' +
      '<li>Normal days <strong>before</strong> a vacation <strong>connect</strong> to normal days <strong>after</strong> it — the last 7 normal days are counted, skipping the vacation days in between. So heavy work before a vacation can make the first day after it OVER.</li>' +
      '<li>The 7-day count stays connected across months and years.</li>' +
      '<li>At the top, <strong>Last 7 days</strong> and <strong>Status</strong> show today: SAFE means within the limit, OVER means past it. Every table row also shows the 7-day total and status up to that day.</li></ul>' +
      '<h4>7. Saving the month as PDF</h4><p>Tap <strong>Save PDF</strong> above the table and the open month becomes a one-page PDF — handy for showing a teacher. On iPhone a Share screen appears; choose <strong>Save to Files</strong>. On Android/laptop it downloads directly.</p>' +
      '<h4>8. Backup save &amp; restore</h4><p><strong>Save backup</strong> below saves all your records (shifts, jobs, vacations, settings) as one small file — keep it somewhere safe like Google Drive. On a new phone, tap <strong>Restore backup</strong> and choose that file to get everything back. Remember: <strong>the PDF is for viewing/showing, the backup file is for restoring.</strong></p>' +
      '<h4>9. Changing language</h4><p>Choose <strong>বাংলা | English | 日本語</strong> at the top. Changing language never changes your records.</p>' +
      '<h4>10. Deleting everything</h4><p><strong>Delete all data</strong> in settings removes all shifts, jobs and vacations and starts fresh. It cannot be undone, so save a backup first.</p>' +
      '<h4>11. Installing on your phone</h4>' +
      '<p><strong>Android:</strong> open the link in Chrome → "Install app" button, or Chrome menu (⋮) → "Install app".</p>' +
      '<p><strong>iPhone:</strong> open the link in Safari → <strong>Share</strong> → <strong>Add to Home Screen</strong> → <strong>Add</strong>.</p>' +
      '<p>No Play Store/App Store needed. After installing it works without internet too.</p>' +
      '<h4>12. Settings (⚙️ button)</h4><p>The <strong>⚙️ Settings</strong> button is in <strong>Vacation &amp; settings</strong> below. There you can change the normal weekly limit (usually 28) and vacation limit (usually 40) — only change them if your school rule differs, otherwise leave them as they are. Backup save/restore and delete-all are in the same section.</p>' +
      '<h4>Right order for first use</h4><ol><li>Pick your language.</li><li>Set your job name, add another job if needed.</li><li>Add your school vacation dates if you know them.</li><li>Add shifts one by one — picking date and job yourself each time.</li><li>Check Last 7 days and SAFE/OVER at the top.</li><li>Save a backup to Google Drive now and then.</li></ol>' +
      '<h4>Your data</h4>' +
      '<p>All records stay only on your own phone/browser; nobody else can see them. Changing phones or clearing browser data erases them, so save a backup now and then. Only how many people opened the app is counted anonymously; no names, accounts or shifts are ever sent anywhere.</p>'
  },
  ja: {
    appTitle: 'バイト時間計算',
    brandSub: '留学生のためのシフト時間計算',
    installApp: 'アプリをインストール',
    install: 'インストール',
    help: 'ヘルプ',
    helpAbout: 'ヘルプと使い方（ユーザーマニュアル）',
    close: '閉じる',
    installBannerTitle: 'スマホでアプリのように使えます',
    welcomeTitle: '👋 ようこそ！バイト時間計算',
    welcomeText: 'アルバイトの時間をかんたんに記録できます。',
    welcomeGuide: '使い方を見る',
    installHintIOS: 'iPhone：Safariで共有ボタン → ホーム画面に追加 → 追加',
    installHintAndroid: 'Android：Chromeメニュー（⋮）→ アプリをインストール',
    installHintReady: 'ワンタップでホーム画面にアプリが追加されます。',
    summary: '概要',
    monthTotal: '今月の合計',
    last7: '直近7日間',
    status: '状態',
    shiftsCount: '{n}件のシフト',
    limitLine: '上限 {limit}h（{period}）· {hm}',
    normalPeriod: '通常期間',
    vacationPeriod: '休暇期間',
    overMsg: '上限を超えています！注意してください',
    canWorkMore: 'あと {x} 働けます',
    myJobs: '仕事',
    addJob: '仕事を追加',
    jobsHint: '仕事名をタップすると名前・色を変更できます。上限はすべての仕事の合計で計算されます。',
    jobThisMonth: '今月 {dec}（{hm}）',
    monthTable: '月別シート',
    monthSheets: '月別シート',
    dateInMonth: '日付（この月のシート）',
    dayOfMonth: '日',
    shiftMonthHint: '日だけ選んでください。月はこのシートのままです。',
    prevMonth: '前の月',
    nextMonth: '次の月',
    today: '今日',
    zoom: 'ズーム',
    zoomOut: '縮小',
    zoomIn: '拡大',
    fit: 'フィット',
    addShift: 'シフト追加',
    savePdf: 'PDF保存',
    backupSave: 'バックアップ保存',
    backupRestore: 'バックアップ復元',
    backupHint: 'バックアップファイルはGoogle Driveなど安全な場所に保存してください。新しいスマホでは「バックアップ復元」でそのファイルを選ぶと、すべての記録が戻ります。',
    backupSaved: 'バックアップファイルを保存しました ✓ 安全な場所に保管してください',
    backupRestored: 'バックアップを復元しました ✓ すべての記録が戻りました',
    backupInvalid: '正しいバックアップファイルではありません。現在の記録は変更されていません',
    confirmRestoreBackup: 'このバックアップを復元しますか？シフトが{n}件入っています。現在の記録はバックアップの内容に置き換わります。',
    pdfHintIOS: '共有画面で「ファイルに保存」を選ぶとPDFが保存されます',
    pdfDownloading: 'PDFをダウンロードしています…',
    pdfError: 'PDFを作成できませんでした。もう一度お試しください',
    pdfAllSafe: '今月はすべての日が上限以内です — SAFE',
    pdfOverDays: '今月は{n}日、上限を超えています — OVER',
    editShift: 'シフトを編集',
    colDate: '日付',
    colDay: '曜日',
    colJob: '仕事',
    colStart: '開始',
    colEnd: '終了',
    colBreak: '休憩',
    colHours: '時間',
    col7day: '7日間合計',
    footMonthTotal: '今月の合計（全ての仕事）',
    tableHint: '日付の行をタップするとシフトの追加・編集ができます。<span class="vacation-dot"></span> は休暇日です。詳しくは上のヘルプへ。',
    breakUnit: '分',
    vacationDay: '休暇日',
    vacationSettings: '休暇期間と設定',
    vacation: '休暇期間',
    addVacation: '休暇期間を追加',
    editVacation: '休暇期間を編集',
    vacationHint: '休暇期間は週{vac}時間まで、通常期間は週{normal}時間まで働けます。',
    vacationEmpty: '休暇期間はまだ登録されていません。学校の休みの日付を追加すると、その期間の上限は{vac}時間になります。',
    vacationBadge: '休暇',
    vacationPerWeek: '上限 {vac}h/週',
    settings: '設定',
    deleteAll: '全データを削除',
    footerNote: '記録は自分のスマホ／ブラウザにだけ保存されます。他の人は見ることができません。',
    start24: '開始（24時間制）',
    end24: '終了（24時間制）',
    startHour: '開始の時',
    startMin: '開始の分',
    endHour: '終了の時',
    endMin: '終了の分',
    breakMinutes: '休憩（分）',
    previewTotal: '合計：{hm}（{dec}）',
    nextDay: '翌日',
    overnightHint: '深夜シフトは終了を24〜32時で選んでください（例：翌朝6時＝30:00）。終了が開始より早い場合も翌日として計算します。',
    delete: '削除',
    cancel: 'キャンセル',
    save: '保存',
    ok: 'OK',
    jobName: '仕事名',
    jobNamePh: '例：ラーメン店',
    color: '色',
    deleteJob: '仕事を削除',
    newJob: '新しい仕事',
    editJob: '仕事を編集',
    jobKeepOne: '仕事は最低1つ必要なので、これは削除できません。',
    jobHasShifts: 'この仕事には{n}件のシフトがあります。先にシフトを削除するか他の仕事へ移してください。',
    vacFrom: '休暇開始日',
    vacTo: '休暇終了日',
    vacationModalHint: 'この期間の週の上限は <strong>{vac}</strong> 時間になります。月をまたいでも大丈夫です。',
    normalLimitLabel: '通常期間の週の上限（時間）',
    vacationLimitLabel: '休暇期間の週の上限（時間）',
    pickDate: '日付を選んでください',
    pickDayOption: '— 日付を選んでください —',
    pickJobOption: '— 仕事を選んでください —',
    pickJob: 'どの仕事か選んでください',
    checkTimes: '時間を確認してください。終了は開始より後で、休憩は勤務時間より短くしてください',
    shiftSaved: 'シフトを保存しました ✓',
    shiftAdded: 'シフトを追加しました ✓',
    confirmDeleteShift: 'このシフトを削除しますか？',
    shiftDeleted: 'シフトを削除しました',
    enterJobName: '仕事名を入力してください',
    jobSaved: '仕事を保存しました ✓',
    jobAdded: '新しい仕事を追加しました ✓',
    confirmDeleteJob: 'この仕事を削除しますか？',
    jobDeleted: '仕事を削除しました',
    pickBothDates: '開始日と終了日の両方を選んでください',
    endBeforeStart: '終了日が開始日より前になっています',
    vacationSaved: '休暇期間を保存しました ✓',
    vacationAdded: '休暇期間を追加しました。この期間の上限は{vac}時間です ✓',
    confirmDeleteVacation: 'この休暇期間を削除しますか？',
    vacationDeleted: '休暇期間を削除しました',
    enterNumbers: '正しい数字を入力してください',
    settingsSaved: '設定を保存しました ✓',
    confirmDeleteAll1: 'すべてのシフト・仕事・休暇期間を削除して最初から始めますか？元に戻せません。',
    confirmDeleteAll2: '本当によろしいですか？全データが完全に削除されます。',
    allDeleted: '全データを削除しました',
    zoomFitted: '画面に合わせました（{pct}%）',
    appInstalled: 'アプリをインストールしました 🎉',
    months: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'],
    monthTitle: '{year}年{month}',
    days: ['日', '月', '火', '水', '木', '金', '土'],
    hm: '{h}時間{m}分',
    helpBody:
      '<p><strong>バイト時間計算</strong> — Created by Mohammad Hafiz</p>' +
      '<p>日本でアルバイトをする留学生のためのアプリです。シフトを入力すると、1日ごとの時間、月の合計、そして週の上限を超えたときの <strong>OVER</strong> 警告が自動で計算されます。以下、各機能の使い方を順番に説明します。</p>' +
      '<h4>1. シフトの追加</h4><ol>' +
      '<li>シフトのある月のシートを開きます（下の4を参照）。</li>' +
      '<li><strong>＋ シフト追加</strong>をタップするか、表のその日付の空行をタップします。</li>' +
      '<li><strong>日付</strong>を選びます。表のその日付の行をタップして開いた場合は日付が入っています。<strong>＋ シフト追加</strong>ボタンから開いた場合は自分で選ぶので、間違った日付に保存されません。月はシートの月のままです。</li>' +
      '<li><strong>仕事</strong>も自分で選んでください。どの仕事のシフトか手で選ぶ必要があります。</li>' +
      '<li><strong>開始</strong>と<strong>終了</strong>の時刻を入れます（24時間制）。深夜を過ぎて終わる場合は終了の時間を24、25、26…から選びます（例：午前1時終了は25:00）。</li>' +
      '<li><strong>休憩</strong>時間を分で入れます（なければ0）。</li>' +
      '<li>下の合計を確認して<strong>保存</strong>をタップします。日付や仕事が選ばれていないと、保存されずに知らせます。</li></ol>' +
      '<h4>2. シフトの編集・削除</h4><p>表のシフト行をタップすると開きます。直して<strong>保存</strong>、消す場合は下の<strong>削除</strong>ボタンを使います。</p>' +
      '<h4>3. 仕事の追加・編集</h4><p>仕事が複数ある場合は<strong>＋ 仕事を追加</strong>で名前と色を選んで作ります。仕事名をタップすると名前・色を変えられます。週の上限は<strong>すべての仕事の合計</strong>で計算されます。</p>' +
      '<h4>4. 月シートとズーム</h4><p>月ごとにシートが分かれています。表の上のタブで月を変えるか、◀ ▶で前月・翌月へ移動します。<strong>＋ / −</strong>で表を拡大・縮小、<strong>フィット</strong>で1行を1列に収めます。</p>' +
      '<h4>5. 休暇期間の追加</h4><ol>' +
      '<li>下の<strong>休暇期間と設定</strong>で<strong>＋ 休暇期間を追加</strong>をタップします。</li>' +
      '<li>学校の休みの<strong>開始日</strong>と<strong>終了日</strong>を入れて保存します。月をまたいでも大丈夫です（例：12月24日〜1月5日）。</li>' +
      '<li>休暇日は表に小さな印で表示されます。</li></ol>' +
      '<h4>6. 上限のルール（一番大切）</h4><ul>' +
      '<li>通常期間は週<strong>28時間</strong>まで、学校の休暇期間は週<strong>40時間</strong>までです。</li>' +
      '<li>休暇期間と通常期間は<strong>別々に計算され、混ざりません</strong>。40時間の計算は休暇日だけが対象です。</li>' +
      '<li>休暇<strong>前</strong>の通常日は休暇<strong>後</strong>の通常日と<strong>つながります</strong>。間の休暇日を除いた直近の通常日7日分を数えるので、休暇前に働きすぎると休暇明け初日にOVERになることがあります。</li>' +
      '<li>7日間の計算は月や年をまたいでもつながっています。</li>' +
      '<li>上の<strong>直近7日間</strong>と<strong>状態</strong>は今日の計算です。SAFEは上限以内、OVERは超過です。表の各行にもその日までの7日間合計と状態が表示されます。</li></ul>' +
      '<h4>7. 月のPDF保存</h4><p>表の上の<strong>PDFを保存</strong>をタップすると、開いている月が1ページのPDFになります。先生に見せるのに便利です。iPhoneでは共有画面で<strong>ファイルに保存</strong>を選びます。Android・パソコンでは直接ダウンロードされます。</p>' +
      '<h4>8. バックアップ保存と復元</h4><p>下の<strong>バックアップを保存</strong>で、すべての記録（シフト、仕事、休暇期間、設定）が小さなファイルになります。Google Driveなど安全な場所に置いてください。新しいスマホでは<strong>バックアップを復元</strong>でそのファイルを選ぶと全部戻ります。<strong>PDFは見る・見せるため、バックアップは記録を戻すため</strong>です。</p>' +
      '<h4>9. 言語の変更</h4><p>上の<strong>বাংলা | English | 日本語</strong>から選びます。言語を変えても記録は変わりません。</p>' +
      '<h4>10. すべて削除</h4><p>設定の<strong>すべてのデータを削除</strong>で、シフト・仕事・休暇期間がすべて消えて最初からになります。戻せないので、先にバックアップを保存してください。</p>' +
      '<h4>11. スマホへのインストール</h4>' +
      '<p><strong>Android：</strong>Chromeでリンクを開く →「アプリをインストール」、またはChromeメニュー（⋮）→「アプリをインストール」。</p>' +
      '<p><strong>iPhone：</strong>Safariでリンクを開く → <strong>共有</strong> → <strong>ホーム画面に追加</strong> → <strong>追加</strong>。</p>' +
      '<p>Play StoreやApp Storeは不要です。インストール後はインターネットなしでも使えます。</p>' +
      '<h4>12. 設定（⚙️ボタン）</h4><p><strong>⚙️ 設定</strong>ボタンは下の<strong>休暇期間と設定</strong>の中にあります。通常期間の上限（通常28時間）と休暇期間の上限（通常40時間）を変えられます。学校のルールが違う場合だけ変え、それ以外はそのままにしてください。バックアップ保存・復元と全データ削除も同じ場所にあります。</p>' +
      '<h4>初めて使うときの順番</h4><ol><li>言語を選びます。</li><li>仕事の名前を決め、必要なら仕事を追加します。</li><li>学校の休みの日付が分かれば休暇期間を追加します。</li><li>シフトを1つずつ追加します（毎回、日付と仕事を自分で選びます）。</li><li>上の直近7日間とSAFE/OVERを確認します。</li><li>ときどきバックアップをGoogle Driveに保存します。</li></ol>' +
      '<h4>あなたのデータ</h4>' +
      '<p>記録は自分のスマホ・ブラウザの中だけに保存され、他の人には見えません。機種変更やブラウザデータの削除で消えるので、ときどきバックアップを保存してください。アプリを開いた人数だけが匿名で数えられ、名前・アカウント・シフトが送られることはありません。</p>'
  }
};

var currentLang = 'bn';

function t(key, params) {
  var dict = I18N[currentLang] || I18N.bn;
  var str = dict[key] != null ? dict[key] : (I18N.bn[key] != null ? I18N.bn[key] : key);
  if (params) {
    Object.keys(params).forEach(function (k) {
      str = String(str).split('{' + k + '}').join(params[k]);
    });
  }
  return str;
}

function setLanguage(lang) {
  if (I18N[lang]) currentLang = lang;
  return currentLang;
}

/* ---------- Pure calculation helpers (also unit-testable in Node) ---------- */

function timeToMinutes(t) {
  var parts = String(t).split(':');
  return (parseInt(parts[0], 10) || 0) * 60 + (parseInt(parts[1], 10) || 0);
}

/* Worked minutes for one shift. End earlier than start means the shift
   crosses midnight (legacy entry); extended ends (24-32) already encode
   that. Equal start/end is zero-length, not a 24-hour shift. */
function shiftMinutes(start, end, breakMin) {
  var s = timeToMinutes(start);
  var e = timeToMinutes(end);
  if (e < s) e += 24 * 60;
  var worked = e - s - (parseInt(breakMin, 10) || 0);
  return worked > 0 ? worked : 0;
}

function minutesToDecimal(min) {
  return Math.round((min / 60) * 100) / 100;
}

function formatHM(min) {
  min = Math.max(0, Math.round(min));
  return t('hm', { h: Math.floor(min / 60), m: min % 60 });
}

/* Short hours+minutes for table cells, e.g. 5h 41m (not 5.68). */
function formatHMShort(min) {
  min = Math.max(0, Math.round(min));
  return Math.floor(min / 60) + 'h ' + (min % 60) + 'm';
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

/* Rolling total over the last 7 days OF THE SAME PERIOD TYPE ending on
   dateStr. Vacation and normal days never mix, but each type connects
   across the other: normal days before a vacation join up with normal
   days after it (vacation days in between are skipped), and vacation
   days count only among themselves.
   E.g. vacation 24 Dec-5 Jan: on 6 Jan (normal) the 7 normal days are
   6 Jan plus 17-23 Dec, so pre-vacation hours still count toward the
   28h limit; on 26 Dec the count is vacation days 24-26 Dec only,
   against the 40h limit. */
function rolling7Minutes(dateStr, shifts, vacations) {
  var vac = vacations ? isVacationDay(dateStr, vacations) : false;
  var days = {};
  var d = dateStr, collected = 0, guard = 0;
  while (collected < 7 && guard < 3660) {
    if (!vacations || isVacationDay(d, vacations) === vac) {
      days[d] = true;
      collected++;
    }
    d = addDays(d, -1);
    guard++;
  }
  var total = 0;
  for (var i = 0; i < shifts.length; i++) {
    if (days[shifts[i].date]) {
      total += shiftMinutes(shifts[i].start, shifts[i].end, shifts[i].breakMin);
    }
  }
  return total;
}

function isOver(dateStr, state) {
  return rolling7Minutes(dateStr, state.shifts, state.vacations) > limitForDate(dateStr, state) * 60;
}

/* ---------- Backup export / import (pure, unit-testable) ---------- */

function isValidDateStr(s) {
  if (typeof s !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(s)) return false;
  var d = parseDate(s);
  return toDateStr(d) === s; // rejects e.g. 2026-02-31 rolling into March
}

function isValidTimeStr(s, maxHour) {
  if (typeof s !== 'string') return false;
  var m = /^(\d{1,2}):(\d{2})$/.exec(s);
  if (!m) return false;
  var h = parseInt(m[1], 10);
  var min = parseInt(m[2], 10);
  return h >= 0 && h <= maxHour && min >= 0 && min <= 59;
}

function cloneJson(obj) {
  return JSON.parse(JSON.stringify(obj));
}

/* Build the backup file object. Contains everything needed to restore
   on a new phone/browser: shifts, jobs, vacations, weekly limits,
   plus language and zoom when provided. */
function createBackup(state, options) {
  options = options || {};
  return {
    app: BACKUP_APP_ID,
    backupVersion: BACKUP_VERSION,
    exportedAt: options.exportedAt || new Date().toISOString(),
    data: {
      jobs: cloneJson(state.jobs || []),
      shifts: cloneJson(state.shifts || []),
      vacations: cloneJson(state.vacations || []),
      settings: {
        normalLimit: state.settings ? state.settings.normalLimit : 28,
        vacationLimit: state.settings ? state.settings.vacationLimit : 40
      },
      installDismissed: !!state.installDismissed
    },
    preferences: {
      language: options.language || null,
      zoom: typeof options.zoom === 'number' ? options.zoom : null
    }
  };
}

/* Validate a parsed backup object. Returns a normalized
   { state, language, zoom, exportedAt } or null if the file is not a
   sane backup for this app — callers must leave current data untouched
   on null. Extra/legacy fields (e.g. an old monthlyTarget) are ignored. */
function validateBackup(obj) {
  if (!obj || typeof obj !== 'object' || Array.isArray(obj)) return null;
  if (obj.app !== BACKUP_APP_ID) return null;
  if (typeof obj.backupVersion !== 'number' || obj.backupVersion < 1 ||
      obj.backupVersion > BACKUP_VERSION) return null;
  var data = obj.data;
  if (!data || typeof data !== 'object') return null;
  if (!Array.isArray(data.jobs) || !data.jobs.length) return null;
  if (!Array.isArray(data.shifts) || !Array.isArray(data.vacations)) return null;

  var jobIds = {};
  var jobs = [];
  for (var i = 0; i < data.jobs.length; i++) {
    var j = data.jobs[i];
    if (!j || typeof j.id !== 'string' || !j.id || jobIds[j.id]) return null;
    if (typeof j.name !== 'string' || !j.name.trim() || j.name.length > 100) return null;
    if (typeof j.color !== 'string' || !/^#[0-9a-fA-F]{3,8}$/.test(j.color)) return null;
    jobIds[j.id] = true;
    jobs.push({ id: j.id, name: j.name, color: j.color });
  }

  var shiftIds = {};
  var shifts = [];
  for (var k = 0; k < data.shifts.length; k++) {
    var s = data.shifts[k];
    if (!s || typeof s.id !== 'string' || !s.id || shiftIds[s.id]) return null;
    if (!isValidDateStr(s.date)) return null;
    if (!jobIds[s.jobId]) return null;
    if (!isValidTimeStr(s.start, 23) || !isValidTimeStr(s.end, 32)) return null;
    var breakMin = Number(s.breakMin);
    if (!isFinite(breakMin) || breakMin < 0 || breakMin > 24 * 60) return null;
    shiftIds[s.id] = true;
    shifts.push({
      id: s.id, date: s.date, jobId: s.jobId,
      start: s.start, end: s.end, breakMin: Math.round(breakMin)
    });
  }

  var vacIds = {};
  var vacations = [];
  for (var v = 0; v < data.vacations.length; v++) {
    var vac = data.vacations[v];
    if (!vac || typeof vac.id !== 'string' || !vac.id || vacIds[vac.id]) return null;
    if (!isValidDateStr(vac.start) || !isValidDateStr(vac.end) || vac.end < vac.start) return null;
    vacIds[vac.id] = true;
    vacations.push({ id: vac.id, start: vac.start, end: vac.end });
  }

  var savedSettings = data.settings || {};
  var validLimit = function (val, fallback) {
    val = parseFloat(val);
    return isFinite(val) && val > 0 && val <= 168 ? val : fallback;
  };

  var prefs = (obj.preferences && typeof obj.preferences === 'object') ? obj.preferences : {};
  var language = I18N[prefs.language] ? prefs.language : null;
  var zoomPref = parseFloat(prefs.zoom);
  var zoom = (isFinite(zoomPref) && zoomPref >= ZOOM_MIN && zoomPref <= ZOOM_MAX)
    ? zoomPref : null;

  return {
    state: {
      jobs: jobs,
      shifts: shifts,
      vacations: vacations,
      settings: {
        normalLimit: validLimit(savedSettings.normalLimit, 28),
        vacationLimit: validLimit(savedSettings.vacationLimit, 40)
      },
      installDismissed: !!data.installDismissed
    },
    language: language,
    zoom: zoom,
    exportedAt: typeof obj.exportedAt === 'string' ? obj.exportedAt : null
  };
}

/* ---------- Minimal PDF builder (pure, unit-testable in Node) ----------
   Wraps JPEG page images (rendered on a canvas with system fonts, so
   Bengali/Japanese text is correct) into a valid multi-page PDF.
   No external library, works offline, and — unlike window.print() —
   works inside an installed iOS PWA. pages: [{ jpeg:Uint8Array,
   width, height (image px), pageWidth, pageHeight (PDF points) }] */
function buildPdfFromJpegs(pages) {
  var chunks = [];
  var length = 0;
  function pushBytes(bytes) { chunks.push(bytes); length += bytes.length; }
  function pushText(str) {
    var bytes = new Uint8Array(str.length);
    for (var i = 0; i < str.length; i++) bytes[i] = str.charCodeAt(i) & 0xff;
    pushBytes(bytes);
  }
  var offsets = {}; // object number -> byte offset
  function beginObj(num) { offsets[num] = length; pushText(num + ' 0 obj\n'); }

  pushText('%PDF-1.4\n%\xe2\xe3\xcf\xd3\n');

  // Object layout: 1=Catalog, 2=Pages, then per page i:
  // 3+3i=Page, 4+3i=Contents, 5+3i=Image.
  var kids = pages.map(function (_, i) { return (3 + i * 3) + ' 0 R'; }).join(' ');
  beginObj(1);
  pushText('<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');
  beginObj(2);
  pushText('<< /Type /Pages /Kids [' + kids + '] /Count ' + pages.length + ' >>\nendobj\n');

  pages.forEach(function (page, i) {
    var pageObj = 3 + i * 3;
    var contentObj = pageObj + 1;
    var imageObj = pageObj + 2;
    var content = 'q ' + page.pageWidth + ' 0 0 ' + page.pageHeight + ' 0 0 cm /Im0 Do Q\n';
    beginObj(pageObj);
    pushText('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ' + page.pageWidth + ' ' +
      page.pageHeight + '] /Resources << /XObject << /Im0 ' + imageObj +
      ' 0 R >> >> /Contents ' + contentObj + ' 0 R >>\nendobj\n');
    beginObj(contentObj);
    pushText('<< /Length ' + content.length + ' >>\nstream\n' + content + 'endstream\nendobj\n');
    beginObj(imageObj);
    pushText('<< /Type /XObject /Subtype /Image /Width ' + page.width +
      ' /Height ' + page.height + ' /ColorSpace /DeviceRGB /BitsPerComponent 8' +
      ' /Filter /DCTDecode /Length ' + page.jpeg.length + ' >>\nstream\n');
    pushBytes(page.jpeg);
    pushText('\nendstream\nendobj\n');
  });

  var totalObjs = 2 + pages.length * 3;
  var xrefPos = length;
  var xref = 'xref\n0 ' + (totalObjs + 1) + '\n0000000000 65535 f \n';
  for (var n = 1; n <= totalObjs; n++) {
    xref += String(offsets[n]).padStart(10, '0') + ' 00000 n \n';
  }
  xref += 'trailer\n<< /Size ' + (totalObjs + 1) + ' /Root 1 0 R >>\n' +
    'startxref\n' + xrefPos + '\n%%EOF\n';
  pushText(xref);

  var out = new Uint8Array(length);
  var pos = 0;
  chunks.forEach(function (c) { out.set(c, pos); pos += c.length; });
  return out;
}


/* ---------- PDF page layout (pure, unit-testable in Node) ----------
   A whole month must fit on ONE A4 landscape page. The old layout
   reserved a tall summary block and refused to shrink rows below
   10.5pt, so a month with extra shift rows (double-shift days)
   spilled onto a second page. Now the summary is compact and row
   height/font shrink dynamically with the row count: a typical
   month (31 days, up to ~49 rows with 2 jobs) is always 1 page.
   Only truly extreme row counts paginate, balanced across pages
   with the summary reserved on every page so nothing overflows. */
var PDF_PAGE_W = 842; // A4 landscape, PDF points
var PDF_PAGE_H = 595;
function pdfLayout(rowCount, jobCount) {
  var margin = 18, titleH = 30, headH = 19, footH = 18;
  var jobs = Math.max(1, jobCount || 1);
  // Matches the summary drawing: title baseline +13, first job/status
  // line +15, each extra job +13, plus descender room.
  var summaryH = 33 + (jobs - 1) * 13;
  var availH = PDF_PAGE_H - margin * 2 - titleH - headH - footH - summaryH;
  var rows = Math.max(1, rowCount || 1);
  var MIN_ROW_H = 9; // smallest readable row; ~49 rows fit with 2 jobs
  var pages, perPage, rowH;
  if (availH / rows >= MIN_ROW_H) {
    pages = 1;
    perPage = rows;
    rowH = Math.min(15, availH / rows);
  } else {
    pages = Math.ceil(rows / Math.floor(availH / MIN_ROW_H));
    perPage = Math.ceil(rows / pages);
    rowH = Math.min(13.5, availH / perPage);
  }
  var fontSize = rowH >= 13 ? 10 : rowH >= 11.5 ? 9.5 : rowH >= 10 ? 9 : 8.5;
  return {
    margin: margin, titleH: titleH, headH: headH, footH: footH,
    summaryH: summaryH, availH: availH, rowH: rowH, fontSize: fontSize,
    perPage: perPage, pages: pages,
    // Total height used on the fullest page; must stay <= page height.
    usedH: margin * 2 + titleH + headH + footH + summaryH +
      Math.min(rows, perPage) * rowH
  };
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
    isOver: isOver,
    createBackup: createBackup,
    validateBackup: validateBackup,
    buildPdfFromJpegs: buildPdfFromJpegs,
    pdfLayout: pdfLayout,
    BACKUP_APP_ID: BACKUP_APP_ID,
    BACKUP_VERSION: BACKUP_VERSION,
    t: t,
    setLanguage: setLanguage,
    I18N: I18N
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
        settings: { normalLimit: 28, vacationLimit: 40 },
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
        // Keep only the two weekly limits, as valid positive numbers.
        // (Older saved data may carry a monthlyTarget field — it is
        // dropped here; shifts, jobs and vacations are untouched.)
        var saved = s.settings || {};
        var validLimit = function (v, fallback) {
          v = parseFloat(v);
          return isFinite(v) && v > 0 ? v : fallback;
        };
        s.settings = {
          normalLimit: validLimit(saved.normalLimit, 28),
          vacationLimit: validLimit(saved.vacationLimit, 40)
        };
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
    var hasSavedZoom = false;
    try {
      var savedZoom = parseFloat(localStorage.getItem(ZOOM_KEY));
      if (isFinite(savedZoom) && savedZoom >= ZOOM_MIN && savedZoom <= ZOOM_MAX) {
        zoom = savedZoom; hasSavedZoom = true;
      }
    } catch (e) { /* default 100% / auto-fit on phones */ }

    try {
      var savedLang = localStorage.getItem(LANG_KEY);
      if (savedLang && I18N[savedLang]) currentLang = savedLang;
    } catch (e) { /* default Bengali */ }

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
    function monthKey(year, month) {
      return year + '-' + String(month + 1).padStart(2, '0');
    }
    function shiftedMonth(year, month, delta) {
      var d = new Date(year, month + delta, 1);
      return [d.getFullYear(), d.getMonth()];
    }

    /* Month sheet tabs: one sheet per month, like a spreadsheet workbook.
       Shows every month that has shifts, the current month, and the months
       either side of the open sheet so he can move forward/back. */
    function renderMonthTabs() {
      var wrap = $('monthTabs');
      if (!wrap) return;
      var counts = {};
      state.shifts.forEach(function (s) {
        if (/^\d{4}-\d{2}-\d{2}$/.test(s.date)) {
          var k = s.date.slice(0, 7);
          counts[k] = (counts[k] || 0) + 1;
        }
      });
      var keys = {};
      Object.keys(counts).forEach(function (k) { keys[k] = true; });
      var now = new Date();
      [
        shiftedMonth(viewYear, viewMonth, -1), [viewYear, viewMonth], shiftedMonth(viewYear, viewMonth, 1),
        shiftedMonth(now.getFullYear(), now.getMonth(), -1),
        [now.getFullYear(), now.getMonth()],
        shiftedMonth(now.getFullYear(), now.getMonth(), 1)
      ].forEach(function (ym) { keys[monthKey(ym[0], ym[1])] = true; });

      wrap.innerHTML = '';
      var activeBtn = null;
      Object.keys(keys).sort().forEach(function (k) {
        var y = parseInt(k.slice(0, 4), 10);
        var m = parseInt(k.slice(5, 7), 10) - 1;
        var isActive = y === viewYear && m === viewMonth;
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'month-tab' + (isActive ? ' active' : '');
        btn.setAttribute('role', 'tab');
        btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
        btn.innerHTML = esc(t('monthTitle', { month: t('months')[m], year: y })) +
          (counts[k] ? '<span class="tab-count">' + counts[k] + '</span>' : '');
        btn.addEventListener('click', function () {
          viewYear = y; viewMonth = m;
          render();
        });
        if (isActive) activeBtn = btn;
        wrap.appendChild(btn);
      });
      if (activeBtn) {
        wrap.scrollLeft = Math.max(0, activeBtn.offsetLeft - (wrap.clientWidth - activeBtn.offsetWidth) / 2);
      }
    }
    function limitParams() {
      return { vac: state.settings.vacationLimit, normal: state.settings.normalLimit };
    }

    var toastTimer = null;
    function toast(msg) {
      var el = $('toast');
      el.textContent = msg;
      el.hidden = false;
      clearTimeout(toastTimer);
      toastTimer = setTimeout(function () { el.hidden = true; }, 2600);
    }

    /* ----- Language ----- */

    function applyLanguage() {
      document.documentElement.lang = currentLang;
      document.title = t('appTitle') + ' — Created by Mohammad Hafiz';
      document.querySelectorAll('[data-i18n]').forEach(function (el) {
        el.textContent = t(el.getAttribute('data-i18n'), limitParams());
      });
      document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
        el.innerHTML = t(el.getAttribute('data-i18n-html'), limitParams());
      });
      document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
        el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria')));
      });
      document.querySelectorAll('[data-i18n-ph]').forEach(function (el) {
        el.setAttribute('placeholder', t(el.getAttribute('data-i18n-ph')));
      });
      document.querySelectorAll('.lang-btn').forEach(function (btn) {
        btn.classList.toggle('active', btn.getAttribute('data-lang') === currentLang);
      });
    }

    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        setLanguage(btn.getAttribute('data-lang'));
        try { localStorage.setItem(LANG_KEY, currentLang); } catch (e) { /* ignore */ }
        applyLanguage();
        render();
        refreshInstallUI();
      });
    });

    /* ----- Rendering ----- */

    function renderSummary() {
      var monthShifts = shiftsInMonth();
      var monthMin = monthShifts.reduce(function (a, s) { return a + shiftMinutes(s.start, s.end, s.breakMin); }, 0);
      $('monthTotalValue').textContent = formatHM(monthMin);
      $('monthTotalSub').textContent = formatDecimal(monthMin) + ' · ' + t('shiftsCount', { n: monthShifts.length });

      var todayStr = toDateStr(new Date());
      var weekMin = rolling7Minutes(todayStr, state.shifts, state.vacations);
      var limit = limitForDate(todayStr, state);
      var vac = isVacationDay(todayStr, state.vacations);
      $('weekTotalValue').textContent = formatDecimal(weekMin);
      $('weekLimitSub').textContent = t('limitLine', {
        limit: limit,
        period: t(vac ? 'vacationPeriod' : 'normalPeriod'),
        hm: formatHM(weekMin)
      });

      var over = weekMin > limit * 60;
      var statusEl = $('statusValue');
      statusEl.textContent = over ? 'OVER ⚠️' : 'SAFE';
      statusEl.className = 'stat-value ' + (over ? 'status-over' : 'status-safe');
      $('statusCard').classList.toggle('over', over);
      $('statusSub').textContent = over
        ? t('overMsg')
        : t('canWorkMore', { x: formatDecimal(limit * 60 - weekMin) });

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
          '<span class="job-total">' + esc(t('jobThisMonth', { dec: formatDecimal(min), hm: formatHM(min) })) + '</span>';
        btn.addEventListener('click', function () { openJobModal(job.id); });
        wrap.appendChild(btn);
      });
    }

    function renderTable() {
      $('monthTitle').textContent = t('monthTitle', {
        month: t('months')[viewMonth],
        year: viewYear
      });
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
        var rollMin = rolling7Minutes(dateStr, state.shifts, state.vacations);
        var limit = limitForDate(dateStr, state);
        var over = rollMin > limit * 60;
        var vac = isVacationDay(dateStr, state.vacations);

        var rows = dayShifts.length ? dayShifts : [null];
        rows.forEach(function (shift, idx) {
          var tr = document.createElement('tr');
          if (dateStr === todayStr) tr.className = 'today';
          if (dow === 0 || dow === 6) tr.classList.add('weekend');

          var dateCell = idx === 0
            ? '<td class="date-cell">' + d + (vac ? '<span class="vacation-dot" title="' + esc(t('vacationDay')) + '"></span>' : '') + '</td>' +
              '<td>' + esc(t('days')[dow]) + '</td>'
            : '<td class="date-cell"></td><td></td>';

          var cells;
          if (shift) {
            var job = jobById(shift.jobId);
            var min = shiftMinutes(shift.start, shift.end, shift.breakMin);
            cells =
              '<td><span class="job-tag"><span class="job-dot" style="background:' + esc(job.color) + '"></span>' + esc(job.name) + '</span></td>' +
              '<td class="num">' + esc(shift.start) + '</td>' +
              '<td class="num">' + esc(displayEnd(shift)) + '</td>' +
              '<td class="num">' + (shift.breakMin || 0) + ' ' + esc(t('breakUnit')) + '</td>' +
              '<td class="num strong">' + formatHMShort(min) + '</td>';
          } else {
            cells =
              '<td class="empty-cell">＋ ' + esc(t('addShift')) + '</td>' +
              '<td class="empty-cell">—</td><td class="empty-cell">—</td>' +
              '<td class="empty-cell">—</td><td class="empty-cell">—</td>';
          }

          var rollCell = idx === 0
            ? '<td class="num">' + minutesToDecimal(rollMin).toFixed(2) + ' / ' + limit + '</td>' +
              '<td><span class="pill ' + (over ? 'pill-over' : 'pill-safe') + '">' + (over ? 'OVER' : 'SAFE') + '</span></td>'
            : '<td></td><td></td>';

          tr.innerHTML = dateCell + cells + rollCell;
          var rowDate = dateStr; // capture this row's date for the click
          tr.addEventListener('click', function () {
            if (shift) openShiftModal(shift.id);
            else openShiftModal(null, rowDate);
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
        var p = document.createElement('p');
        p.className = 'vacation-empty';
        p.textContent = t('vacationEmpty', limitParams());
        wrap.appendChild(p);
        return;
      }
      state.vacations
        .slice()
        .sort(function (a, b) { return a.start < b.start ? -1 : 1; })
        .forEach(function (v) {
          var btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'vacation-item';
          btn.innerHTML = '<span class="vac-badge">' + esc(t('vacationBadge')) + '</span><span>' + esc(v.start) + ' → ' + esc(v.end) +
            '</span><span class="en">' + esc(t('vacationPerWeek', limitParams())) + '</span>';
          btn.addEventListener('click', function () { openVacationModal(v.id); });
          wrap.appendChild(btn);
        });
    }

    function render() {
      renderSummary();
      renderJobs();
      renderMonthTabs();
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

    /* End hour uses extended notation: 24-32 mean after midnight
       (e.g. 30:00 = 06:00 next day), as is common in Japan. */
    var END_HOUR_MAX = 32;

    function minuteOf(id) {
      return String((parseInt($(id).value, 10) || 0) % 60).padStart(2, '0');
    }
    function setMinute(id, min) {
      $(id).value = String(120 + (parseInt(min, 10) || 0)); // middle cycle
    }

    function fillTimeSelects() {
      var keep = {};
      ['startHour', 'startMin', 'endHour', 'endMin'].forEach(function (id) {
        keep[id] = $(id).value;
      });
      [['startHour', 24]].forEach(function (pair) {
        var sel = $(pair[0]);
        sel.innerHTML = '';
        for (var i = 0; i < pair[1]; i++) {
          var opt = document.createElement('option');
          opt.value = String(i).padStart(2, '0');
          opt.textContent = opt.value;
          sel.appendChild(opt);
        }
      });
      /* Minutes loop: 00-59 repeated in cycles, starting in the middle
         cycle, so scrolling past 59 continues 00, 01... and scrolling
         above 00 continues 59, 58... - it never gets stuck at an end.
         Option value = cycle*60 + minute; the real minute is value % 60. */
      ['startMin', 'endMin'].forEach(function (id) {
        var sel = $(id);
        sel.innerHTML = '';
        for (var cycle = 0; cycle < 5; cycle++) {
          for (var m = 0; m < 60; m++) {
            var mo = document.createElement('option');
            mo.value = String(cycle * 60 + m);
            mo.textContent = String(m).padStart(2, '0');
            sel.appendChild(mo);
          }
        }
      });
      var endSel = $('endHour');
      endSel.innerHTML = '';
      for (var h = 0; h <= END_HOUR_MAX; h++) {
        var o = document.createElement('option');
        o.value = String(h).padStart(2, '0');
        o.textContent = h >= 24
          ? h + ' (= ' + String(h - 24).padStart(2, '0') + ':00 ' + t('nextDay') + ')'
          : o.value;
        endSel.appendChild(o);
      }
      Object.keys(keep).forEach(function (id) {
        if (keep[id]) $(id).value = keep[id];
      });
    }
    fillTimeSelects();

    /* Display an overnight end in extended notation (01:39 after an
       evening start shows as 25:39), matching how it is entered. */
    function displayEnd(shift) {
      var endH = parseInt(shift.end.split(':')[0], 10) || 0;
      if (endH < 24 && timeToMinutes(shift.end) < timeToMinutes(shift.start) && endH + 24 <= END_HOUR_MAX) {
        return String(endH + 24).padStart(2, '0') + ':' + shift.end.split(':')[1];
      }
      return shift.end;
    }

    var editingShiftId = null;
    /* The shift form lives inside the open month sheet: year/month come
       automatically from that sheet, he only picks the day (1-31). */
    var formYear = viewYear;
    var formMonth = viewMonth;

    function fillDaySelect(selectedDay) {
      var daysInMonth = new Date(formYear, formMonth + 1, 0).getDate();
      var day = selectedDay ? Math.min(Math.max(1, selectedDay), daysInMonth) : 0;
      $('shiftMonthLabel').textContent = t('monthTitle', {
        month: t('months')[formMonth], year: formYear
      });
      var sel = $('shiftDay');
      sel.innerHTML = '';
      if (!day) {
        // New shift: no date pre-selected - he must pick it himself
        // every time, so a shift never lands on the wrong date.
        var ph = document.createElement('option');
        ph.value = '';
        ph.textContent = t('pickDayOption');
        sel.appendChild(ph);
      }
      for (var d = 1; d <= daysInMonth; d++) {
        var dow = new Date(formYear, formMonth, d).getDay();
        var opt = document.createElement('option');
        opt.value = String(d);
        opt.textContent = currentLang === 'ja'
          ? d + '日（' + t('days')[dow] + '）'
          : d + ' (' + t('days')[dow] + ')';
        sel.appendChild(opt);
      }
      sel.value = day ? String(day) : '';
    }

    function shiftFormValues() {
      var day = parseInt($('shiftDay').value, 10) || 0;
      return {
        date: monthKey(formYear, formMonth) + '-' + String(day).padStart(2, '0'),
        jobId: $('shiftJob').value,
        start: $('startHour').value + ':' + minuteOf('startMin'),
        end: $('endHour').value + ':' + minuteOf('endMin'),
        breakMin: Math.max(0, parseInt($('shiftBreak').value, 10) || 0)
      };
    }

    function updateShiftPreview() {
      var v = shiftFormValues();
      var min = shiftMinutes(v.start, v.end, v.breakMin);
      var day = parseInt($('shiftDay').value, 10) || 0;
      var dateLabel = day
        ? t('monthTitle', { month: t('months')[formMonth], year: formYear }) +
          (currentLang === 'ja' ? day + '日' : ', ' + day)
        : t('pickDate');
      $('shiftPreview').textContent = dateLabel + ' · ' +
        t('previewTotal', { hm: formatHM(min), dec: formatDecimal(min) });
    }
    ['shiftDay', 'startHour', 'startMin', 'endHour', 'endMin', 'shiftBreak'].forEach(function (id) {
      $(id).addEventListener('change', updateShiftPreview);
      $(id).addEventListener('input', updateShiftPreview);
    });

    /* Most frequently used start/end times across all saved shifts. */
    function frequentTimes() {
      var starts = {}, ends = {}, bestStart = '18:00', bestEnd = '22:00', bs = 0, be = 0;
      state.shifts.forEach(function (sh) {
        starts[sh.start] = (starts[sh.start] || 0) + 1;
        var e = displayEnd(sh);
        ends[e] = (ends[e] || 0) + 1;
      });
      Object.keys(starts).forEach(function (k) { if (starts[k] > bs) { bs = starts[k]; bestStart = k; } });
      Object.keys(ends).forEach(function (k) { if (ends[k] > be) { be = ends[k]; bestEnd = k; } });
      return { start: bestStart, end: bestEnd };
    }

    function openShiftModal(shiftId, presetDate) {
      editingShiftId = shiftId || null;
      fillTimeSelects(); // refresh extended-hour labels in current language
      var jobSel = $('shiftJob');
      jobSel.innerHTML = '';
      if (!shiftId) {
        // New shift: no job pre-selected either - he picks it himself.
        var jph = document.createElement('option');
        jph.value = '';
        jph.textContent = t('pickJobOption');
        jobSel.appendChild(jph);
      }
      state.jobs.forEach(function (job) {
        var opt = document.createElement('option');
        opt.value = job.id;
        opt.textContent = job.name;
        jobSel.appendChild(opt);
      });

      var shift = shiftId ? state.shifts.find(function (s) { return s.id === shiftId; }) : null;
      $('shiftModalTitle').textContent = t(shift ? 'editShift' : 'addShift');
      $('deleteShiftBtn').hidden = !shift;

      if (shift) {
        formYear = parseInt(shift.date.slice(0, 4), 10);
        formMonth = parseInt(shift.date.slice(5, 7), 10) - 1;
        fillDaySelect(parseInt(shift.date.slice(8, 10), 10));
        jobSel.value = shift.jobId;
        $('startHour').value = shift.start.split(':')[0];
        setMinute('startMin', shift.start.split(':')[1]);
        var shownEnd = displayEnd(shift);
        $('endHour').value = shownEnd.split(':')[0];
        setMinute('endMin', shownEnd.split(':')[1]);
        $('shiftBreak').value = shift.breakMin || 0;
      } else {
        formYear = viewYear;
        formMonth = viewMonth;
        // Date: pre-filled ONLY when he tapped that date's row in the
        // table (he chose the date by tapping it). From the Add shift
        // button no date is pre-selected, and the job is never
        // pre-selected - it must be picked by hand every time
        // (his corrections, 2026-12-29).
        fillDaySelect(presetDate ? parseInt(presetDate.slice(8, 10), 10) : 0);
        jobSel.value = '';
        // Start/end times default to his most frequently used ones
        // (e.g. always 18:00-25:00), so he only adjusts when different.
        var freq = frequentTimes();
        // Only the HOUR is auto-filled from his most-used times;
        // minutes always start at 00 (his correction, 2026-12-29).
        $('startHour').value = freq.start.split(':')[0];
        setMinute('startMin', 0);
        $('endHour').value = freq.end.split(':')[0];
        setMinute('endMin', 0);
        $('shiftBreak').value = 0;
      }
      updateShiftPreview();
      openModal('shiftModal');
    }

    $('shiftForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var v = shiftFormValues();
      var dayNum = parseInt($('shiftDay').value, 10);
      var daysInFormMonth = new Date(formYear, formMonth + 1, 0).getDate();
      if (!(dayNum >= 1 && dayNum <= daysInFormMonth)) { toast(t('pickDate')); $('shiftDay').focus(); return; }
      if (!v.jobId || !state.jobs.some(function (j) { return j.id === v.jobId; })) {
        toast(t('pickJob')); $('shiftJob').focus(); return;
      }
      var workedMin = shiftMinutes(v.start, v.end, v.breakMin);
      if (workedMin <= 0 || workedMin > 24 * 60) {
        toast(t('checkTimes'));
        return;
      }
      if (editingShiftId) {
        var s = state.shifts.find(function (x) { return x.id === editingShiftId; });
        if (s) Object.assign(s, v);
        toast(t('shiftSaved'));
      } else {
        state.shifts.push(Object.assign({ id: uid() }, v));
        toast(t('shiftAdded'));
      }
      save();
      viewYear = formYear;
      viewMonth = formMonth;
      closeModal($('shiftModal'));
      render();
    });

    $('deleteShiftBtn').addEventListener('click', function () {
      if (!editingShiftId) return;
      if (!confirm(t('confirmDeleteShift'))) return;
      state.shifts = state.shifts.filter(function (s) { return s.id !== editingShiftId; });
      save();
      closeModal($('shiftModal'));
      render();
      toast(t('shiftDeleted'));
    });

    $('addShiftBtn').addEventListener('click', function () { openShiftModal(null); });
    $('fabAddShift').addEventListener('click', function () { openShiftModal(null); });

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
        btn.setAttribute('aria-label', t('color') + ' ' + color);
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
      $('jobModalTitle').textContent = t(job ? 'editJob' : 'newJob');
      $('jobName').value = job ? job.name : 'Job ' + (state.jobs.length + 1);
      selectedJobColor = job ? job.color : JOB_COLORS[state.jobs.length % JOB_COLORS.length];
      renderColorSwatches();

      var shiftCount = job ? state.shifts.filter(function (s) { return s.jobId === job.id; }).length : 0;
      var canDelete = !!job && state.jobs.length > 1 && shiftCount === 0;
      $('deleteJobBtn').hidden = !job;
      $('deleteJobBtn').disabled = !canDelete;
      $('deleteJobBtn').style.opacity = canDelete ? '1' : '.45';
      $('jobDeleteHint').textContent = !job ? ''
        : state.jobs.length <= 1 ? t('jobKeepOne')
        : shiftCount > 0 ? t('jobHasShifts', { n: shiftCount })
        : '';
      openModal('jobModal');
      setTimeout(function () { $('jobName').focus(); $('jobName').select(); }, 60);
    }

    $('addJobBtn').addEventListener('click', function () { openJobModal(null); });

    $('jobForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var name = $('jobName').value.trim();
      if (!name) { toast(t('enterJobName')); return; }
      if (editingJobId) {
        var job = state.jobs.find(function (j) { return j.id === editingJobId; });
        if (job) { job.name = name; job.color = selectedJobColor; }
        toast(t('jobSaved'));
      } else {
        state.jobs.push({ id: uid(), name: name, color: selectedJobColor });
        toast(t('jobAdded'));
      }
      save();
      closeModal($('jobModal'));
      render();
    });

    $('deleteJobBtn').addEventListener('click', function () {
      if (!editingJobId) return;
      var shiftCount = state.shifts.filter(function (s) { return s.jobId === editingJobId; }).length;
      if (state.jobs.length <= 1 || shiftCount > 0) return; // protected
      if (!confirm(t('confirmDeleteJob'))) return;
      state.jobs = state.jobs.filter(function (j) { return j.id !== editingJobId; });
      save();
      closeModal($('jobModal'));
      render();
      toast(t('jobDeleted'));
    });

    /* ----- Vacation form ----- */

    var editingVacationId = null;

    function openVacationModal(vacationId) {
      editingVacationId = vacationId || null;
      var v = vacationId ? state.vacations.find(function (x) { return x.id === vacationId; }) : null;
      $('vacationModalTitle').textContent = t(v ? 'editVacation' : 'addVacation');
      $('deleteVacationBtn').hidden = !v;
      $('vacationStart').value = v ? v.start : toDateStr(new Date());
      $('vacationEnd').value = v ? v.end : addDays(toDateStr(new Date()), 13);
      openModal('vacationModal');
    }

    $('addVacationBtn').addEventListener('click', function () { openVacationModal(null); });

    $('vacationForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var start = $('vacationStart').value;
      var end = $('vacationEnd').value;
      if (!start || !end) { toast(t('pickBothDates')); return; }
      if (end < start) { toast(t('endBeforeStart')); return; }
      if (editingVacationId) {
        var v = state.vacations.find(function (x) { return x.id === editingVacationId; });
        if (v) { v.start = start; v.end = end; }
        toast(t('vacationSaved'));
      } else {
        state.vacations.push({ id: uid(), start: start, end: end });
        toast(t('vacationAdded', limitParams()));
      }
      save();
      closeModal($('vacationModal'));
      render();
    });

    $('deleteVacationBtn').addEventListener('click', function () {
      if (!editingVacationId) return;
      if (!confirm(t('confirmDeleteVacation'))) return;
      state.vacations = state.vacations.filter(function (v) { return v.id !== editingVacationId; });
      save();
      closeModal($('vacationModal'));
      render();
      toast(t('vacationDeleted'));
    });

    /* ----- Settings / delete all ----- */

    $('settingsBtn').addEventListener('click', function () {
      $('normalLimit').value = state.settings.normalLimit;
      $('vacationLimit').value = state.settings.vacationLimit;
      openModal('settingsModal');
    });

    $('settingsForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var normal = parseFloat($('normalLimit').value);
      var vac = parseFloat($('vacationLimit').value);
      if (!(normal > 0) || !(vac > 0)) {
        toast(t('enterNumbers'));
        return;
      }
      state.settings = { normalLimit: normal, vacationLimit: vac };
      save();
      closeModal($('settingsModal'));
      applyLanguage(); // hints embed the limit numbers
      render();
      toast(t('settingsSaved'));
    });

    $('deleteAllBtn').addEventListener('click', function () {
      if (!confirm(t('confirmDeleteAll1'))) return;
      if (!confirm(t('confirmDeleteAll2'))) return;
      state = defaultState();
      save();
      render();
      toast(t('allDeleted'));
    });

    /* ----- Backup save / restore ----- */

    $('backupSaveBtn').addEventListener('click', function () {
      var backup = createBackup(state, { language: currentLang, zoom: zoom });
      var blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = 'baito-backup-' + toDateStr(new Date()) + '.json';
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
      toast(t('backupSaved'));
    });

    $('backupRestoreBtn').addEventListener('click', function () {
      $('backupFileInput').click();
    });

    $('backupFileInput').addEventListener('change', function () {
      var input = $('backupFileInput');
      var file = input.files && input.files[0];
      input.value = ''; // allow picking the same file again later
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function () {
        var parsed = null;
        try { parsed = JSON.parse(String(reader.result)); } catch (e) { parsed = null; }
        var restored = parsed ? validateBackup(parsed) : null;
        if (!restored) {
          toast(t('backupInvalid')); // current data untouched
          return;
        }
        if (!confirm(t('confirmRestoreBackup', { n: restored.state.shifts.length }))) return;
        state = restored.state;
        save();
        if (restored.language) {
          setLanguage(restored.language);
          try { localStorage.setItem(LANG_KEY, currentLang); } catch (e) { /* ignore */ }
        }
        if (restored.zoom) {
          zoom = restored.zoom;
          hasSavedZoom = true;
          applyZoom(true);
        }
        applyLanguage();
        render();
        refreshInstallUI();
        toast(t('backupRestored'));
      };
      reader.onerror = function () { toast(t('backupInvalid')); };
      reader.readAsText(file);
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

    function applyZoom(persist) {
      document.documentElement.style.setProperty('--zoom', zoom);
      $('zoomLabel').textContent = Math.round(zoom * 100) + '%';
      if (persist) {
        try { localStorage.setItem(ZOOM_KEY, String(zoom)); } catch (e) { /* ignore */ }
      }
    }
    function zoomStep(dir) {
      // Finer 5% steps in the small range phones need, 10% above 60%.
      var step = (dir < 0 ? zoom <= 0.6 : zoom < 0.6) ? 0.05 : 0.1;
      zoom = Math.round((zoom + dir * step) * 100) / 100;
      zoom = Math.max(ZOOM_MIN, Math.min(ZOOM_MAX, zoom));
      applyZoom(true);
    }
    // Fit the WHOLE table (all 9 columns, one line per row) inside the
    // screen width, even if the text gets very small. Iterates because
    // a few fixed-size bits (borders, dots) do not scale perfectly.
    function fitZoom(showToast) {
      var wrap = $('tableWrap');
      var table = $('sheetTable');
      if (!wrap || !table || !wrap.clientWidth) return;
      zoom = 1; applyZoom(false);
      for (var i = 0; i < 6; i++) {
        if (table.scrollWidth <= wrap.clientWidth) break; // already fits, one line
        var ratio = (wrap.clientWidth - 1) / table.scrollWidth;
        zoom = Math.max(ZOOM_MIN, Math.min(1, Math.floor(zoom * ratio * 100) / 100));
        applyZoom(false);
        if (zoom <= ZOOM_MIN) break;
      }
      applyZoom(true);
      if (showToast) toast(t('zoomFitted', { pct: Math.round(zoom * 100) }));
    }
    $('zoomInBtn').addEventListener('click', function () { zoomStep(1); });
    $('zoomOutBtn').addEventListener('click', function () { zoomStep(-1); });
    $('zoomFitBtn').addEventListener('click', function () { fitZoom(true); });


    /* ----- Save month as PDF -----
       The PDF is generated in the app itself (canvas -> JPEG -> PDF),
       because window.print() does nothing inside an installed iOS PWA
       (Fiz's iPhone showed only the hint toast, no dialog). Drawing on
       a canvas uses system fonts, so Bengali/Japanese render correctly,
       and it works offline on iPhone, Android and desktop alike.
       The print stylesheet is kept for Ctrl+P on desktop. */

    function monthPdfData() {
      var daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
      var byDate = {};
      state.shifts.forEach(function (s) {
        (byDate[s.date] = byDate[s.date] || []).push(s);
      });
      var rows = [];
      var overDays = 0;
      for (var d = 1; d <= daysInMonth; d++) {
        var dateStr = monthPrefix() + '-' + String(d).padStart(2, '0');
        var dow = parseDate(dateStr).getDay();
        var dayShifts = (byDate[dateStr] || []).slice().sort(function (a, b) {
          return a.start < b.start ? -1 : 1;
        });
        var rollMin = rolling7Minutes(dateStr, state.shifts, state.vacations);
        var limit = limitForDate(dateStr, state);
        var over = rollMin > limit * 60;
        if (over) overDays++;
        var vac = isVacationDay(dateStr, state.vacations);
        (dayShifts.length ? dayShifts : [null]).forEach(function (shift, idx) {
          rows.push({
            d: d, dow: dow, vac: vac, first: idx === 0, weekend: dow === 0 || dow === 6,
            shift: shift, job: shift ? jobById(shift.jobId) : null,
            min: shift ? shiftMinutes(shift.start, shift.end, shift.breakMin) : 0,
            rollMin: rollMin, limit: limit, over: over
          });
        });
      }
      var monthShifts = shiftsInMonth();
      var monthMin = monthShifts.reduce(function (a, s) {
        return a + shiftMinutes(s.start, s.end, s.breakMin);
      }, 0);
      var jobTotals = state.jobs.map(function (job) {
        return {
          job: job,
          min: monthShifts
            .filter(function (s) { return s.jobId === job.id; })
            .reduce(function (a, s) { return a + shiftMinutes(s.start, s.end, s.breakMin); }, 0)
        };
      });
      return {
        monthLabel: t('monthTitle', { month: t('months')[viewMonth], year: viewYear }),
        rows: rows, overDays: overDays,
        monthMin: monthMin, monthShiftCount: monthShifts.length,
        jobTotals: jobTotals
      };
    }

    // Clean print-only copy of the open month sheet (desktop Ctrl+P).
    function buildPrintSheet() {
      var data = monthPdfData();
      var rowsHtml = data.rows.map(function (r) {
        var dateCell = r.first
          ? '<td>' + r.d + (r.vac ? ' <span class="print-vac" title="' + esc(t('vacationDay')) + '">●</span>' : '') + '</td><td>' + esc(t('days')[r.dow]) + '</td>'
          : '<td></td><td></td>';
        var cells = r.shift
          ? '<td><span class="print-dot" style="background:' + esc(r.job.color) + '"></span>' + esc(r.job.name) + '</td>' +
            '<td class="num">' + esc(r.shift.start) + '</td>' +
            '<td class="num">' + esc(displayEnd(r.shift)) + '</td>' +
            '<td class="num">' + (r.shift.breakMin || 0) + ' ' + esc(t('breakUnit')) + '</td>' +
            '<td class="num strong">' + formatHMShort(r.min) + '</td>'
          : '<td></td><td></td><td></td><td></td><td></td>';
        var rollCell = r.first
          ? '<td class="num">' + minutesToDecimal(r.rollMin).toFixed(2) + ' / ' + r.limit + '</td>' +
            '<td><span class="pill ' + (r.over ? 'pill-over' : 'pill-safe') + '">' + (r.over ? 'OVER' : 'SAFE') + '</span></td>'
          : '<td></td><td></td>';
        return '<tr' + (r.weekend ? ' class="weekend"' : '') + '>' + dateCell + cells + rollCell + '</tr>';
      }).join('');
      var jobTotalsHtml = data.jobTotals.map(function (jt) {
        return '<li><span class="print-dot" style="background:' + esc(jt.job.color) + '"></span>' +
          esc(jt.job.name) + ': <strong>' + esc(formatDecimal(jt.min)) + '</strong> (' + esc(formatHM(jt.min)) + ')</li>';
      }).join('');
      $('printSheet').innerHTML =
        '<div class="print-head">' +
          '<h1>' + esc(t('appTitle')) + ' — ' + esc(data.monthLabel) + '</h1>' +
          '<p class="print-credit">Created by Mohammad Hafiz</p>' +
        '</div>' +
        '<table class="print-table"><thead><tr>' +
          '<th>' + esc(t('colDate')) + '</th><th>' + esc(t('colDay')) + '</th>' +
          '<th>' + esc(t('colJob')) + '</th><th>' + esc(t('colStart')) + '</th>' +
          '<th>' + esc(t('colEnd')) + '</th><th>' + esc(t('colBreak')) + '</th>' +
          '<th>' + esc(t('colHours')) + '</th><th>' + esc(t('col7day')) + '</th>' +
          '<th>' + esc(t('status')) + '</th>' +
        '</tr></thead><tbody>' + rowsHtml + '</tbody>' +
        '<tfoot><tr><td colspan="6" class="foot-label">' + esc(t('footMonthTotal')) + '</td>' +
          '<td class="num strong">' + minutesToDecimal(data.monthMin).toFixed(2) + '</td>' +
          '<td colspan="2" class="num">' + esc(formatHM(data.monthMin)) + ' · ' +
            esc(t('shiftsCount', { n: data.monthShiftCount })) + '</td></tr></tfoot></table>' +
        '<div class="print-summary">' +
          '<div><h2>' + esc(t('myJobs')) + '</h2><ul>' + jobTotalsHtml + '</ul></div>' +
          '<div><h2>' + esc(t('status')) + '</h2><p class="' + (data.overDays ? 'print-over' : 'print-safe') + '">' +
            esc(data.overDays ? t('pdfOverDays', { n: data.overDays }) : t('pdfAllSafe')) + '</p></div>' +
        '</div>';
    }

    var PDF_SCALE = 2;    // canvas rendered at 2x so text stays sharp

    function pdfFont(size, weight) {
      return (weight ? weight + ' ' : '') + size + 'px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Noto Sans Bengali", "Hind Siliguri", "Hiragino Sans", "Noto Sans JP", sans-serif';
    }
    function fitText(ctx, text, maxWidth) {
      text = String(text);
      if (ctx.measureText(text).width <= maxWidth) return text;
      while (text.length > 1 && ctx.measureText(text + '…').width > maxWidth) {
        text = text.slice(0, -1);
      }
      return text + '…';
    }
    function roundRect(ctx, x, y, w, h, r) {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.arcTo(x + w, y, x + w, y + h, r);
      ctx.arcTo(x + w, y + h, x, y + h, r);
      ctx.arcTo(x, y + h, x, y, r);
      ctx.arcTo(x, y, x + w, y, r);
      ctx.closePath();
    }

    // Draws the month sheet onto one canvas per PDF page.
    function renderPdfCanvases(data) {
      var layout = pdfLayout(data.rows.length, data.jobTotals.length);
      var margin = layout.margin;
      var tableW = PDF_PAGE_W - margin * 2;
      var colW = [42, 52, 230, 72, 72, 78, 72, 112, 76]; // sums to tableW
      var colX = [];
      colW.reduce(function (x, w) { colX.push(x); return x + w; }, margin);
      var headers = [t('colDate'), t('colDay'), t('colJob'), t('colStart'), t('colEnd'),
        t('colBreak'), t('colHours'), t('col7day'), t('status')];
      var rightAlign = [false, false, false, true, true, true, true, true, false];

      // One page for a normal month: pdfLayout shrinks row height and
      // font dynamically so 31 days + double-shift rows + summary fit.
      var titleH = layout.titleH, headH = layout.headH, footH = layout.footH;
      var rowH = layout.rowH, perPage = layout.perPage;
      var fontSize = layout.fontSize;
      var pages = [];
      for (var start = 0; start < data.rows.length; start += perPage) {
        pages.push(data.rows.slice(start, start + perPage));
      }
      if (!pages.length) pages = [[]];

      return pages.map(function (pageRows, pageIdx) {
        var canvas = document.createElement('canvas');
        canvas.width = PDF_PAGE_W * PDF_SCALE;
        canvas.height = PDF_PAGE_H * PDF_SCALE;
        var ctx = canvas.getContext('2d');
        ctx.scale(PDF_SCALE, PDF_SCALE);
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, PDF_PAGE_W, PDF_PAGE_H);
        ctx.textBaseline = 'middle';

        // Title + credit
        ctx.fillStyle = '#17211d';
        ctx.font = pdfFont(16, '700');
        ctx.textAlign = 'left';
        ctx.fillText(fitText(ctx, t('appTitle') + ' — ' + data.monthLabel, tableW - 220),
          margin, margin + 11);
        ctx.font = pdfFont(10.5, '700');
        ctx.fillStyle = '#075c45';
        ctx.textAlign = 'right';
        ctx.fillText('Created by Mohammad Hafiz', margin + tableW, margin + 11);

        var y = margin + titleH;
        // Header row
        ctx.fillStyle = '#0b7a5c';
        ctx.fillRect(margin, y, tableW, headH);
        ctx.fillStyle = '#ffffff';
        ctx.font = pdfFont(9.5, '700');
        headers.forEach(function (h, i) {
          ctx.textAlign = rightAlign[i] ? 'right' : 'left';
          var tx = rightAlign[i] ? colX[i] + colW[i] - 7 : colX[i] + 7;
          ctx.fillText(fitText(ctx, h, colW[i] - 12), tx, y + headH / 2 + 0.5);
        });
        y += headH;

        // Body rows
        pageRows.forEach(function (r, ri) {
          var globalIdx = pageIdx * perPage + ri;
          if (globalIdx % 2 === 1) {
            ctx.fillStyle = '#f4f8f6';
            ctx.fillRect(margin, y, tableW, rowH);
          }
          var cy = y + rowH / 2 + 0.5;
          ctx.font = pdfFont(fontSize);
          if (r.first) {
            ctx.textAlign = 'left';
            ctx.fillStyle = r.weekend ? '#c0392b' : '#17211d';
            ctx.font = pdfFont(fontSize, r.weekend ? '700' : '');
            ctx.fillText(String(r.d), colX[0] + 7, cy);
            if (r.vac) {
              ctx.fillStyle = '#b7791f';
              ctx.beginPath();
              ctx.arc(colX[0] + 26, cy, 3.2, 0, Math.PI * 2);
              ctx.fill();
            }
            ctx.fillStyle = '#17211d';
            ctx.font = pdfFont(fontSize);
            ctx.fillText(fitText(ctx, t('days')[r.dow], colW[1] - 12), colX[1] + 7, cy);
          }
          if (r.shift) {
            ctx.fillStyle = r.job.color;
            ctx.beginPath();
            ctx.arc(colX[2] + 11, cy, 4, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#17211d';
            ctx.textAlign = 'left';
            ctx.fillText(fitText(ctx, r.job.name, colW[2] - 28), colX[2] + 21, cy);
            ctx.textAlign = 'right';
            ctx.fillText(r.shift.start, colX[3] + colW[3] - 7, cy);
            ctx.fillText(displayEnd(r.shift), colX[4] + colW[4] - 7, cy);
            ctx.fillText((r.shift.breakMin || 0) + ' ' + t('breakUnit'), colX[5] + colW[5] - 7, cy);
            ctx.font = pdfFont(fontSize, '700');
            ctx.fillText(formatHMShort(r.min), colX[6] + colW[6] - 7, cy);
            ctx.font = pdfFont(fontSize);
          }
          if (r.first) {
            ctx.textAlign = 'right';
            ctx.fillStyle = '#17211d';
            ctx.fillText(minutesToDecimal(r.rollMin).toFixed(2) + ' / ' + r.limit,
              colX[7] + colW[7] - 7, cy);
            // SAFE / OVER pill
            var label = r.over ? 'OVER' : 'SAFE';
            ctx.font = pdfFont(rowH >= 12 ? 8.5 : 7.5, '800');
            var pillW = ctx.measureText(label).width + 14;
            var pillH = Math.min(15, rowH - 1.5);
            ctx.fillStyle = r.over ? '#c0392b' : '#e6f4ef';
            roundRect(ctx, colX[8] + 7, cy - pillH / 2, pillW, pillH, pillH / 2);
            ctx.fill();
            ctx.fillStyle = r.over ? '#ffffff' : '#075c45';
            ctx.textAlign = 'center';
            ctx.fillText(label, colX[8] + 7 + pillW / 2, cy + 0.5);
          }
          // Row separator
          ctx.strokeStyle = '#d9e2dd';
          ctx.lineWidth = 0.6;
          ctx.beginPath();
          ctx.moveTo(margin, y + rowH);
          ctx.lineTo(margin + tableW, y + rowH);
          ctx.stroke();
          y += rowH;
        });

        // Footer row (month total) — on the last page only; on earlier
        // pages it would be misleading, so show page number instead.
        var isLast = pageIdx === pages.length - 1;
        ctx.fillStyle = '#e6f4ef';
        ctx.fillRect(margin, y, tableW, footH);
        ctx.fillStyle = '#17211d';
        ctx.font = pdfFont(9.5, '700');
        if (isLast) {
          ctx.textAlign = 'right';
          ctx.fillText(t('footMonthTotal'), colX[6] - 7, y + footH / 2 + 0.5);
          ctx.fillText(minutesToDecimal(data.monthMin).toFixed(2),
            colX[6] + colW[6] - 7, y + footH / 2 + 0.5);
          ctx.textAlign = 'left';
          ctx.fillText(formatHM(data.monthMin) + ' · ' +
            t('shiftsCount', { n: data.monthShiftCount }), colX[7] + 7, y + footH / 2 + 0.5);
        }
        if (pages.length > 1) {
          ctx.textAlign = 'right';
          ctx.font = pdfFont(9);
          ctx.fillStyle = '#5c6b64';
          ctx.fillText((pageIdx + 1) + ' / ' + pages.length,
            margin + tableW - 7, y + footH / 2 + 0.5);
        }
        // Table border + column separators
        var tableTop = margin + titleH;
        var tableBottom = y + footH;
        ctx.strokeStyle = '#b9c6bf';
        ctx.lineWidth = 0.8;
        ctx.strokeRect(margin, tableTop, tableW, tableBottom - tableTop);
        ctx.strokeStyle = '#d9e2dd';
        ctx.lineWidth = 0.6;
        colX.slice(1).forEach(function (x) {
          ctx.beginPath();
          ctx.moveTo(x, tableTop);
          ctx.lineTo(x, tableBottom);
          ctx.stroke();
        });
        y = tableBottom;

        // Summary (last page): per-job totals + SAFE/OVER note
        if (isLast) {
          y += 13;
          ctx.textAlign = 'left';
          ctx.fillStyle = '#17211d';
          ctx.font = pdfFont(11, '700');
          ctx.fillText(t('myJobs'), margin, y);
          ctx.fillText(t('status'), margin + 420, y);
          var summaryTitleY = y;
          y += 2;
          ctx.font = pdfFont(9.5);
          data.jobTotals.forEach(function (jt) {
            y += 13;
            ctx.fillStyle = jt.job.color;
            ctx.beginPath();
            ctx.arc(margin + 5, y, 4, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#17211d';
            ctx.fillText(fitText(ctx,
              jt.job.name + ': ' + formatDecimal(jt.min) + ' (' + formatHM(jt.min) + ')', 400),
              margin + 15, y);
          });
          ctx.font = pdfFont(9.5, '700');
          ctx.fillStyle = data.overDays ? '#c0392b' : '#075c45';
          ctx.fillText(fitText(ctx,
            data.overDays ? t('pdfOverDays', { n: data.overDays }) : t('pdfAllSafe'),
            tableW - 420), margin + 420, summaryTitleY + 15);
        }
        return canvas;
      });
    }

    function canvasJpegBytes(canvas) {
      var dataUrl = canvas.toDataURL('image/jpeg', 0.92);
      var b64 = dataUrl.split(',')[1];
      var bin = atob(b64);
      var bytes = new Uint8Array(bin.length);
      for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      return bytes;
    }

    function isIOSDevice() {
      return /iphone|ipad|ipod/i.test(navigator.userAgent) ||
        (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    }

    function saveMonthPdf() {
      var fileName = 'baito-hours-' + monthPrefix() + '.pdf';
      var pdfBytes;
      try {
        var data = monthPdfData();
        var pages = renderPdfCanvases(data).map(function (canvas) {
          return {
            jpeg: canvasJpegBytes(canvas),
            width: canvas.width, height: canvas.height,
            pageWidth: PDF_PAGE_W, pageHeight: PDF_PAGE_H
          };
        });
        pdfBytes = buildPdfFromJpegs(pages);
      } catch (e) {
        toast(t('pdfError'));
        return;
      }
      var blob = new Blob([pdfBytes], { type: 'application/pdf' });

      // iPhone/iPad (incl. installed PWA): share sheet -> Save to Files.
      // Done synchronously in the tap handler so iOS keeps the gesture.
      if (isIOSDevice() && navigator.share && typeof File !== 'undefined') {
        var file = new File([blob], fileName, { type: 'application/pdf' });
        if (!navigator.canShare || navigator.canShare({ files: [file] })) {
          toast(t('pdfHintIOS'));
          navigator.share({ files: [file], title: fileName }).catch(function (err) {
            if (err && err.name === 'AbortError') return; // user cancelled
            openPdfBlob(blob);
          });
          return;
        }
      }
      // Android / desktop: direct download.
      toast(t('pdfDownloading'));
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
    }
    function openPdfBlob(blob) {
      var url = URL.createObjectURL(blob);
      var win = window.open(url, '_blank');
      if (!win) window.location.href = url;
      setTimeout(function () { URL.revokeObjectURL(url); }, 60000);
    }
    window.addEventListener('beforeprint', buildPrintSheet);
    $('pdfBtn').addEventListener('click', saveMonthPdf);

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
      $('installBannerHint').textContent = isIOS
        ? t('installHintIOS')
        : (!deferredInstallPrompt ? t('installHintAndroid') : t('installHintReady'));
    }

    window.addEventListener('beforeinstallprompt', function (e) {
      e.preventDefault();
      deferredInstallPrompt = e;
      refreshInstallUI();
    });
    window.addEventListener('appinstalled', function () {
      /* Anonymous install count only; safe if counting is blocked/offline. */
      try {
        if (window.goatcounter && window.goatcounter.count) {
          window.goatcounter.count({ path: 'app-installed', title: 'App installed', event: true });
        }
      } catch (e) { /* counting must never break the app */ }
      deferredInstallPrompt = null;
      isStandalone = true;
      refreshInstallUI();
      toast(t('appInstalled'));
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

    /* ----- First-time welcome banner (dismissible, shown once) ----- */

    function dismissWelcome() {
      try { localStorage.setItem(WELCOME_KEY, 'seen'); } catch (e) { /* ignore */ }
      $('welcomeBanner').hidden = true;
    }
    $('welcomeClose').addEventListener('click', dismissWelcome);
    $('welcomeGuideBtn').addEventListener('click', function () {
      dismissWelcome();
      openModal('helpModal');
    });
    try {
      $('welcomeBanner').hidden = localStorage.getItem(WELCOME_KEY) === 'seen';
    } catch (e) { $('welcomeBanner').hidden = false; }

    /* ----- Boot ----- */

    save(); // persist defaults on first open
    applyZoom(false);
    applyLanguage();
    render();
    // Phones: start fitted so a full row is visible in one line,
    // unless the user already picked their own zoom.
    if (!hasSavedZoom && $('tableWrap').clientWidth < 760) fitZoom(false);
    refreshInstallUI();

    if ('serviceWorker' in navigator) {
      // When a new version takes over, reload once so the installed
      // home-screen app shows the update without being re-added.
      var swReloaded = false;
      navigator.serviceWorker.addEventListener('controllerchange', function () {
        if (swReloaded) return;
        swReloaded = true;
        window.location.reload();
      });
      window.addEventListener('load', function () {
        navigator.serviceWorker.register('sw.js').then(function (reg) {
          reg.update(); // check GitHub for a newer version on every open
        }).catch(function () { /* offline support optional */ });
      });
    }
  })();
}
