$path = "index.html"
$content = [System.IO.File]::ReadAllText((Resolve-Path $path), [System.Text.Encoding]::UTF8)

# Replacement for the Basic Student Info Section
$basicInfoStart = '<h3 class="section-title text-primary border-bottom pb-10 mt-30 mb-20"><i
                                    class="fas fa-child"></i> طالب علم کی بنیادی معلومات</h3>'
$basicInfoEnd = '<h3 class="section-title text-primary border-bottom pb-10 mt-30 mb-20"><i
                                    class="fas fa-graduation-cap"></i> تعلیمی کوائف</h3>'

$newBasicInfo = '<h3 class="section-title text-primary border-bottom pb-10 mt-30 mb-20"><i
                                    class="fas fa-child"></i> طالب علم کی بنیادی معلومات</h3>
                            <div class="form-grid">
                                <div class="form-group">
                                    <label>طالب علم کا نام <span class="required">*</span></label>
                                    <input type="text" placeholder="نام درج کریں" required>
                                </div>
                                <div class="form-group">
                                    <label>والد کا نام <span class="required">*</span></label>
                                    <input type="text" placeholder="والد کا نام درج کریں" required>
                                </div>
                            </div>
                            <div class="form-grid mt-10" style="grid-template-columns: 1fr 1fr 1fr;">
                                <div class="form-group">
                                    <label>تاریخ پیدائش <span class="required">*</span></label>
                                    <input type="date" id="dob-input" onchange="calculateDobAge()" required>
                                </div>
                                <div class="form-group">
                                    <label>طالب علم کی عمر <span style="font-size: 12px; font-weight: normal; color: #666;">(سال - ماہ - دن)</span></label>
                                    <div style="display: flex; gap: 5px;">
                                        <input type="text" id="age-years-input" placeholder="سال" readonly style="background:#f5f5f5; width:33%; text-align:center;">
                                        <input type="text" id="age-months-input" placeholder="ماہ" readonly style="background:#f5f5f5; width:33%; text-align:center;">
                                        <input type="text" id="age-days-input" placeholder="دن" readonly style="background:#f5f5f5; width:33%; text-align:center;">
                                    </div>
                                </div>
                                <div class="form-group">
                                    <label>بي فارم / شناختی کارڈ نمبر</label>
                                    <input type="text" placeholder="00000-0000000-0">
                                </div>
                            </div>
                            <div class="form-grid mt-10" style="grid-template-columns: 1fr 1fr;">
                                <div class="form-group">
                                    <label>موبائل نمبر <span class="required">*</span></label>
                                    <input type="text" id="mobile-number-ad" placeholder="03XX-XXXXXXX" required>
                                    <label class="checkbox-container mt-5" style="font-size: 13px; color: #555;">
                                        <input type="checkbox" id="whatsapp-same-btn" onchange="copyToWhatsappAd(this)">
                                        <i class="fab fa-whatsapp text-success"></i> یہی واٹس ایپ نمبر ہے
                                    </label>
                                </div>
                                <div class="form-group">
                                    <label>واٹس ایپ نمبر</label>
                                    <input type="text" id="whatsapp-number-ad" placeholder="03XX-XXXXXXX">
                                </div>
                            </div>'

# Regex to replace everything between basicInfoStart and basicInfoEnd
$pattern1 = [regex]::Escape($basicInfoStart) + ".*?" + [regex]::Escape($basicInfoEnd)
$content = [regex]::Replace($content, $pattern1, $newBasicInfo + "`r`n                            " + $basicInfoEnd, [System.Text.RegularExpressions.RegexOptions]::Singleline)

# Replacement for the Hifz/Nazra Section
$eduHistoryStart = '<!-- Updated Education History -->'
$eduHistoryEnd = '<h3 class="section-title text-primary border-bottom pb-10 mt-30 mb-20"><i
                                    class="fas fa-users"></i> سرپرست کے قوائف</h3>'

$newNazraPart = @'
                                <!-- Updated Education History -->
                                <div class="edu-item" style="grid-column: span 2;">
                                    <label><strong>عصری تعلیم (اول تا دہم پڑھی ہے یا نہیں؟)</strong></label>
                                    <div style="display:flex; gap:15px; margin-top:5px; align-items:center; flex-wrap:wrap;">
                                        <select style="width: 140px;">
                                            <option>نہیں پڑھی</option>
                                            <option>پڑھی ہے</option>
                                        </select>
                                        <select style="flex:1; min-width: 140px;">
                                            <option value="">آخری درج پاس (کلاس)</option>
                                            <option>اول</option><option>دوم</option><option>سوم</option><option>چہارم</option><option>پنجم</option><option>ششم</option><option>ہفتم</option><option>ہشتم</option><option>نہم</option><option>دہم</option>
                                        </select>
                                        <input type="text" placeholder="کہاں پر پڑھی؟ (اسکول / ادارہ)" style="flex:2; min-width: 200px;">
                                        <input type="number" placeholder="کل نمبر / فیصد" style="width: 130px;">
                                        <select style="width: 130px;">
                                            <option value="">کیٹگری منتخب کریں...</option>
                                            <option>مناسب</option><option>اچھا</option><option>بہترین</option>
                                        </select>
                                    </div>
                                </div>

                                <!-- Combined Hifz & Nazra Section -->
                                <div class="edu-item" style="grid-column: span 2; border: 1px dashed #ccc; padding: 15px; border-radius: 8px;">
                                    <div style="display:grid; grid-template-columns: 1fr 1fr; gap: 20px;">
                                        <div>
                                            <label><strong>حفظ القرآن:</strong></label>
                                            <div style="display:flex; gap:10px; margin-top:5px;">
                                                <select style="width: 120px;" id="hifz-status-select" onchange="toggleHifzParas()">
                                                    <option value="no">نہیں ہے</option><option value="yes">مکمل ہے</option><option value="partial">کچھ پارے</option>
                                                </select>
                                                <input type="number" id="hifz-paras-count" placeholder="کتنے پارے؟" style="flex:1; display:none;">
                                            </div>
                                        </div>
                                        <div>
                                            <label><strong>ناظرۃ القران:</strong></label>
                                            <div style="display:flex; gap:10px; margin-top:5px;">
                                                <select style="width: 120px;">
                                                    <option>نہیں پڑھا</option><option>پڑھا ہے</option>
                                                </select>
                                                <input type="text" placeholder="کتنا پڑھا ہے؟" style="flex:1;">
                                            </div>
                                        </div>
                                    </div>
                                    <div style="margin-top: 15px;">
                                        <input type="text" placeholder="کہاں سے پڑھا ہے؟ (مدرسے کا نام)" style="width: 100%;">
                                    </div>
                                </div>

                                <div class="edu-item" id="quality-remarks-section" style="grid-column: span 2;">
                                    <label><strong>کیفیت:</strong> جو کچھ پڑھا ہے وہ کیسا ہے؟ اور یاد ہے یا نہیں؟</label>
                                    <div style="display:flex; gap:15px; margin-top:5px;">
                                        <select style="flex: 1;">
                                            <option value="">منتخب کریں...</option>
                                            <option>بہترین یاد ہے</option><option>مناسب ہے</option><option>کمزور ہے</option><option>بالکل یاد نہیں (بھول گیا ہے)</option>
                                        </select>
                                        <input type="text" placeholder="دیگر ریمارکس..." style="flex: 2;">
                                    </div>
                                </div>
'@

$pattern2 = [regex]::Escape($eduHistoryStart) + ".*?" + [regex]::Escape($eduHistoryEnd)
$content = [regex]::Replace($content, $pattern2, $newNazraPart + "`r`n                            " + $eduHistoryEnd, [System.Text.RegularExpressions.RegexOptions]::Singleline)

[System.IO.File]::WriteAllText((Resolve-Path $path), $content, [System.Text.Encoding]::UTF8)
