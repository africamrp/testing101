// scripts.js - CLEAN VERSION - FIXED
document.addEventListener("DOMContentLoaded", function() {
    console.log("DOM Loaded - Starting initialization");
    
    // =========================================
    // 1. LOGIN FUNCTIONALITY (Only on index.html)
    // =========================================
    const loginForm = document.getElementById("loginForm");
    
    if (loginForm) {
        console.log("Login form found - this is index.html");
        
        loginForm.addEventListener("submit", function(e) {
            e.preventDefault();
            
            const username = document.getElementById("username").value;
            const password = document.getElementById("password").value;
            const role = document.querySelector('input[name="role"]:checked').value;
            
            // Store user info
            sessionStorage.setItem("currentUser", username);
            sessionStorage.setItem("userRole", role);
            sessionStorage.setItem("isLoggedIn", "true");
            
            // Redirect based on role
            if (role === "admin") {
                window.location.href = "admin.html";
            } else if (role === "user") {
                window.location.href = "user.html";
            }
        });
        
        // Stop execution here if this is login page
        return;
    }
    
    // =========================================
    // 2. DASHBOARD PAGES (user.html or admin.html)
    // =========================================
    
    // Check if user is logged in
    const isLoggedIn = sessionStorage.getItem("isLoggedIn");
    const userRole = sessionStorage.getItem("userRole");
    const currentUser = sessionStorage.getItem("currentUser");
    
    if (!isLoggedIn || !currentUser) {
        // Not logged in - redirect to index
        window.location.href = "index.html";
        return;
    }
    
    console.log("User logged in:", { currentUser, userRole });
    
    // =========================================
    // 3. UPDATE USERNAME DISPLAY
    // =========================================
    const userNameElements = document.querySelectorAll(".user-name");
    userNameElements.forEach(el => {
        if (el) el.textContent = currentUser;
    });
    
    // =========================================
    // 4. LOGOUT FUNCTIONALITY
    // =========================================
    const logoutBtn = document.getElementById("logoutBtn");
    if (logoutBtn) {
        logoutBtn.addEventListener("click", function() {
            sessionStorage.clear();
            window.location.href = "index.html";
        });
    }
    
    // =========================================
    // 5. FORM TAB SWITCHING
    // =========================================
    const formTabs = document.querySelectorAll('.form-tab');
    const formContents = document.querySelectorAll('.form-content');
    
    if (formTabs.length > 0) {
        console.log("Setting up form tabs");
        
        formTabs.forEach(tab => {
            tab.addEventListener('click', function() {
                const formId = this.getAttribute('data-form');
                
                // Update active tab
                formTabs.forEach(t => t.classList.remove('active'));
                this.classList.add('active');
                
                // Show selected form content
                formContents.forEach(content => {
                    content.classList.remove('active');
                });
                
                const targetContent = document.getElementById(`${formId}-content`);
                if (targetContent) {
                    targetContent.classList.add('active');
                    
                    // Initialize form-specific functions when tab is clicked
                    if (formId === 'form1') {
                        setTimeout(initForm1, 100);
                    } else if (formId === 'form2') {
                        setTimeout(initForm2, 100);
                    } else if (formId === 'form3') {
                        setTimeout(initForm3, 100);
                    }
                }
            });
        });
    }
    
    // =========================================
    // 6. SIDEBAR NAVIGATION
    // =========================================
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            if (this.getAttribute('href') === '#') {
                e.preventDefault();
            }
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        });
    });
    
    // =========================================
    // 7. INITIALIZE FORM 1 IF ACTIVE
    // =========================================
    if (document.getElementById('form1-content')?.classList.contains('active')) {
        setTimeout(initForm1, 200);
    }
    
    // =========================================
    // 8. INITIALIZE FORM 2 IF ACTIVE
    // =========================================
    if (document.getElementById('form2-content')?.classList.contains('active')) {
        setTimeout(initForm2, 200);
    }
    
    // =========================================
    // 9. INITIALIZE FORM 3 IF ACTIVE
    // =========================================
    if (document.getElementById('form3-content')?.classList.contains('active')) {
        setTimeout(initForm3, 200);
    }
    
    console.log("Initialization complete");
});

// =============================================
// FORM 1 - GP MONITORING TOOL FUNCTIONS
// =============================================
function initForm1() {
    console.log("Initializing Form 1 - GP Monitoring Tool");
    
    // Only run if Form 1 exists
    if (!document.getElementById('form1-content')) return;
    
    // ---------- A13: Feeding Today ----------
    const feedingRadios = document.querySelectorAll('input[name="form1_feeding_today"]');
    const feedingNoSection = document.getElementById('feedingNoSection');
    const feedingTimeSection = document.getElementById('feedingTimeSection');
    
    feedingRadios.forEach(radio => {
        radio.addEventListener('change', function() {
            if (this.value === 'Yes') {
                if (feedingNoSection) feedingNoSection.style.display = 'none';
                if (feedingTimeSection) feedingTimeSection.style.display = 'block';
            } else {
                if (feedingNoSection) feedingNoSection.style.display = 'block';
                if (feedingTimeSection) feedingTimeSection.style.display = 'none';
            }
        });
    });
    
    // ---------- Section B Score Calculation ----------
    const bRadios = document.querySelectorAll('input[name^="form1_b"]');
    bRadios.forEach(radio => {
        radio.addEventListener('change', calculateSectionBScore);
    });
    
    // ---------- Section D Score Calculation ----------
    const dRadios = document.querySelectorAll('input[name^="form1_d"]');
    dRadios.forEach(radio => {
        radio.addEventListener('change', calculateSectionDScore);
    });
    
    // ---------- E1: Garden ----------
    const e1Radios = document.querySelectorAll('input[name="form1_e1"]');
    const e1NoSection = document.getElementById('e1NoSection');
    const e1YesSection = document.getElementById('e1YesSection');
    
    e1Radios.forEach(radio => {
        radio.addEventListener('change', function() {
            if (this.value === 'Yes') {
                if (e1YesSection) e1YesSection.style.display = 'block';
                if (e1NoSection) e1NoSection.style.display = 'none';
            } else {
                if (e1YesSection) e1YesSection.style.display = 'none';
                if (e1NoSection) e1NoSection.style.display = 'block';
            }
            calculateSectionEScore();
        });
    });
    
    // ---------- Section E Score Calculation ----------
    const eRadios = document.querySelectorAll('input[name^="form1_e"]');
    eRadios.forEach(radio => {
        radio.addEventListener('change', calculateSectionEScore);
    });
    
    // ---------- S3: COA ----------
    const s3Radios = document.querySelectorAll('input[name="form1_s3"]');
    const coaNoSection = document.getElementById('coaNoSection');
    
    s3Radios.forEach(radio => {
        radio.addEventListener('change', function() {
            if (coaNoSection) {
                coaNoSection.style.display = (this.value === 'N') ? 'block' : 'none';
            }
        });
    });
    
    // ---------- Calculation Page ----------
    const calcInputs = document.querySelectorAll('input[name$="_prepared"], input[name$="_should"]');
    calcInputs.forEach(input => {
        input.addEventListener('input', calculatePercentages);
    });
    
    // ---------- Feedback Form: Feeding Today ----------
    const feedbackFeedingRadios = document.querySelectorAll('input[name="form1_feeding_today_feedback"]');
    const timeKpiSection = document.getElementById('timeKpiSection');
    
    feedbackFeedingRadios.forEach(radio => {
        radio.addEventListener('change', function() {
            if (timeKpiSection) {
                timeKpiSection.style.display = (this.value === 'Y') ? 'block' : 'none';
            }
            calculateKPIScores();
        });
    });
    
    // ---------- KPI Calculations ----------
    const kpiRadios = document.querySelectorAll('input[name="form1_feeding_time_feedback"], input[name="form1_food_balance"], input[name="form1_starch_quantity"], input[name="form1_protein_quantity"], input[name="form1_veg_quantity"]');
    kpiRadios.forEach(radio => {
        radio.addEventListener('change', calculateKPIScores);
    });
    
    // ---------- Form Buttons ----------
    const previewBtn = document.getElementById('previewForm1');
    if (previewBtn) {
        previewBtn.addEventListener('click', function() {
            alert('Form 1 preview - All fields are valid (demo)');
        });
    }
    
    const submitBtn = document.getElementById('submitForm1');
    if (submitBtn) {
        submitBtn.addEventListener('click', function() {
            const formData = collectForm1Data();
            console.log('Form 1 Data:', formData);
            
            // Save to localStorage
            const submissions = JSON.parse(localStorage.getItem('form1Submissions') || '[]');
            formData.id = Date.now();
            formData.timestamp = new Date().toISOString();
            formData.user = sessionStorage.getItem('currentUser');
            submissions.push(formData);
            localStorage.setItem('form1Submissions', JSON.stringify(submissions));
            
            alert('Form 1 submitted successfully!');
        });
    }
    
    const clearBtn = document.getElementById('clearForm1');
    if (clearBtn) {
        clearBtn.addEventListener('click', function() {
            if (confirm('Clear all Form 1 data?')) {
                const form = document.querySelector('#form1-content form, #form1-content .form1-container');
                if (form) {
                    const inputs = form.querySelectorAll('input:not([type="radio"]), textarea, select');
                    inputs.forEach(input => {
                        if (input.type !== 'radio' && input.type !== 'checkbox') {
                            input.value = '';
                        }
                    });
                    
                    const radios = form.querySelectorAll('input[type="radio"]');
                    radios.forEach(radio => radio.checked = false);
                    
                    // Reset sections
                    if (feedingNoSection) feedingNoSection.style.display = 'none';
                    if (feedingTimeSection) feedingTimeSection.style.display = 'none';
                    if (e1YesSection) e1YesSection.style.display = 'none';
                    if (e1NoSection) e1NoSection.style.display = 'none';
                    if (coaNoSection) coaNoSection.style.display = 'none';
                    if (timeKpiSection) timeKpiSection.style.display = 'none';
                    
                    // Reset scores
                    calculateSectionBScore();
                    calculateSectionDScore();
                    calculateSectionEScore();
                    calculateKPIScores();
                    
                    alert('Form 1 cleared');
                }
            }
        });
    }
    
    // Initial calculations
    calculateSectionBScore();
    calculateSectionDScore();
    calculateSectionEScore();
    calculatePercentages();
    calculateKPIScores();
}

// =============================================
// FORM 2 - FEEDING REGISTERS FUNCTIONS
// =============================================
function initForm2() {
    console.log("Initializing Form 2 - Feeding Registers");
    
    if (!document.getElementById('form2-content')) return;
    
    // Initialize row counters
    let breakfastRowCount = 1;
    let mainmealRowCount = 1;
    let attendanceRowCount = 1;
    let paymentRowCount = 2;
    
    // ---------- Add Breakfast Row ----------
    const addBreakfastBtn = document.getElementById('addBreakfastRow');
    if (addBreakfastBtn) {
        addBreakfastBtn.addEventListener('click', function() {
            breakfastRowCount++;
            const tbody = document.getElementById('breakfast-register-body');
            if (tbody) {
                const newRow = document.createElement('tr');
                newRow.className = 'breakfast-row';
                newRow.innerHTML = `
                    <td>Day ${breakfastRowCount}</td>
                    <td><input type="date" name="breakfast_date_${breakfastRowCount}" class="form-table-input"></td>
                    <td>
                        <div style="display: flex; gap: 5px;">
                            <input type="time" name="breakfast_start_${breakfastRowCount}" class="form-table-input" style="width: 45%;">
                            <span style="align-self: center;">-</span>
                            <input type="time" name="breakfast_finish_${breakfastRowCount}" class="form-table-input" style="width: 45%;">
                        </div>
                    </td>
                    <td>
                        <select name="breakfast_cereal_${breakfastRowCount}" class="form-table-input">
                            <option value="">Select</option>
                            <option value="yes">Yes</option>
                            <option value="no">No</option>
                        </select>
                    </td>
                    <td><input type="number" name="breakfast_learners_${breakfastRowCount}" class="form-table-input" min="0"></td>
                    <td><input type="text" name="breakfast_signature_${breakfastRowCount}" class="form-table-input"></td>
                `;
                tbody.appendChild(newRow);
            }
        });
    }
    
    // ---------- Add Main Meal Row ----------
    const addMainMealBtn = document.getElementById('addMainMealRow');
    if (addMainMealBtn) {
        addMainMealBtn.addEventListener('click', function() {
            mainmealRowCount++;
            const tbody = document.getElementById('mainmeal-register-body');
            if (tbody) {
                const newRow = document.createElement('tr');
                newRow.className = 'mainmeal-row';
                newRow.innerHTML = `
                    <td>Day ${mainmealRowCount}</td>
                    <td><input type="date" name="mainmeal_date_${mainmealRowCount}" class="form-table-input"></td>
                    <td>
                        <div style="display: flex; gap: 5px;">
                            <input type="time" name="mainmeal_start_${mainmealRowCount}" class="form-table-input" style="width: 45%;">
                            <span style="align-self: center;">-</span>
                            <input type="time" name="mainmeal_finish_${mainmealRowCount}" class="form-table-input" style="width: 45%;">
                        </div>
                    </td>
                    <td style="background: #fee2e2;">
                        <input type="text" name="mainmeal_starch_${mainmealRowCount}" class="form-table-input" placeholder="Starch">
                    </td>
                    <td style="background: #dbeafe;">
                        <input type="text" name="mainmeal_protein_${mainmealRowCount}" class="form-table-input" placeholder="Protein">
                    </td>
                    <td style="background: #dcfce7;">
                        <input type="text" name="mainmeal_veg_${mainmealRowCount}" class="form-table-input" placeholder="Fruit/Veg">
                    </td>
                    <td><input type="number" name="mainmeal_learners_${mainmealRowCount}" class="form-table-input" min="0"></td>
                    <td><textarea name="mainmeal_comments_${mainmealRowCount}" class="form-table-input" style="height: 60px;"></textarea></td>
                    <td><input type="text" name="mainmeal_signature_${mainmealRowCount}" class="form-table-input"></td>
                `;
                tbody.appendChild(newRow);
            }
        });
    }
    
    // ---------- Add Attendance Row ----------
    const addAttendanceBtn = document.getElementById('addAttendanceRow');
    if (addAttendanceBtn) {
        addAttendanceBtn.addEventListener('click', function() {
            attendanceRowCount++;
            const tbody = document.getElementById('attendance-register-body');
            if (tbody) {
                const newRow = document.createElement('tr');
                newRow.className = 'attendance-row';
                newRow.innerHTML = `
                    <td>Day ${attendanceRowCount}</td>
                    <td><input type="date" name="attendance_date_${attendanceRowCount}" class="form-table-input"></td>
                    <td><select name="attendance_fh1_${attendanceRowCount}" class="form-table-input"><option value="">Select</option><option value="present">✓ Present</option><option value="absent">✗ Absent</option></select></td>
                    <td><select name="attendance_fh2_${attendanceRowCount}" class="form-table-input"><option value="">Select</option><option value="present">✓ Present</option><option value="absent">✗ Absent</option></select></td>
                    <td><select name="attendance_fh3_${attendanceRowCount}" class="form-table-input"><option value="">Select</option><option value="present">✓ Present</option><option value="absent">✗ Absent</option></select></td>
                    <td><select name="attendance_fh4_${attendanceRowCount}" class="form-table-input"><option value="">Select</option><option value="present">✓ Present</option><option value="absent">✗ Absent</option></select></td>
                    <td><select name="attendance_fh5_${attendanceRowCount}" class="form-table-input"><option value="">Select</option><option value="present">✓ Present</option><option value="absent">✗ Absent</option></select></td>
                    <td><select name="attendance_fh6_${attendanceRowCount}" class="form-table-input"><option value="">Select</option><option value="present">✓ Present</option><option value="absent">✗ Absent</option></select></td>
                    <td><select name="attendance_fh7_${attendanceRowCount}" class="form-table-input"><option value="">Select</option><option value="present">✓ Present</option><option value="absent">✗ Absent</option></select></td>
                    <td><input type="text" name="attendance_signature_${attendanceRowCount}" class="form-table-input"></td>
                `;
                tbody.appendChild(newRow);
            }
        });
    }
    
    // ---------- Add Payment Row ----------
    const addPaymentBtn = document.getElementById('addPaymentRow');
    if (addPaymentBtn) {
        addPaymentBtn.addEventListener('click', function() {
            paymentRowCount++;
            const tbody = document.getElementById('payment-register-body');
            if (tbody) {
                const newRow = document.createElement('tr');
                newRow.className = 'payment-row';
                newRow.innerHTML = `
                    <td>${paymentRowCount}</td>
                    <td><input type="text" name="vfh_engaged_${paymentRowCount}" class="form-table-input" placeholder="Role"></td>
                    <td><input type="text" name="vfh_name_${paymentRowCount}" class="form-table-input" placeholder="Name"></td>
                    <td><input type="text" name="vfh_id_${paymentRowCount}" class="form-table-input" placeholder="ID"></td>
                    <td><input type="text" name="vfh_eft_${paymentRowCount}" class="form-table-input" placeholder="EFT Ref"></td>
                    <td><input type="number" name="vfh_amount_${paymentRowCount}" class="form-table-input" min="0" step="0.01" placeholder="0.00"></td>
                    <td><input type="text" name="vfh_signature_${paymentRowCount}" class="form-table-input" placeholder="Signature"></td>
                    <td><input type="date" name="vfh_date_${paymentRowCount}" class="form-table-input"></td>
                `;
                tbody.appendChild(newRow);
            }
        });
    }
    
    // ---------- Form 2 Buttons ----------
    const previewBtn = document.getElementById('previewForm2');
    if (previewBtn) {
        previewBtn.addEventListener('click', function() {
            alert('Form 2 preview (demo)');
        });
    }
    
    const submitBtn = document.getElementById('submitForm2');
    if (submitBtn) {
        submitBtn.addEventListener('click', function() {
            const formData = collectForm2Data();
            console.log('Form 2 Data:', formData);
            
            const submissions = JSON.parse(localStorage.getItem('form2Submissions') || '[]');
            formData.id = Date.now();
            formData.timestamp = new Date().toISOString();
            formData.user = sessionStorage.getItem('currentUser');
            submissions.push(formData);
            localStorage.setItem('form2Submissions', JSON.stringify(submissions));
            
            alert('Form 2 submitted successfully!');
        });
    }
    
    const clearBtn = document.getElementById('clearForm2');
    if (clearBtn) {
        clearBtn.addEventListener('click', function() {
            if (confirm('Clear all Form 2 data?')) {
                location.reload(); // Simplest way to reset
            }
        });
    }
}

// =============================================
// FORM 3 - VERIFICATION FORM FUNCTIONS
// =============================================
function initForm3() {
    console.log("Initializing Form 3 - Verification");
    
    if (!document.getElementById('form3-content')) return;
    
    // ---------- Grade Total Calculation ----------
    const gradeInputs = document.querySelectorAll('#form3-content input[type="number"]');
    gradeInputs.forEach(input => {
        input.addEventListener('input', calculateForm3Totals);
    });
    
    // ---------- Form 3 Buttons ----------
    const previewBtn = document.getElementById('previewForm3');
    if (previewBtn) {
        previewBtn.addEventListener('click', function() {
            alert('Form 3 preview (demo)');
        });
    }
    
    const submitBtn = document.getElementById('submitForm3');
    if (submitBtn) {
        submitBtn.addEventListener('click', function() {
            const formData = collectForm3Data();
            console.log('Form 3 Data:', formData);
            
            const submissions = JSON.parse(localStorage.getItem('form3Submissions') || '[]');
            formData.id = Date.now();
            formData.timestamp = new Date().toISOString();
            formData.user = sessionStorage.getItem('currentUser');
            submissions.push(formData);
            localStorage.setItem('form3Submissions', JSON.stringify(submissions));
            
            alert('Form 3 submitted successfully!');
        });
    }
    
    const clearBtn = document.getElementById('clearForm3');
    if (clearBtn) {
        clearBtn.addEventListener('click', function() {
            if (confirm('Clear all Form 3 data?')) {
                location.reload();
            }
        });
    }
    
    // Initial calculation
    calculateForm3Totals();
}

// =============================================
// CALCULATION FUNCTIONS
// =============================================

function calculateSectionBScore() {
    let score = 0;
    for (let i = 1; i <= 10; i++) {
        const radio = document.querySelector(`input[name="form1_b${i}"]:checked`);
        if (radio && radio.value === '1') score += 1;
    }
    
    const el = document.getElementById('form1SectionBScore');
    if (el) el.textContent = score + ' / 10';
    
    const feedbackEl = document.getElementById('recordKeepingScore');
    if (feedbackEl) feedbackEl.textContent = score + ' / 10';
    
    return score;
}

function calculateSectionDScore() {
    let score = 0;
    
    const d1 = document.querySelector('input[name="form1_d1"]:checked');
    if (d1 && d1.value === '1') score += 1;
    
    const d2 = document.querySelector('input[name="form1_d2"]:checked');
    if (d2 && d2.value === '2') score += 2;
    
    const d3 = document.querySelector('input[name="form1_d3"]:checked');
    if (d3 && d3.value === '1') score += 1;
    
    const d4 = document.querySelector('input[name="form1_d4"]:checked');
    if (d4 && d4.value === '1') score += 1;
    
    const d5 = document.querySelector('input[name="form1_d5"]:checked');
    if (d5 && d5.value === '2') score += 2;
    
    const d6 = document.querySelector('input[name="form1_d6"]:checked');
    if (d6 && d6.value === '1') score += 1;
    
    const d7 = document.querySelector('input[name="form1_d7"]:checked');
    if (d7 && d7.value === '1') score += 1;
    
    const d8 = document.querySelector('input[name="form1_d8"]:checked');
    if (d8 && d8.value === '1') score += 1;
    
    const d9 = document.querySelector('input[name="form1_d9"]:checked');
    if (d9 && d9.value === '1') score += 1;
    
    const d10 = document.querySelector('input[name="form1_d10"]:checked');
    if (d10 && d10.value === '1') score += 1;
    
    const d11 = document.querySelector('input[name="form1_d11"]:checked');
    if (d11 && d11.value === '1') score += 1;
    
    const d12 = document.querySelector('input[name="form1_d12"]:checked');
    if (d12 && d12.value === '2') score += 2;
    
    const d13 = document.querySelector('input[name="form1_d13"]:checked');
    if (d13 && d13.value === '1') score += 1;
    
    const d14 = document.querySelector('input[name="form1_d14"]:checked');
    if (d14 && d14.value === '1') score += 1;
    
    const d15 = document.querySelector('input[name="form1_d15"]:checked');
    if (d15 && d15.value === '1') score += 1;
    
    const d16 = document.querySelector('input[name="form1_d16"]:checked');
    if (d16 && d16.value === '1') score += 1;
    
    const d17 = document.querySelector('input[name="form1_d17"]:checked');
    if (d17 && d17.value === '1') score += 1;
    
    const el = document.getElementById('form1SectionDScore');
    if (el) el.textContent = score + ' / 20';
    
    const feedbackEl = document.getElementById('nutritionSafetyScore');
    if (feedbackEl) feedbackEl.textContent = score + ' / 20';
    
    return score;
}

function calculateSectionEScore() {
    let score = 0;
    
    const e1 = document.querySelector('input[name="form1_e1"]:checked');
    if (e1 && e1.value === 'Yes') {
        score += 2;
        
        const e2 = document.querySelector('input[name="form1_e2"]:checked');
        if (e2) {
            if (e2.value === 'Good') score += 4;
            else if (e2.value === 'Average') score += 2;
        }
        
        const e3 = document.querySelector('input[name="form1_e3"]:checked');
        if (e3) {
            if (e3.value === 'Learners') score += 2;
            else if (e3.value === 'Community') score += 1;
        }
        
        const e4 = document.querySelector('input[name="form1_e4"]:checked');
        if (e4 && e4.value === 'Supplement feeding') score += 2;
    }
    
    const el = document.getElementById('form1SectionEScore');
    if (el) el.textContent = score + ' / 10';
    
    const feedbackEl = document.getElementById('schoolGardensScore');
    if (feedbackEl) feedbackEl.textContent = score + ' / 10';
    
    return score;
}

function calculatePercentages() {
    ['starch', 'protein', 'veg'].forEach(group => {
        const prepared = document.querySelector(`input[name="form1_${group}_prepared"]`);
        const should = document.querySelector(`input[name="form1_${group}_should"]`);
        const percentage = document.querySelector(`input[name="form1_${group}_percentage"]`);
        
        if (prepared && should && percentage) {
            const pVal = parseFloat(prepared.value) || 0;
            const sVal = parseFloat(should.value) || 0;
            
            if (sVal > 0) {
                percentage.value = Math.min(100, Math.round((pVal / sVal) * 100));
            } else {
                percentage.value = 0;
            }
        }
    });
}

function calculateKPIScores() {
    let total = 0;
    
    // Time KPI
    const timeRadio = document.querySelector('input[name="form1_feeding_time_feedback"]:checked');
    const timeScore = timeRadio ? parseInt(timeRadio.value) : 0;
    const timeEl = document.getElementById('timeKpiScore');
    if (timeEl) timeEl.textContent = timeScore;
    total += timeScore;
    
    // Balance KPI
    const balanceRadio = document.querySelector('input[name="form1_food_balance"]:checked');
    const balanceScore = balanceRadio ? parseInt(balanceRadio.value) : 0;
    const balanceEl = document.getElementById('balanceKpiScore');
    if (balanceEl) balanceEl.textContent = balanceScore;
    total += balanceScore;
    
    // Quantity KPIs
    let quantityTotal = 0;
    
    const starchRadio = document.querySelector('input[name="form1_starch_quantity"]:checked');
    const starchScore = starchRadio ? parseInt(starchRadio.value) : 0;
    const starchEl = document.getElementById('starchKpiScore');
    if (starchEl) starchEl.textContent = starchScore;
    quantityTotal += starchScore;
    
    const proteinRadio = document.querySelector('input[name="form1_protein_quantity"]:checked');
    const proteinScore = proteinRadio ? parseInt(proteinRadio.value) : 0;
    const proteinEl = document.getElementById('proteinKpiScore');
    if (proteinEl) proteinEl.textContent = proteinScore;
    quantityTotal += proteinScore;
    
    const vegRadio = document.querySelector('input[name="form1_veg_quantity"]:checked');
    const vegScore = vegRadio ? parseInt(vegRadio.value) : 0;
    const vegEl = document.getElementById('vegKpiScore');
    if (vegEl) vegEl.textContent = vegScore;
    quantityTotal += vegScore;
    
    const quantityEl = document.getElementById('quantityKpiScore');
    if (quantityEl) quantityEl.textContent = quantityTotal;
    total += quantityTotal;
    
    const totalEl = document.getElementById('totalKpiScore');
    if (totalEl) {
        totalEl.textContent = total;
        totalEl.style.color = total >= 80 ? '#10b981' : total >= 60 ? '#f59e0b' : '#ef4444';
    }
    
    return total;
}

function calculateForm3Totals() {
    let totalFemale = 0;
    let totalMale = 0;
    
    for (let i = 1; i <= 12; i++) {
        const femaleInput = document.querySelector(`input[name="form3_grade${i}_female"]`);
        const maleInput = document.querySelector(`input[name="form3_grade${i}_male"]`);
        
        if (femaleInput && maleInput) {
            const female = parseInt(femaleInput.value) || 0;
            const male = parseInt(maleInput.value) || 0;
            const total = female + male;
            
            const totalEl = document.getElementById(`grade${i}_total`);
            if (totalEl) totalEl.textContent = total;
            
            totalFemale += female;
            totalMale += male;
        }
    }
    
    const femaleEl = document.getElementById('total_female_all');
    if (femaleEl) femaleEl.textContent = totalFemale;
    
    const maleEl = document.getElementById('total_male_all');
    if (maleEl) maleEl.textContent = totalMale;
    
    const grandEl = document.getElementById('grand_total_all');
    if (grandEl) grandEl.textContent = totalFemale + totalMale;
}

// =============================================
// DATA COLLECTION FUNCTIONS
// =============================================

function collectForm1Data() {
    const data = {};
    
    // Get all form elements
    const inputs = document.querySelectorAll('#form1-content input, #form1-content select, #form1-content textarea');
    
    inputs.forEach(input => {
        if (input.name) {
            if (input.type === 'radio') {
                if (input.checked) data[input.name] = input.value;
            } else if (input.type === 'checkbox') {
                data[input.name] = input.checked;
            } else {
                data[input.name] = input.value;
            }
        }
    });
    
    return data;
}

function collectForm2Data() {
    return { message: "Form 2 data collected" };
}

function collectForm3Data() {
    return { message: "Form 3 data collected" };
}
// =============================================
// FORM 4 - SCHOOL SPECIFIC DELIVERY SCHEDULE FUNCTIONS
// =============================================
function initForm4() {
    console.log("Initializing Form 4 - School Specific Delivery Schedule");
    
    if (!document.getElementById('form4-content')) return;
    
    // Initialize weekly row counter
    let freshWeekCount = 9; // Starting from week 9 as we have weeks 3-8 pre-defined
    
    // ---------- Add Fresh Products Week Row ----------
    const addFreshWeekBtn = document.getElementById('addFreshWeekRow');
    if (addFreshWeekBtn) {
        addFreshWeekBtn.addEventListener('click', function() {
            freshWeekCount++;
            const tbody = document.getElementById('fresh-products-body');
            if (tbody) {
                const newRow = document.createElement('tr');
                newRow.className = 'fresh-week-row';
                newRow.innerHTML = `
                    <td style="font-weight: 600;">${freshWeekCount}</td>
                    <td><input type="text" name="form4_week${freshWeekCount}_dates" class="form1-input" placeholder="e.g., 2 Mar - 6 Mar"></td>
                    <td><input type="checkbox" name="form4_week${freshWeekCount}_mon" class="form4-checkbox"></td>
                    <td><input type="checkbox" name="form4_week${freshWeekCount}_tue" class="form4-checkbox"></td>
                    <td><input type="checkbox" name="form4_week${freshWeekCount}_wed" class="form4-checkbox"></td>
                    <td><input type="checkbox" name="form4_week${freshWeekCount}_thu" class="form4-checkbox"></td>
                    <td><input type="checkbox" name="form4_week${freshWeekCount}_fri" class="form4-checkbox"></td>
                    <!-- PERISHABLE: Processed chicken livers -->
                    <td><input type="number" name="form4_week${freshWeekCount}_livers_exp" class="form1-input" min="0" value="0" step="0.01" placeholder="kg"></td>
                    <td><input type="number" name="form4_week${freshWeekCount}_livers_rec" class="form1-input" min="0" value="0" step="0.01" placeholder="kg"></td>
                    <!-- VEGETABLES: Green -->
                    <td><input type="number" name="form4_week${freshWeekCount}_green_exp" class="form1-input" min="0" value="0" step="0.01" placeholder="kg"></td>
                    <td><input type="number" name="form4_week${freshWeekCount}_green_rec" class="form1-input" min="0" value="0" step="0.01" placeholder="kg"></td>
                    <!-- VEGETABLES: Yellow -->
                    <td><input type="number" name="form4_week${freshWeekCount}_yellow_exp" class="form1-input" min="0" value="0" step="0.01" placeholder="kg"></td>
                    <td><input type="number" name="form4_week${freshWeekCount}_yellow_rec" class="form1-input" min="0" value="0" step="0.01" placeholder="kg"></td>
                    <!-- FRUIT: Fruit In Season -->
                    <td><input type="number" name="form4_week${freshWeekCount}_fruit_exp" class="form1-input" min="0" value="0" step="0.01" placeholder="kg"></td>
                    <td><input type="number" name="form4_week${freshWeekCount}_fruit_rec" class="form1-input" min="0" value="0" step="0.01" placeholder="kg"></td>
                    <!-- SEASONING: Carrots -->
                    <td><input type="number" name="form4_week${freshWeekCount}_carrots_exp" class="form1-input" min="0" value="0" step="0.01" placeholder="kg"></td>
                    <td><input type="number" name="form4_week${freshWeekCount}_carrots_rec" class="form1-input" min="0" value="0" step="0.01" placeholder="kg"></td>
                    <!-- SEASONING: Onions -->
                    <td><input type="number" name="form4_week${freshWeekCount}_onions_exp" class="form1-input" min="0" value="0" step="0.01" placeholder="kg"></td>
                    <td><input type="number" name="form4_week${freshWeekCount}_onions_rec" class="form1-input" min="0" value="0" step="0.01" placeholder="kg"></td>
                    <!-- Signature -->
                    <td><input type="text" name="form4_week${freshWeekCount}_signature" class="form1-input" placeholder="Signature"></td>
                `;
                tbody.appendChild(newRow);
                
                // Add event listeners to the new inputs for calculation
                const inputs = newRow.querySelectorAll('input[type="number"]');
                inputs.forEach(input => {
                    input.addEventListener('input', calculateForm4Totals);
                });
            }
        });
    }
    
    // ---------- Add calculation listeners to all number inputs ----------
    const numberInputs = document.querySelectorAll('#form4-content input[type="number"]');
    numberInputs.forEach(input => {
        input.addEventListener('input', calculateForm4Totals);
    });
    
    // ---------- Form 4 Buttons ----------
    const previewBtn = document.getElementById('previewForm4');
    if (previewBtn) {
        previewBtn.addEventListener('click', function() {
            alert('Form 4 preview - School Specific Delivery Schedule (demo)');
        });
    }
    
    const submitBtn = document.getElementById('submitForm4');
    if (submitBtn) {
        submitBtn.addEventListener('click', function() {
            const formData = collectForm4Data();
            console.log('Form 4 Data:', formData);
            
            const submissions = JSON.parse(localStorage.getItem('form4Submissions') || '[]');
            formData.id = Date.now();
            formData.timestamp = new Date().toISOString();
            formData.user = sessionStorage.getItem('currentUser');
            submissions.push(formData);
            localStorage.setItem('form4Submissions', JSON.stringify(submissions));
            
            alert('Form 4 submitted successfully!');
        });
    }
    
    const clearBtn = document.getElementById('clearForm4');
    if (clearBtn) {
        clearBtn.addEventListener('click', function() {
            if (confirm('Clear all Form 4 data?')) {
                location.reload(); // Simplest way to reset
            }
        });
    }
    
    // Initial calculation
    calculateForm4Totals();
}

// =============================================
// FORM 4 CALCULATION FUNCTIONS
// =============================================

function calculateForm4Totals() {
    // Calculate January totals
    let janTotalExp = 0;
    let janTotalRec = 0;
    
    // Get all January expected fields
    const janExpInputs = document.querySelectorAll('input[name$="_jan_exp"]');
    janExpInputs.forEach(input => {
        janTotalExp += parseFloat(input.value) || 0;
    });
    
    // Get all January received fields
    const janRecInputs = document.querySelectorAll('input[name$="_jan_rec"]');
    janRecInputs.forEach(input => {
        janTotalRec += parseFloat(input.value) || 0;
    });
    
    // Update January totals display
    const janTotalExpEl = document.getElementById('form4_jan_total_exp');
    const janTotalRecEl = document.getElementById('form4_jan_total_rec');
    const performanceEl = document.getElementById('form4_delivery_performance');
    
    if (janTotalExpEl) janTotalExpEl.textContent = janTotalExp.toFixed(2);
    if (janTotalRecEl) janTotalRecEl.textContent = janTotalRec.toFixed(2);
    
    // Calculate delivery performance percentage
    if (performanceEl) {
        if (janTotalExp > 0) {
            const performance = (janTotalRec / janTotalExp) * 100;
            performanceEl.textContent = performance.toFixed(1) + '%';
            performanceEl.style.color = performance >= 95 ? '#10b981' : performance >= 85 ? '#f59e0b' : '#ef4444';
        } else {
            performanceEl.textContent = '0%';
        }
    }
}

// =============================================
// FORM 4 DATA COLLECTION FUNCTIONS
// =============================================

function collectForm4Data() {
    const data = {};
    
    // Get all form elements
    const inputs = document.querySelectorAll('#form4-content input, #form4-content select, #form4-content textarea');
    
    inputs.forEach(input => {
        if (input.name) {
            if (input.type === 'checkbox') {
                data[input.name] = input.checked;
            } else if (input.type === 'radio') {
                if (input.checked) data[input.name] = input.value;
            } else {
                data[input.name] = input.value;
            }
        }
    });
    
    // Add calculated totals
    data.january_total_expected = document.getElementById('form4_jan_total_exp')?.textContent || '0';
    data.january_total_received = document.getElementById('form4_jan_total_rec')?.textContent || '0';
    data.delivery_performance = document.getElementById('form4_delivery_performance')?.textContent || '0%';
    
    return data;
}

if (document.getElementById('form4-content')?.classList.contains('active')) {
    setTimeout(initForm4, 200);
}
// =============================================
// FORM 5 - NSNP MONTHLY REPORTING PACK CONTROL SHEET
// =============================================
function initForm5() {
    console.log("Initializing Form 5 - NSNP Monthly Reporting Pack");
    
    if (!document.getElementById('form5-content')) return;
    
    // Initialize row counters
    let breakfastRowCount = 1;
    let mainMealRowCount = 1;
    let vfhPaymentRowCount = 1;
    let attendanceRowCount = 1;
    let fundsRowCount = 1;
    
    // ---------- Add Breakfast Row ----------
    const addBreakfastBtn = document.getElementById('addBreakfastRow5');
    if (addBreakfastBtn) {
        addBreakfastBtn.addEventListener('click', function() {
            breakfastRowCount++;
            const tbody = document.getElementById('breakfast-register-body-5');
            if (tbody) {
                const newRow = document.createElement('tr');
                newRow.className = 'breakfast-row-5';
                newRow.innerHTML = `
                    <td>Day ${breakfastRowCount}</td>
                    <td><input type="date" name="form5_breakfast_date_${breakfastRowCount}" class="form-table-input breakfast-date"></td>
                    <td>
                        <div style="display: flex; gap: 5px;">
                            <input type="time" name="form5_breakfast_start_${breakfastRowCount}" class="form-table-input" style="width: 45%;">
                            <span style="align-self: center;">-</span>
                            <input type="time" name="form5_breakfast_finish_${breakfastRowCount}" class="form-table-input" style="width: 45%;">
                        </div>
                    </td>
                    <td>
                        <select name="form5_breakfast_cereal_${breakfastRowCount}" class="form-table-input">
                            <option value="">Select</option>
                            <option value="Yes">Yes</option>
                            <option value="No">No</option>
                        </select>
                    </td>
                    <td><input type="number" name="form5_breakfast_learners_${breakfastRowCount}" class="form-table-input breakfast-learners" min="0" value="0" onchange="calculateBreakfastTotals()"></td>
                    <td><input type="text" name="form5_breakfast_coordinator_${breakfastRowCount}" class="form-table-input" placeholder="Coordinator name"></td>
                `;
                tbody.appendChild(newRow);
            }
        });
    }
    
    // ---------- Add Main Meal Row ----------
    const addMainMealBtn = document.getElementById('addMainMealRow5');
    if (addMainMealBtn) {
        addMainMealBtn.addEventListener('click', function() {
            mainMealRowCount++;
            const tbody = document.getElementById('mainmeal-register-body-5');
            if (tbody) {
                const newRow = document.createElement('tr');
                newRow.className = 'mainmeal-row-5';
                newRow.innerHTML = `
                    <td>Day ${mainMealRowCount}</td>
                    <td><input type="date" name="form5_mainmeal_date_${mainMealRowCount}" class="form-table-input mainmeal-date"></td>
                    <td>
                        <div style="display: flex; gap: 5px;">
                            <input type="time" name="form5_mainmeal_start_${mainMealRowCount}" class="form-table-input" style="width: 45%;">
                            <span style="align-self: center;">-</span>
                            <input type="time" name="form5_mainmeal_finish_${mainMealRowCount}" class="form-table-input" style="width: 45%;">
                        </div>
                    </td>
                    <td style="background: #fee2e2;">
                        <input type="text" name="form5_mainmeal_starch_${mainMealRowCount}" class="form-table-input" placeholder="Starch menu">
                    </td>
                    <td style="background: #dbeafe;">
                        <input type="text" name="form5_mainmeal_protein_${mainMealRowCount}" class="form-table-input" placeholder="Protein menu">
                    </td>
                    <td style="background: #dcfce7;">
                        <input type="text" name="form5_mainmeal_veg_${mainMealRowCount}" class="form-table-input" placeholder="Fruit/Veg menu">
                    </td>
                    <td><input type="number" name="form5_mainmeal_learners_${mainMealRowCount}" class="form-table-input mainmeal-learners" min="0" value="0" onchange="calculateMainMealTotals()"></td>
                    <td><textarea name="form5_mainmeal_comments_${mainMealRowCount}" class="form-table-input" style="height: 60px;" placeholder="Comments"></textarea></td>
                    <td><input type="text" name="form5_mainmeal_coordinator_${mainMealRowCount}" class="form-table-input" placeholder="Coordinator name"></td>
                `;
                tbody.appendChild(newRow);
            }
        });
    }
    
    // ---------- Add VFH Payment Row ----------
    const addPaymentBtn = document.getElementById('addPaymentRow5');
    if (addPaymentBtn) {
        addPaymentBtn.addEventListener('click', function() {
            vfhPaymentRowCount++;
            const tbody = document.getElementById('payment-register-body-5');
            if (tbody) {
                const newRow = document.createElement('tr');
                newRow.className = 'payment-row-5';
                newRow.innerHTML = `
                    <td>${vfhPaymentRowCount}</td>
                    <td><input type="text" name="form5_vfh_engaged_${vfhPaymentRowCount}" class="form-table-input" placeholder="Role"></td>
                    <td><input type="text" name="form5_vfh_surname_${vfhPaymentRowCount}" class="form-table-input" placeholder="Surname"></td>
                    <td><input type="text" name="form5_vfh_initials_${vfhPaymentRowCount}" class="form-table-input" placeholder="Initials"></td>
                    <td><input type="text" name="form5_vfh_id_${vfhPaymentRowCount}" class="form-table-input" placeholder="ID Number"></td>
                    <td><input type="text" name="form5_vfh_eft_${vfhPaymentRowCount}" class="form-table-input" placeholder="EFT Reference"></td>
                    <td><input type="number" name="form5_vfh_amount_${vfhPaymentRowCount}" class="form-table-input vfh-amount" min="0" step="0.01" value="0.00" onchange="calculateVfhPaymentTotal()"></td>
                    <td><input type="text" name="form5_vfh_coordinator_${vfhPaymentRowCount}" class="form-table-input" placeholder="Coordinator"></td>
                    <td><input type="date" name="form5_vfh_date_${vfhPaymentRowCount}" class="form-table-input"></td>
                `;
                tbody.appendChild(newRow);
            }
        });
    }
    
    // ---------- Add Attendance Row ----------
    const addAttendanceBtn = document.getElementById('addAttendanceRow5');
    if (addAttendanceBtn) {
        addAttendanceBtn.addEventListener('click', function() {
            attendanceRowCount++;
            const tbody = document.getElementById('attendance-register-body-5');
            if (tbody) {
                const newRow = document.createElement('tr');
                newRow.className = 'attendance-row-5';
                newRow.innerHTML = `
                    <td>Day ${attendanceRowCount}</td>
                    <td><input type="date" name="form5_attendance_date_${attendanceRowCount}" class="form-table-input"></td>
                    <td><select name="form5_attendance_fh1_${attendanceRowCount}" class="form-table-input"><option value="">Select</option><option value="Present">✓ Present</option><option value="Absent">✗ Absent</option></select></td>
                    <td><select name="form5_attendance_fh2_${attendanceRowCount}" class="form-table-input"><option value="">Select</option><option value="Present">✓ Present</option><option value="Absent">✗ Absent</option></select></td>
                    <td><select name="form5_attendance_fh3_${attendanceRowCount}" class="form-table-input"><option value="">Select</option><option value="Present">✓ Present</option><option value="Absent">✗ Absent</option></select></td>
                    <td><select name="form5_attendance_fh4_${attendanceRowCount}" class="form-table-input"><option value="">Select</option><option value="Present">✓ Present</option><option value="Absent">✗ Absent</option></select></td>
                    <td><select name="form5_attendance_fh5_${attendanceRowCount}" class="form-table-input"><option value="">Select</option><option value="Present">✓ Present</option><option value="Absent">✗ Absent</option></select></td>
                    <td><select name="form5_attendance_fh6_${attendanceRowCount}" class="form-table-input"><option value="">Select</option><option value="Present">✓ Present</option><option value="Absent">✗ Absent</option></select></td>
                    <td><select name="form5_attendance_fh7_${attendanceRowCount}" class="form-table-input"><option value="">Select</option><option value="Present">✓ Present</option><option value="Absent">✗ Absent</option></select></td>
                    <td><input type="text" name="form5_attendance_coordinator_${attendanceRowCount}" class="form-table-input" placeholder="Coordinator"></td>
                `;
                tbody.appendChild(newRow);
            }
        });
    }
    
    // ---------- Add Funds Row ----------
    const addFundsBtn = document.getElementById('addFundsRow5');
    if (addFundsBtn) {
        addFundsBtn.addEventListener('click', function() {
            fundsRowCount++;
            const tbody = document.getElementById('funds-register-body-5');
            if (tbody) {
                const newRow = document.createElement('tr');
                newRow.className = 'funds-row-5';
                newRow.innerHTML = `
                    <td>${fundsRowCount}</td>
                    <td><input type="date" name="form5_funds_date_${fundsRowCount}" class="form-table-input"></td>
                    <td><input type="text" name="form5_funds_particulars_${fundsRowCount}" class="form-table-input" placeholder="Description"></td>
                    <td><input type="number" name="form5_funds_amount_${fundsRowCount}" class="form-table-input funds-amount" min="0" step="0.01" value="0.00" onchange="calculateFundsRemaining()"></td>
                    <td><input type="text" name="form5_funds_cheque_${fundsRowCount}" class="form-table-input" placeholder="Cheque No"></td>
                    <td><input type="number" name="form5_funds_gas_${fundsRowCount}" class="form-table-input funds-gas" min="0" step="0.01" value="0.00" onchange="calculateFundsRemaining()"></td>
                    <td><input type="number" name="form5_funds_honorarium_${fundsRowCount}" class="form-table-input funds-honorarium" min="0" step="0.01" value="0.00" onchange="calculateFundsRemaining()"></td>
                `;
                tbody.appendChild(newRow);
            }
        });
    }
    
    // ---------- Stock Control Input Listeners ----------
    const stockInputs = document.querySelectorAll('#stock-control-body-5 input[type="number"]');
    stockInputs.forEach(input => {
        input.addEventListener('input', calculateStockDifferences);
    });
    
    // ---------- Initialize Beginning Funds Amount ----------
    const beginningFundsInput = document.getElementById('form5_beginning_funds');
    if (beginningFundsInput) {
        beginningFundsInput.addEventListener('input', calculateFundsRemaining);
    }
    
    // ---------- Form 5 Buttons ----------
    const previewBtn = document.getElementById('previewForm5');
    if (previewBtn) {
        previewBtn.addEventListener('click', function() {
            alert('Form 5 preview - NSNP Monthly Reporting Pack (demo)');
        });
    }
    
    const submitBtn = document.getElementById('submitForm5');
    if (submitBtn) {
        submitBtn.addEventListener('click', function() {
            const formData = collectForm5Data();
            console.log('Form 5 Data:', formData);
            
            const submissions = JSON.parse(localStorage.getItem('form5Submissions') || '[]');
            formData.id = Date.now();
            formData.timestamp = new Date().toISOString();
            formData.user = sessionStorage.getItem('currentUser');
            submissions.push(formData);
            localStorage.setItem('form5Submissions', JSON.stringify(submissions));
            
            alert('Form 5 submitted successfully!');
        });
    }
    
    const clearBtn = document.getElementById('clearForm5');
    if (clearBtn) {
        clearBtn.addEventListener('click', function() {
            if (confirm('Clear all Form 5 data?')) {
                location.reload();
            }
        });
    }
    
    // Initial calculations
    calculateBreakfastTotals();
    calculateMainMealTotals();
    calculateVfhPaymentTotal();
    calculateStockDifferences();
    calculateFundsRemaining();
}

// =============================================
// FORM 5 CALCULATION FUNCTIONS
// =============================================

function calculateBreakfastTotals() {
    const learnerInputs = document.querySelectorAll('.breakfast-learners');
    let totalLearners = 0;
    let daysCount = 0;
    
    learnerInputs.forEach(input => {
        const value = parseInt(input.value) || 0;
        totalLearners += value;
        if (value > 0) daysCount++;
    });
    
    const totalEl = document.getElementById('breakfast_total_learners');
    const daysEl = document.getElementById('breakfast_days_count');
    const avgEl = document.getElementById('breakfast_avg_learners');
    
    if (totalEl) totalEl.textContent = totalLearners;
    if (daysEl) daysEl.textContent = daysCount;
    if (avgEl) {
        const avg = daysCount > 0 ? Math.round(totalLearners / daysCount) : 0;
        avgEl.textContent = avg;
    }
}

function calculateMainMealTotals() {
    const learnerInputs = document.querySelectorAll('.mainmeal-learners');
    let totalLearners = 0;
    let daysCount = 0;
    
    learnerInputs.forEach(input => {
        const value = parseInt(input.value) || 0;
        totalLearners += value;
        if (value > 0) daysCount++;
    });
    
    const totalEl = document.getElementById('mainmeal_total_learners');
    const daysEl = document.getElementById('mainmeal_days_count');
    const avgEl = document.getElementById('mainmeal_avg_learners');
    
    if (totalEl) totalEl.textContent = totalLearners;
    if (daysEl) daysEl.textContent = daysCount;
    if (avgEl) {
        const avg = daysCount > 0 ? Math.round(totalLearners / daysCount) : 0;
        avgEl.textContent = avg;
    }
}

function calculateVfhPaymentTotal() {
    const amountInputs = document.querySelectorAll('.vfh-amount');
    let total = 0;
    
    amountInputs.forEach(input => {
        total += parseFloat(input.value) || 0;
    });
    
    const totalEl = document.getElementById('vfh_payment_total');
    if (totalEl) totalEl.textContent = total.toFixed(2);
}

function calculateStockDifferences() {
    // For each product row, calculate difference = opening + received - issues total
    const rows = document.querySelectorAll('#stock-control-body-5 tr');
    
    rows.forEach(row => {
        const opening = parseFloat(row.querySelector('.stock-opening')?.value) || 0;
        const received = parseFloat(row.querySelector('.stock-received')?.value) || 0;
        
        // Calculate total issues (Mon-Fri)
        let issuesTotal = 0;
        const issueInputs = row.querySelectorAll('.stock-issues');
        issueInputs.forEach(input => {
            issuesTotal += parseFloat(input.value) || 0;
        });
        
        const difference = opening + received - issuesTotal;
        const closing = difference; // Closing balance
        
        const diffEl = row.querySelector('.stock-difference');
        const closingEl = row.querySelector('.stock-closing');
        
        if (diffEl) diffEl.textContent = difference.toFixed(2);
        if (closingEl) closingEl.textContent = closing.toFixed(2);
    });
}

function calculateFundsRemaining() {
    const beginningFunds = parseFloat(document.getElementById('form5_beginning_funds')?.value) || 0;
    
    // Sum all amounts received
    const amountInputs = document.querySelectorAll('.funds-amount');
    let totalReceived = 0;
    amountInputs.forEach(input => {
        totalReceived += parseFloat(input.value) || 0;
    });
    
    // Sum all gas expenses
    const gasInputs = document.querySelectorAll('.funds-gas');
    let totalGas = 0;
    gasInputs.forEach(input => {
        totalGas += parseFloat(input.value) || 0;
    });
    
    // Sum all honorarium expenses
    const honorariumInputs = document.querySelectorAll('.funds-honorarium');
    let totalHonorarium = 0;
    honorariumInputs.forEach(input => {
        totalHonorarium += parseFloat(input.value) || 0;
    });
    
    const remaining = beginningFunds + totalReceived - totalGas - totalHonorarium;
    
    const remainingEl = document.getElementById('funds_remaining_end');
    if (remainingEl) {
        remainingEl.textContent = remaining.toFixed(2);
        remainingEl.style.color = remaining < 0 ? '#ef4444' : '#059669';
    }
}

// =============================================
// FORM 5 DATA COLLECTION FUNCTIONS
// =============================================

function collectForm5Data() {
    const data = {};
    
    // Get all form elements
    const inputs = document.querySelectorAll('#form5-content input, #form5-content select, #form5-content textarea');
    
    inputs.forEach(input => {
        if (input.name) {
            if (input.type === 'checkbox') {
                data[input.name] = input.checked;
            } else if (input.type === 'radio') {
                if (input.checked) data[input.name] = input.value;
            } else {
                data[input.name] = input.value;
            }
        }
    });
    
    // Add calculated totals
    data.breakfast_total_learners = document.getElementById('breakfast_total_learners')?.textContent || '0';
    data.breakfast_days_count = document.getElementById('breakfast_days_count')?.textContent || '0';
    data.breakfast_avg_learners = document.getElementById('breakfast_avg_learners')?.textContent || '0';
    data.mainmeal_total_learners = document.getElementById('mainmeal_total_learners')?.textContent || '0';
    data.mainmeal_days_count = document.getElementById('mainmeal_days_count')?.textContent || '0';
    data.mainmeal_avg_learners = document.getElementById('mainmeal_avg_learners')?.textContent || '0';
    data.vfh_payment_total = document.getElementById('vfh_payment_total')?.textContent || '0';
    data.funds_remaining_end = document.getElementById('funds_remaining_end')?.textContent || '0';
    
    return data;
}

// Initialize Form 5 if active
if (document.getElementById('form5-content')?.classList.contains('active')) {
    setTimeout(initForm5, 200);
}