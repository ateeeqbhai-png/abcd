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
    const fArea = document.getElementById('full-admission-form');
    if (!sArea || !fArea) return;
    sArea.classList.add('hide');
    fArea.classList.remove('hide');
    document.getElementById('form-dept-name').innerText = deptName;
    document.querySelector('.views-container').scrollTo(0, 0);
    const dateInput = document.getElementById('admission-date');
    if (dateInput) dateInput.valueAsDate = new Date();
}

function closeFullAdmissionForm() {
    document.getElementById('full-admission-form').classList.add('hide');
    document.getElementById('dept-selection-area').classList.remove('hide');
    document.getElementById('full-admission-form').reset();

    // reset image
    const p1 = document.getElementById('student-photo-preview');
    if (p1) p1.style.display = 'none';
    const p2 = document.getElementById('student-photo-icon');
    if (p2) p2.style.display = 'block';
    const p3 = document.getElementById('student-photo-text');
    if (p3) p3.style.display = 'block';

    document.querySelector('.views-container').scrollTo(0, 0);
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
