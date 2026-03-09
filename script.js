document.addEventListener('DOMContentLoaded', () => {
    // Current Date/Time
    function updateDateTime() {
        const now = new Date();
        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        // Using Arabic local for Hijri-like aesthetic or Urdu, but standard representation is fine
        const dateString = now.toLocaleDateString('ur-PK', options);
        // Fallback or simple format if ur-PK is not fully supported
        const simpleDate = now.getDate() + ' / ' + (now.getMonth() + 1) + ' / ' + now.getFullYear();
        document.getElementById('current-datetime').innerHTML = `<i class="far fa-calendar-alt"></i> ${simpleDate}`;
    }
    updateDateTime();
    setInterval(updateDateTime, 60000);

    // Sidebar View Switching
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            const target = item.getAttribute('data-target');
            switchView(target);

            // Update active state in nav
            navItems.forEach(nav => nav.classList.remove('active'));
            item.classList.add('active');
        });
    });

    // Mobile Menu
    const burger = document.getElementById('burger-menu');
    const sidebar = document.getElementById('sidebar');
    if (burger) {
        burger.addEventListener('click', () => {
            sidebar.classList.toggle('open');
        });
    }

    // Tabs in Education
    // Tabs in Education and other sections
    const tabs = document.querySelectorAll('.tab');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Find parent container
            const container = tab.closest('.tabs-container');
            const containerTabs = container.querySelectorAll('.tab');
            const containerContents = container.querySelectorAll('.tab-content');

            // Remove active from sibling tabs and contents
            containerTabs.forEach(t => t.classList.remove('active'));
            containerContents.forEach(c => c.classList.remove('active'));

            // Add active to clicked
            tab.classList.add('active');
            const targetId = tab.getAttribute('data-tab');
            if (targetId) {
                const targetContent = document.getElementById(targetId);
                if (targetContent) {
                    targetContent.classList.add('active');
                }
            }
        });
    });

    // Auto-login to bypass password for now
    setTimeout(() => {
        document.getElementById('login-username').value = 'admin';
        document.getElementById('login-password').value = '123';
        handleLogin();
    }, 100);

});

// Global switch view function
function switchView(viewId, titleOverwrite = null) {
    // Hide all views
    document.querySelectorAll('.view').forEach(view => {
        view.classList.remove('active');
    });

    // Show target view
    const targetView = document.getElementById(viewId);
    if (targetView) {
        targetView.classList.add('active');

        // Reset Admission View to show selection icons
        if (viewId === 'admission') {
            closeFullAdmissionForm();
        }

        // Update Title if needed
        const pageTitle = document.getElementById('page-title');

        if (titleOverwrite) {
            if (viewId === 'class-dashboard') {
                document.getElementById('current-class-title').innerText = titleOverwrite;
            } else if (viewId === 'student-profile') {
                document.getElementById('student-name-title').innerText = titleOverwrite;
                // Randomly show performance alert for demo
                if (titleOverwrite === 'انس بن مالک') {
                    document.getElementById('performance-alert').classList.remove('hide');
                } else {
                    document.getElementById('performance-alert').classList.add('hide');
                }
            } else if (viewId === 'employee-profile') {
                document.getElementById('emp-name-title').innerText = titleOverwrite;

                // Dynamic Rank logic based on employee name
                const rankBox = document.getElementById('emp-rank-box');
                const rankPercent = document.getElementById('emp-rank-percent');
                const rankText = document.getElementById('emp-rank-text');

                if (titleOverwrite === 'قاری محمد احمد') {
                    rankBox.style.borderColor = '#4CAF50';
                    rankBox.style.background = '#e8f5e9';
                    rankPercent.style.color = '#4CAF50';
                    rankPercent.innerText = '85%';
                    rankText.style.background = '#4CAF50';
                    rankText.innerText = 'معیاری / بہترین';
                } else if (titleOverwrite === 'مفتی عبدالرحمٰن') {
                    rankBox.style.borderColor = '#FF9800';
                    rankBox.style.background = '#fff3e0';
                    rankPercent.style.color = '#FF9800';
                    rankPercent.innerText = '65%';
                    rankText.style.background = '#FF9800';
                    rankText.innerText = 'مناسب';
                } else {
                    rankBox.style.borderColor = '#f44336';
                    rankBox.style.background = '#ffebee';
                    rankPercent.style.color = '#f44336';
                    rankPercent.innerText = '45%';
                    rankText.style.background = '#f44336';
                    rankText.innerText = 'کمزور';
                }
            }
        } else {
            // Mapping viewId to title
            const titles = {
                'dashboard': 'ہوم ڈیش بورڈ',
                'education': 'شعبہ تعلیمات',
                'finance': 'شعبہ مالیات',
                'employees': 'ملازمین ریکارڈ',
                'darul-ifta': 'دارالافتاء',
                'admission': 'نیا اندراج (طلبہ)',
                'class-dashboard': 'درجہ ڈیش بورڈ',
                'student-profile': 'طالب علم پروفائل',
                'employee-profile': 'ملازم کی پروفائل',
                'new-employee': 'نیا ملازم شامل کریں'
            };
            if (titles[viewId]) pageTitle.innerText = titles[viewId];
        }

        // Update sidebar active class if navigating programmatically
        document.querySelectorAll('.nav-item').forEach(nav => nav.classList.remove('active'));
        const matchingNav = document.querySelector(`.nav-item[data-target="${viewId}"]`);
        if (matchingNav) {
            matchingNav.classList.add('active');
        } else if (viewId === 'class-dashboard' || viewId === 'student-profile') {
            document.querySelector(`.nav-item[data-target="education"]`).classList.add('active');
        }
    }

    // Smooth scroll to top
    document.querySelector('.views-container').scrollTo(0, 0);
}

// Admission Form Handling
function openAdmissionForm(deptId, deptName) {
    // Hide selection, show form
    document.getElementById('admission-selection').classList.add('hide');
    document.getElementById('admission-form').classList.remove('hide');

    // Set title and default assigned dept
    document.getElementById('admission-form-title').innerText = deptName;
    document.getElementById('assigned-dept').value = deptName;

    // Show/hide specific fields based on dept
    if (deptId === 'adults') {
        document.getElementById('job-status-group').style.display = 'block';
        document.getElementById('job-status-input').setAttribute('required', 'true');
    } else {
        document.getElementById('job-status-group').style.display = 'none';
        document.getElementById('job-status-input').removeAttribute('required');
    }

    // Show Hifz specific education details
    if (deptId === 'hifz') {
        document.getElementById('hifz-education-section').style.display = 'block';
    } else {
        document.getElementById('hifz-education-section').style.display = 'none';
    }

    // Scroll to top
    document.querySelector('.views-container').scrollTo(0, 0);
}

function closeAdmissionForm() {
    // Hide form, show selection
    document.getElementById('admission-form').classList.add('hide');
    document.getElementById('admission-selection').classList.remove('hide');
    document.getElementById('new-admission-form').reset();
    document.querySelector('.views-container').scrollTo(0, 0);
}

function finishAdmission() {
    alert('طالب علم کا ڈیٹا کامیابی سے محفوظ کر لیا گیا ہے!');
    closeAdmissionForm();
    switchView('dashboard');
}

// Age Calculation logic
function calculateAgeGeneral(dobId, yearId, monthId, dayId) {
    const dobInput = document.getElementById(dobId);
    const yearInput = document.getElementById(yearId);
    const monthInput = document.getElementById(monthId);
    const dayInput = document.getElementById(dayId);

    if (!dobInput || !yearInput || !monthInput || !dayInput) return;

    if (!dobInput.value) {
        yearInput.value = '';
        monthInput.value = '';
        dayInput.value = '';
        return;
    }

    const mdate = new Date();
    const dob = new Date(dobInput.value);

    let year = mdate.getFullYear() - dob.getFullYear();
    let month = mdate.getMonth() - dob.getMonth();
    let day = mdate.getDate() - dob.getDate();

    if (month < 0 || (month === 0 && day < 0)) {
        year--;
        month += 12;
    }

    if (day < 0) {
        const lastMonthDate = new Date(mdate.getFullYear(), mdate.getMonth(), 0);
        day += lastMonthDate.getDate();
        month--;
    }

    yearInput.value = year >= 0 ? year : 0;
    monthInput.value = month >= 0 ? month : 0;
    dayInput.value = day >= 0 ? day : 0;
}

// Global wrapper for the student admission form
function calculateAge() {
    calculateAgeGeneral('dob-input', 'age-years-input', 'age-months-input', 'age-days-input');
}

let classCount = 3;
function addNewClass() {
    classCount++;
    const classGrid = document.querySelector('#hifz .classes-grid');
    const addCard = document.querySelector('.add-class-card');

    const newClassHtml = `
        <div class="class-card" onclick="switchView('class-dashboard', 'درجہ نمبر ${classCount} (حفظ)')">
            <div class="class-header">
                <h3>درجہ نمبر ${classCount}</h3>
                <span class="badge badge-success">فعال</span>
            </div>
            <div class="class-info">
                <p><strong>استاد:</strong> نیا استاد</p>
                <div class="progress-container">
                    <div class="progress-bar-wrap">
                        <span>مجموعی حاضری: 0%</span>
                        <div class="progress-bar">
                            <div class="progress-fill warning" style="width: 0%;"></div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="class-footer">
                <span><i class="fas fa-users"></i> کل طلباء: 0</span>
                <span><i class="fas fa-arrow-left"></i> تفصیلی ڈیش بورڈ</span>
            </div>
        </div>
    `;

    // Insert before the Add card
    addCard.insertAdjacentHTML('beforebegin', newClassHtml);
}

// Show specific month's attendance data
function showAttendanceMonth(monthVal) {
    // Hide all months
    document.querySelectorAll('.attendance-month-data').forEach(dataDiv => {
        dataDiv.classList.add('hide');
        dataDiv.classList.remove('active');
    });

    // Show selected month
    const targetDiv = document.getElementById('attendance-' + monthVal);
    if (targetDiv) {
        targetDiv.classList.remove('hide');
        targetDiv.classList.add('active');
    }
}

// Toggle Send Report Form
function toggleSendForm(type) {
    const form = document.getElementById('send-report-form');
    const title = document.getElementById('send-report-title');
    const sendBtn = document.getElementById('btn-send-report');
    const btnText = document.getElementById('send-btn-text');

    form.classList.remove('hide');
    form.scrollIntoView({ behavior: 'smooth', block: 'start' });

    if (type === 'sms') {
        title.innerHTML = '<i class="fas fa-comment-alt" style="color: #007bff; margin-left: 10px;"></i> SMS کے ذریعے پیغام ترتیب دیں';
        sendBtn.className = 'btn-primary';
        sendBtn.style.backgroundColor = ''; // Reset custom style
        sendBtn.style.borderColor = ''; // Reset custom style
        btnText.innerText = 'SMS بھیجیں';
        sendBtn.onclick = function () {
            alert('رپورٹ والدین کو (SMS کے ذریعے) کامیابی سے بھیج دی گئی ہے۔');
            form.classList.add('hide');
        };
    } else {
        title.innerHTML = '<i class="fab fa-whatsapp" style="color: #25d366; margin-left: 10px;"></i> واٹس ایپ کے ذریعے پیغام ترتیب دیں';
        sendBtn.className = 'btn-success';
        sendBtn.style.backgroundColor = '#25d366';
        sendBtn.style.borderColor = '#25d366';
        btnText.innerText = 'واٹس ایپ کریں';
        sendBtn.onclick = function () {
            alert('رپورٹ والدین کو (واٹس ایپ کے ذریعے) کامیابی سے بھیج دی گئی ہے۔');
            form.classList.add('hide');
        };
    }

    // Auto-generate message for the first time
    generateDynamicMessage();
}

// Dummy student data for dynamic messages
const studentPerformanceData = {
    "101": {
        name: "عبداللہ بن عمر",
        siparah: "پارہ نمبر 29",
        attendance: "حاضر (بروقت)",
        performance: "بہترین - سبق اچھے طریقے سے یاد کر لیا ہے"
    },
    "102": {
        name: "محمد بلال",
        siparah: "پارہ نمبر 15",
        attendance: "حاضر (15 منٹ تاخیر)",
        performance: "درمیانی - کچھ غلطیاں تھیں، دہرائی دی گئی ہے"
    },
    "103": {
        name: "انس بن مالک",
        siparah: "نورانی قاعدہ",
        attendance: "غیر حاضر",
        performance: "ناغہ - آج کوئی سبق نہیں سنایا گیا"
    }
};

// Function to generate dynamic message based on selection
function generateDynamicMessage() {
    const select = document.getElementById('student-select');
    const template = document.getElementById('message-template');

    if (!select || !template) return;

    const studentId = select.value;

    if (studentId === 'all') {
        template.value = "محترم والدین،\nالسلام علیکم!\nسسٹم خودکار طریقے سے تمام طلباء کا انفرادی ڈیٹا (ان کا موجودہ سبق اور آج کی حاضری) لے کر ہر طالب علم کے والدین کو الگ الگ پیغام بھیجے گا۔ آپ چاہیں تو اس پیغام میں عمومی ہدایات (مثلاً کل چھٹی ہے) شامل کر سکتے ہیں۔";
    } else {
        const data = studentPerformanceData[studentId];
        if (data) {
            template.value = `محترم والدین،\nالسلام علیکم!\nآپ کے بیٹے ${data.name} کی آج کی یومیہ رپورٹ درج ذیل ہے:\n\nموجودہ سبق: ${data.siparah}\nآج کی حاضری: ${data.attendance}\nکیفیت: ${data.performance}\n\nوالسلام،\nشعبہ تعلیمات`;
        }
    }
}

// Expense Categories
const expenseCategories = {
    "تنخواہیں / مشاہرات": ["اساتذہ کی تنخواہ", "دفتر اسٹاف کی تنخواہ", "باورچی کی تنخواہ", "چوکیدار کی تنخواہ", "صفائی والے کی تنخواہ", "دیگر ملازمین کی تنخواہ"],
    "فوڈ اخراجات (کھانے پینے کا سامان)": ["گندم / آٹا", "چاول", "دالیں", "گھی / تیل", "چینی", "چائے", "دودھ", "سبزیاں", "گوشت", "مصالحہ جات", "کریانہ کا سامان", "پھل", "دیگر فوڈ آئٹمز"],
    "یوٹیلٹی بلز": ["بجلی کا بل", "گیس کا بل", "پانی کا بل", "انٹرنیٹ / فون بل"],
    "صفائی اور سینٹری سامان": ["صابن", "واشنگ پاؤڈر", "فینائل", "جھاڑو", "باتھ روم کا سامان", "دیگر صفائی کا سامان"],
    "الیکٹرک سامان": ["بلب", "ٹیوب لائٹ", "پنکھے", "سوئچ / وائرنگ", "دیگر الیکٹرک مرمت"],
    "بلڈنگ مینٹیننس / مرمت": ["بلڈنگ ریپیئر", "رنگ و روغن", "پلمبنگ", "دروازے / کھڑکیاں", "دیگر تعمیراتی کام"],
    "مسجد مینٹیننس": ["مسجد صفائی", "مسجد مرمت", "قالین", "لائٹنگ", "دیگر اخراجات"],
    "سفر کے اخراجات": ["ادارہ جاتی سفر", "مہمانوں کا سفر", "ایندھن", "گاڑی مرمت"],
    "اسٹیشنری": ["کاپیاں", "رجسٹر", "قلم", "فائلیں", "کاغذ", "دیگر اسٹیشنری"],
    "پرنٹنگ اور پبلشنگ": ["کتابیں چھپوانا", "اشتہارات", "پوسٹر", "رسید بک", "دیگر پرنٹنگ"],
    "متفرق اخراجات": ["مہمان نوازی", "تقریبات", "ہنگامی اخراجات", "دیگر متفرق اخراجات"]
};

function updateSubCategories() {
    const mainCat = document.getElementById('expense-main-category');
    const subCatSelect = document.getElementById('expense-sub-category');

    if (!mainCat || !subCatSelect) return;

    const selectedMain = mainCat.value;
    subCatSelect.innerHTML = '';

    if (expenseCategories[selectedMain]) {
        expenseCategories[selectedMain].forEach(sub => {
            const opt = document.createElement('option');
            opt.value = sub;
            opt.innerText = sub;
            subCatSelect.appendChild(opt);
        });
    }
}

// Inter-tab switching (e.g., from a button to another tab within the same section)
function switchTab(btnElement, targetTabId) {
    const container = btnElement.closest('.tabs-container');
    if (!container) return;

    // Find the tab header that corresponds to this targetTabId
    const tabElement = container.querySelector(`.tab[data-tab="${targetTabId}"]`);
    if (tabElement) {
        tabElement.click(); // Trigger the existing click handler
    }
}

// Global variable to store current user role
let currentUserRole = 'admin';

// Login Handling System
function handleLogin() {
    const role = document.getElementById('login-role').value;
    const username = document.getElementById('login-username').value;
    // Password validation would happen here normally on the server

    currentUserRole = role;

    // Hide login screen, show main app
    document.getElementById('login-screen').classList.add('hidden');
    document.getElementById('main-app').style.display = 'flex';

    // Configure UI based on role
    const appContainer = document.querySelector('.app-container');
    const profileName = document.querySelector('.user-profile .name');
    const profileRole = document.querySelector('.user-profile .role');

    if (role === 'teacher') {
        appContainer.classList.add('teacher-mode');
        profileName.textContent = username; // e.g. "قاری صاحب"
        profileRole.textContent = 'استاد';

        // Hide Admin-Only buttons
        document.querySelectorAll('.admin-only').forEach(el => el.style.display = 'none');

        // Add Read-Only overlays to elements we want to protect
        document.querySelectorAll('.teacher-readonly').forEach(el => {
            el.classList.add('readonly-overlay');
            // Disable inputs inside
            el.querySelectorAll('input, select, textarea, button').forEach(input => {
                input.disabled = true;
            });
        });

        // Force navigate to Education tab
        switchView('education');
        alert('استاد پینل میں خوش آمدید!\n\nبرائے مہربانی صرف آج کا ڈیٹا (حاضری/اسباق) داخل کریں۔ پرانے ریکارڈ میں تبدیلی کی اجازت نہیں ہے۔');

    } else {
        appContainer.classList.remove('teacher-mode');
        profileName.textContent = 'منتظم اعلیٰ';
        profileRole.textContent = 'ایڈمن';
        switchView('dashboard');
    }
}

// Global Print Software PDF
function printEntireSoftware() {
    // 1. Add print-all class to body
    document.body.classList.add('print-all');

    // 2. Add landscape orientation specifically for this print
    const style = document.createElement('style');
    style.id = 'print-landscape-style';
    style.innerHTML = '@media print { @page { size: A4 landscape !important; margin: 10mm; } }';
    document.head.appendChild(style);

    // 3. Briefly delay then open print dialog
    setTimeout(() => {
        window.print();

        // 4. Remove class after print dialog is closed/cancelled
        document.body.classList.remove('print-all');
        const landscapeStyle = document.getElementById('print-landscape-style');
        if (landscapeStyle) {
            landscapeStyle.remove();
        }
    }, 500);
}

// New Admission JS functions
function openFullAdmissionForm(deptId, deptName) {
    const sArea = document.getElementById('dept-selection-area');
    const fArea = document.getElementById('admission-form-container');
    const fullForm = document.getElementById('full-admission-form');

    if (!sArea || !fArea) return;

    sArea.classList.add('hide');
    fArea.classList.remove('hide');
    if (fullForm) fullForm.classList.remove('hide');

    document.getElementById('form-dept-name').innerText = deptName;

    // Toggle Dars-specific fields
    const darsClassGroup = document.getElementById('dars-class-group');
    const qaidaNamazSection = document.getElementById('qaida-namaz-section');

    if (deptName === 'درس نظامی') {
        if (darsClassGroup) darsClassGroup.style.display = 'block';
        if (qaidaNamazSection) qaidaNamazSection.style.display = 'none';
    } else {
        if (darsClassGroup) darsClassGroup.style.display = 'none';
        if (qaidaNamazSection) qaidaNamazSection.style.display = 'block';
    }

    document.querySelector('.views-container').scrollTo(0, 0);
    const dateInput = document.getElementById('admission-date');
    if (dateInput) dateInput.valueAsDate = new Date();
}

function handleDarsClassChange() {
    const darsSelect = document.getElementById('admission-class-dars');
    const prevDetailsArea = document.getElementById('previous-dars-details');
    const prevClassName = document.getElementById('prev-class-name');

    if (!darsSelect || !prevDetailsArea) return;

    const selectedVal = darsSelect.value;
    const selectedText = darsSelect.options[darsSelect.selectedIndex].text;

    // Adjusted logic: Anything except Mutawassita 1 suggests a transfer/mid-level entry
    const isMidLevel = (selectedVal !== "" && selectedVal !== "Mutawassita1");

    if (isMidLevel) {
        prevDetailsArea.style.display = 'block';

        const prevMapping = {
            'Mutawassita3': 'متوسطہ اول',
            'AwwalJadeed': 'متوسطہ سوم',
            'AwwalQadeem': 'اولیٰ جدید + نہم',
            'SanwiyaAama': 'اولیٰ قدیم + دہم',
            'Khasa1': 'ثانویہ عامہ',
            'Khasa2': 'خاصہ اول',
            'Aaliya1': 'خاصہ ثانی',
            'Aaliya2': 'عالیہ اول',
            'Aalmi1': 'عالیہ ثانی',
            'Aalmi2': 'عالمیہ اول',
            'Dirasat1': 'سابقہ تعلیمی درجہ',
            'Dirasat2': 'دراسات اول'
        };

        if (prevClassName) {
            prevClassName.value = prevMapping[selectedVal] || "";
        }
    } else {
        prevDetailsArea.style.display = 'none';
    }
}

function closeFullAdmissionForm() {
    const formContainer = document.getElementById('admission-form-container');
    const fullForm = document.getElementById('full-admission-form');
    const selectionArea = document.getElementById('dept-selection-area');

    if (formContainer) formContainer.classList.add('hide');
    if (fullForm) {
        fullForm.classList.add('hide');
        fullForm.reset();
    }
    if (selectionArea) selectionArea.classList.remove('hide');

    // Clear dynamic areas
    const prevArea = document.getElementById('previous-dars-details');
    if (prevArea) prevArea.style.display = 'none';

    // reset image
    const p1 = document.getElementById('student-photo-preview');
    if (p1) p1.style.display = 'none';
    const p2 = document.getElementById('student-photo-icon');
    if (p2) p2.style.display = 'block';
    const p3 = document.getElementById('student-photo-text');
    if (p3) p3.style.display = 'block';

    if (document.querySelector('.views-container')) {
        document.querySelector('.views-container').scrollTo(0, 0);
    }
}

function calculateDobAge() {
    calculateAgeGeneral('dob-input', 'age-years-input', 'age-months-input', 'age-days-input');
}

function copyToWhatsappAd(checkboxElem) {
    const mobile = document.getElementById('mobile-number-ad');
    const whatsapp = document.getElementById('whatsapp-number-ad');
    const btn = document.getElementById('whatsapp-same-btn') || checkboxElem;
    if (btn && btn.checked && mobile && mobile.value) {
        whatsapp.value = mobile.value;
    }
}

function toggleFeeAmount() {
    const status = document.getElementById('fee-status');
    const group = document.getElementById('fee-amount-group');
    if (status && status.value === 'no') {
        if (group) {
            group.style.display = 'none';
            const input = group.querySelector('input');
            if (input) input.value = '';
        }
    } else if (group) {
        group.style.display = 'block';
    }
}

function previewAdmissionPhoto(event) {
    const input = event.target;
    if (input.files && input.files[0]) {
        const reader = new FileReader();
        reader.onload = function (e) {
            const p1 = document.getElementById('student-photo-preview');
            const p2 = document.getElementById('student-photo-icon');
            const p3 = document.getElementById('student-photo-text');
            if (p1) {
                p1.src = e.target.result;
                p1.style.display = 'block';
            }
            if (p2) p2.style.display = 'none';
            if (p3) p3.style.display = 'none';
        }
        reader.readAsDataURL(input.files[0]);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const dailyDate = document.getElementById('daily-report-date');
    if (dailyDate) {
        const now = new Date();
        const options = { year: 'numeric', month: 'long', day: 'numeric' };
        // To avoid format collapse when 'ur-PK' not fully supported, we rely on locale
        dailyDate.innerText = now.toLocaleDateString('ur-PK', options);
    }
});

// Function to toggle details in reading progress table
function toggleDetails(id) {
    const el = document.getElementById(id);
    if (!el) return;
    if (el.style.display === 'none' || el.style.display === '') {
        el.style.display = 'table-row';
        // change icon chevron
        const prevRow = el.previousElementSibling;
        if (prevRow) {
            const icon = prevRow.querySelector('.fa-chevron-down');
            if (icon) {
                icon.classList.remove('fa-chevron-down');
                icon.classList.add('fa-chevron-up');
            }
        }
    } else {
        el.style.display = 'none';
        const prevRow = el.previousElementSibling;
        if (prevRow) {
            const icon = prevRow.querySelector('.fa-chevron-up');
            if (icon) {
                icon.classList.remove('fa-chevron-up');
                icon.classList.add('fa-chevron-down');
            }
        }
    }
}

// Function to add a new lesson row dynamically
function addNewLessonRow() {
    const tbody = document.getElementById('lessons-table-body');
    if (!tbody) return;

    const rowCount = tbody.rows.length;

    // Create current date string for demo
    const now = new Date();
    now.setDate(now.getDate() + rowCount);
    const options = { day: '2-digit', month: 'long', year: 'numeric' };
    const dateStr = now.toLocaleDateString('ur-PK', options);

    const newRow = document.createElement('tr');
    newRow.style.animation = "fadeIn 0.5s ease";

    newRow.innerHTML = `
        <td class="number">${dateStr}</td>
        <td><strong>پارہ 28</strong></td>
        <td>9</td>
        <td>22</td>
        <td>137</td>
        <td><input type="text" value="12 لائنیں" style="width: 80px; text-align: center; border: 1px solid var(--border); border-radius: 4px; padding: 4px; font-family: inherit;"></td>
        <td><input type="number" value="0" style="width: 60px; text-align: center; border: 1px solid var(--border); border-radius: 4px; padding: 4px; font-family: inherit;"></td>
        <td class="text-danger">137</td>
        <td>
            <select style="border: 1px solid var(--border); border-radius: 4px; padding: 4px; font-family: inherit;">
                <option value="ممتاز">ممتاز</option>
                <option value="بہترین">بہترین</option>
                <option value="معیاری">معیاری</option>
                <option value="کمزور">کمزور</option>
            </select>
        </td>
    `;

    tbody.appendChild(newRow);

    // Visual feedback
    const toast = document.createElement('div');
    toast.innerHTML = '<i class="fas fa-check-circle"></i> نیا سبق فیلڈ شامل کر دی گئی';
    toast.style.cssText = "position: fixed; bottom: 20px; right: 20px; background: var(--success); color: white; padding: 12px 25px; border-radius: 30px; box-shadow: 0 5px 15px rgba(0,0,0,0.2); z-index: 10000; animation: slideUp 0.3s ease-out;";
    document.body.appendChild(toast);

    setTimeout(() => {
        toast.style.animation = "fadeOut 0.3s ease-in";
        setTimeout(() => toast.remove(), 300);
    }, 2000);
}

// Quran Data for Auto-fill Demo
const quranData = {
    "28": {
        name: "قد سمع",
        surahs: [
            { name: "المجادلة", verses: 22, rukus: 3 },
            { name: "الحشر", verses: 24, rukus: 3 },
            { name: "الممتحنة", verses: 13, rukus: 2 },
            { name: "الصف", verses: 14, rukus: 2 },
            { name: "الجمعة", verses: 11, rukus: 2 },
            { name: "المنافقون", verses: 11, rukus: 2 },
            { name: "التغابن", verses: 18, rukus: 2 },
            { name: "الطلاق", verses: 12, rukus: 2 },
            { name: "التحریم", verses: 12, rukus: 2 }
        ]
    },
    "29": {
        name: "تبارک الذی",
        surahs: [
            { name: "الملک", verses: 30, rukus: 2 },
            { name: "القلم", verses: 52, rukus: 2 },
            { name: "الحاقة", verses: 52, rukus: 2 },
            { name: "المعارج", verses: 44, rukus: 2 },
            { name: "نوح", verses: 28, rukus: 2 },
            { name: "الجن", verses: 28, rukus: 2 },
            { name: "المزمل", verses: 20, rukus: 2 },
            { name: "المدثر", verses: 56, rukus: 2 },
            { name: "القیاامة", verses: 40, rukus: 2 },
            { name: "الانسان", verses: 31, rukus: 2 },
            { name: "المرسلات", verses: 50, rukus: 2 }
        ]
    },
    "30": {
        name: "عمّ",
        surahs: [
            { name: "النبأ", verses: 40, rukus: 2 },
            { name: "النازعات", verses: 46, rukus: 2 },
            { name: "عبس", verses: 42, rukus: 1 },
            { name: "التکویر", verses: 29, rukus: 1 },
            { name: "الانفطار", verses: 19, rukus: 1 },
            { name: "المطففین", verses: 36, rukus: 1 },
            { name: "الانشقاق", verses: 25, rukus: 1 },
            { name: "البروج", verses: 22, rukus: 1 },
            { name: "الطارق", verses: 17, rukus: 1 },
            { name: "الاعلی", verses: 19, rukus: 1 },
            { name: "الغاشیة", verses: 26, rukus: 1 }
        ]
    }
};

// Initialize Daily Report Surahs
function updateDailySurahs() {
    const paraId = document.getElementById('daily-para-select').value;
    const surahSelect = document.getElementById('daily-surah-select');
    if (!paraId || !surahSelect) return;

    surahSelect.innerHTML = '';
    const data = quranData[paraId];
    if (data) {
        data.surahs.forEach((surah, index) => {
            const opt = document.createElement('option');
            opt.value = index;
            opt.innerText = "سورۃ " + surah.name;
            surahSelect.appendChild(opt);
        });
    }
    updateDailyStats(); // Initial stats update
}

// Update Stats display area
function updateDailyStats() {
    const paraId = document.getElementById('daily-para-select').value;
    const surahIndex = document.getElementById('daily-surah-select').value;
    const totalV = document.getElementById('stat-total-verses');
    const totalR = document.getElementById('stat-total-rukus');
    const remainV = document.getElementById('stat-remaining-verses');
    const verseHeardInput = document.getElementById('daily-verses-heard');

    if (quranData[paraId] && quranData[paraId].surahs[surahIndex]) {
        const surah = quranData[paraId].surahs[surahIndex];
        if (totalV) totalV.innerText = surah.verses;
        if (totalR) totalR.innerText = surah.rukus;

        // Reset heard input on surah change
        if (verseHeardInput) verseHeardInput.value = 0;
        if (remainV) remainV.innerText = surah.verses;

        const label = document.getElementById('completion-label');
        if (label) label.style.display = 'none';
    }
}

// Function to calculate remaining verses and auto-generate status/remarks
function calculateRemaining() {
    const totalVerses = parseInt(document.getElementById('stat-total-verses').innerText) || 0;
    const heardVerses = parseInt(document.getElementById('daily-verses-heard').value) || 0;
    const remainV = document.getElementById('stat-remaining-verses');
    const label = document.getElementById('completion-label');
    const statusSelect = document.getElementById('daily-performance-status');
    const remarksInput = document.getElementById('daily-remarks');

    let remaining = totalVerses - heardVerses;
    if (remaining < 0) remaining = 0;

    if (remainV) remainV.innerText = remaining;
    if (label) label.style.display = (remaining === 0 && totalVerses > 0) ? 'inline' : 'none';

    // Auto-generate Status and Remarks (Syncing with Select Dropdowns)
    if (heardVerses === 0) {
        statusSelect.value = "pending";
        remarksInput.value = "pending";
    } else if (remaining === 0) {
        statusSelect.value = "excellent";
        remarksInput.value = "excellent";
    } else if (heardVerses >= totalVerses / 2) {
        statusSelect.value = "better";
        remarksInput.value = "good";
    } else {
        statusSelect.value = "medium";
        remarksInput.value = "average";
    }
}

// Initial call when page loads
document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('daily-para-select')) {
        updateDailySurahs();
    }
});

// Function to save daily report and auto-fill detailed lessons (Updated for accuracy)
function saveDailyReport() {
    const paraId = document.getElementById('daily-para-select').value;
    const surahIndex = document.getElementById('daily-surah-select').value;
    const lessonTargetLines = document.getElementById('daily-lesson-target-lines').value;
    const heardVerses = document.getElementById('daily-verses-heard').value;

    const performanceSelect = document.getElementById('daily-performance-status');
    const performanceText = performanceSelect.options[performanceSelect.selectedIndex].text;

    const remarksSelect = document.getElementById('daily-remarks');
    const remarksText = remarksSelect.options[remarksSelect.selectedIndex].text;

    const totalVersesInSurah = parseInt(document.getElementById('stat-total-verses').innerText) || 0;
    const remainingInSurah = parseInt(document.getElementById('stat-remaining-verses').innerText) || 0;

    if (!quranData[paraId] || !quranData[paraId].surahs[surahIndex]) return;

    const surah = quranData[paraId].surahs[surahIndex];
    const paraName = quranData[paraId].name;

    // Auto-add to Detailed Lessons table
    const tbody = document.getElementById('lessons-table-body');
    if (tbody) {
        const now = new Date();
        const options = { day: '2-digit', month: 'long', year: 'numeric' };
        const dateStr = now.toLocaleDateString('ur-PK', options);

        const newRow = document.createElement('tr');
        newRow.style.animation = "fadeIn 0.5s ease";
        newRow.style.backgroundColor = "#fffef0"; // Highlight new entry

        newRow.innerHTML = `
            <td class="number">${dateStr}</td>
            <td><strong>پارہ ${paraId} (${paraName})</strong><br><small>سورۃ ${surah.name}</small></td>
            <td>1</td>
            <td>${surah.rukus}</td>
            <td>${totalVersesInSurah}</td>
            <td>${lessonTargetLines}</td>
            <td>${heardVerses}</td>
            <td class="${remainingInSurah === 0 ? 'text-success' : 'text-danger'}">${remainingInSurah === 0 ? 'مکمل' : remainingInSurah}</td>
            <td>
                <span class="badge ${performanceSelect.value === 'excellent' ? 'badge-primary' : performanceSelect.value === 'better' ? 'badge-success' : 'badge-warning'}">
                    ${performanceText.split(' ')[0]}
                </span>
                <br><small style="font-size:10px; color:var(--text-muted)">${remarksText}</small>
            </td>
        `;
        tbody.prepend(newRow); // Add to top
    }

    // Visual feedback
    const toast = document.createElement('div');
    toast.innerHTML = `<i class="fas fa-check-double"></i> پارہ ${paraId}، سورۃ ${surah.name} کا ریکارڈ محفوظ ہو گیا!`;
    toast.style.cssText = "position: fixed; bottom: 20px; right: 20px; background: #28a745; color: white; padding: 12px 25px; border-radius: 30px; box-shadow: 0 5px 15px rgba(0,0,0,0.2); z-index: 10000; animation: slideUp 0.3s ease-out;";
    document.body.appendChild(toast);

    setTimeout(() => {
        toast.style.animation = "fadeOut 0.3s ease-in";
        setTimeout(() => toast.remove(), 300);
    }, 3000);

    alert(`یومیہ رپورٹ محفوظ کر لی گئی ہے!\n\nسورت: ${surah.name}\nکل آیات: ${totalVersesInSurah}\nسنائی گئی آیات: ${heardVerses}\nباقی آیات: ${remainingInSurah === 0 ? 'مکمل' : remainingInSurah}`);

    // Update Overall Summary Boxes
    updateParaSummaryStats();

    // Lock the form for teacher
    lockDailyReport();
}

// Function to calculate and update overall para summary cards
function updateParaSummaryStats() {
    const tbody = document.getElementById('lessons-table-body');
    if (!tbody) return;

    let totalParaVerses = 137; // Total for Para 28
    let totalSurahsPara = 9;   // Total for Para 28
    let totalHeard = 0;
    let daysRecorded = tbody.rows.length;
    let surahsHeardSet = new Set();

    // Sum heard verses and unique surahs from table rows
    for (let i = 0; i < tbody.rows.length; i++) {
        // Verse calculation
        const heardVal = parseInt(tbody.rows[i].cells[6].innerText) || 0;
        totalHeard += heardVal;

        // Surah calculation (Extract Surah name from small tag in second cell)
        const surahSmall = tbody.rows[i].cells[1].querySelector('small');
        if (surahSmall) {
            const surahName = surahSmall.innerText.replace('سورۃ ', '').trim();
            surahsHeardSet.add(surahName);
        }
    }

    if (totalHeard > totalParaVerses) totalHeard = totalParaVerses;

    const remaining = totalParaVerses - totalHeard;
    const percentage = Math.round((totalHeard / totalParaVerses) * 100);

    const surahsHeard = surahsHeardSet.size;
    const surahsRemain = totalSurahsPara - surahsHeard;

    // Update Overall Summary Boxes
    const percentEl = document.getElementById('summary-para-percent');
    const heardEl = document.getElementById('summary-para-heard');
    const remainEl = document.getElementById('summary-para-remain');
    const statusTextEl = document.getElementById('summary-para-status-text');

    // Surah summary elements
    const surahHeardEl = document.getElementById('summary-surah-heard');
    const surahRemainEl = document.getElementById('summary-surah-remain');

    if (percentEl) percentEl.innerText = `${percentage}% مکمل`;
    if (heardEl) heardEl.innerText = totalHeard;
    if (remainEl) remainEl.innerText = remaining;

    if (surahHeardEl) surahHeardEl.innerText = surahsHeard;
    if (surahRemainEl) surahRemainEl.innerText = surahsRemain > 0 ? surahsRemain : 0;

    if (statusTextEl) {
        if (percentage === 0) {
            statusTextEl.innerHTML = '<i class="fas fa-spinner fa-spin"></i> ابھی شروع ہونا باقی ہے';
        } else if (percentage < 100) {
            statusTextEl.innerHTML = '<i class="fas fa-tasks"></i> تعلیم جاری ہے (محنت جاری رکھیں)...';
        } else {
            statusTextEl.innerHTML = '<i class="fas fa-check-circle"></i> ماشاءاللہ! پارہ مکمل ہو گیا ہے';
        }
    }

    // Update Monthly Performance Alert Box (Auto-generated)
    const alertBox = document.getElementById('monthly-perf-alert');
    if (alertBox && daysRecorded > 0) {
        const average = (totalHeard / daysRecorded).toFixed(1);
        let feedback = "";

        if (average >= 12) {
            feedback = "طالب علم کی کارکردگی بہترین ہے اور ہدف کے مطابق چل رہا ہے۔";
        } else if (average >= 8) {
            feedback = "کارکردگی اطمینان بخش ہے، لیکن مزید بہتری کی گنجائش ہے۔";
        } else {
            feedback = "طالب علم مقررہ ہدف سے پیچھے ہے، خصوصی توجہ کی ضرورت ہے۔";
        }

        alertBox.innerHTML = `
            <strong>ماہانہ اوسطاً کارکردگی (پارہ 28):</strong> 
            طالب علم نے اوسطاً <span class="text-primary">${average} آیات</span> یومیہ سنائی ہیں۔ 
            ${feedback}
        `;
    }
}


// Function to lock Daily Report form
function lockDailyReport() {
    const container = document.getElementById('daily-report-form-container');
    const saveBtn = document.getElementById('save-daily-btn');
    const lockedBtn = document.getElementById('locked-daily-btn');
    const lockHeader = document.getElementById('lock-status-header');

    if (container) {
        const inputs = container.querySelectorAll('input, select');
        inputs.forEach(el => el.disabled = true);
        container.style.opacity = "0.7";
        container.style.pointerEvents = "none";
    }

    if (saveBtn) saveBtn.style.display = "none";
    if (lockedBtn) lockedBtn.style.display = "inline-block";

    if (lockHeader) {
        lockHeader.style.display = "block";
        lockHeader.style.background = "#fff3cd";
        lockHeader.style.color = "#856404";
        lockHeader.innerHTML = `
            <i class="fas fa-lock"></i> یہ رپورٹ لاک ہے اور اب اس میں تبدیلی نہیں کی جا سکتی۔ 
            <button class="btn-sm btn-link" onclick="adminUnlockDailyReport()" 
                style="color:var(--primary); text-decoration: underline; font-size: 14px; cursor:pointer; background:none; border:none; padding:0; margin-right:10px; font-weight:bold;">
                (ایڈمن ان لاک کریں)
            </button>`;
    }
}

// Admin function to unlock Daily Report
function adminUnlockDailyReport() {
    const password = prompt("ایڈمن پاس ورڈ درج کریں (Unlock کرنے کے لیے):");

    if (password === "123") {
        const container = document.getElementById('daily-report-form-container');
        const saveBtn = document.getElementById('save-daily-btn');
        const lockedBtn = document.getElementById('locked-daily-btn');
        const lockHeader = document.getElementById('lock-status-header');

        if (container) {
            const inputs = container.querySelectorAll('input, select');
            inputs.forEach(el => el.disabled = false);
            container.style.opacity = "1";
            container.style.pointerEvents = "auto";
        }

        if (saveBtn) saveBtn.style.display = "inline-block";
        if (lockedBtn) lockedBtn.style.display = "none";

        if (lockHeader) {
            lockHeader.style.background = "#d4edda";
            lockHeader.style.color = "#155724";
            lockHeader.innerHTML = `
                <i class="fas fa-lock-open"></i> ریکارڈ اب ان لاک ہے (ایڈمن موڈ چالو ہے) 
                <button class="btn-sm btn-link" onclick="lockDailyReport()" 
                    style="color:#155724; text-decoration: underline; font-size: 12px; cursor:pointer; background:none; border:none;">
                    (دوبارہ لاک کریں)
                </button>`;
        }

        alert("ریکارڈ کامیابی سے ان لاک کر دیا گیا ہے۔");
    } else if (password !== null) {
        alert("غلط پاس ورڈ!");
    }
}

// Function to handle Student Photo Upload and Preview
function handleStudentPhotoUpload(input) {
    if (input.files && input.files[0]) {
        const reader = new FileReader();

        reader.onload = function (e) {
            const imageIds = [
                'profile-display-img',
                'daily-profile-img',
                'monthly-profile-img',
                'annual-profile-img',
                'progress-profile-img',
                'lessons-profile-img',
                'attendance-profile-img'
            ];

            imageIds.forEach(id => {
                const img = document.getElementById(id);
                if (img) img.src = e.target.result;
            });

            // Feedback to user
            const toast = document.createElement('div');
            toast.innerHTML = `<i class="fas fa-camera"></i> تصویر کامیابی سے منسلک ہو گئی ہے!`;
            toast.style.cssText = "position: fixed; bottom: 80px; left: 50%; transform: translateX(-50%); background: #047857; color: white; padding: 12px 25px; border-radius: 30px; box-shadow: 0 5px 15px rgba(0,0,0,0.2); z-index: 10000; animation: slideUp 0.3s ease-out;";
            document.body.appendChild(toast);
            setTimeout(() => toast.remove(), 3000);
        };

        reader.readAsDataURL(input.files[0]);
    }
}
function toggleHifzParas() {
    const status = document.getElementById('hifz-status-select');
    const input = document.getElementById('hifz-paras-count');
    if (status && input) {
        if (status.value === 'yes' || status.value === 'partial') {
            input.style.display = 'block';
        } else {
            input.style.display = 'none';
            input.value = '';
        }
    }
}
