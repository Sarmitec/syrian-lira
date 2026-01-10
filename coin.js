// حالة التطبيق
let conversionDirection = 'old-to-new'; // 'old-to-new' أو 'new-to-old'
let conversionHistory = [];
const MAX_HISTORY = 10;
let visitorCount = 0;
let invoiceCounter = 1;
let currentLanguage = 'ar'; // 'ar' أو 'en'

// نصوص اللغة العربية
const arabicTexts = {
    siteTitle: "حاسبة العملة السورية",
    siteSubtitle: "التحويل بين الليرة القديمة والجديدة",
    designerNameHeader: "مصمم الموقع : Abdullah Al Sarmini",
    conversionRateLabel: "معدل التحويل:",
    conversionRateValue: "1:100",
    visitorLabel: "عدد مرات زيارتك للموقع :",
    languageText: "English",
    quickConverterTitle: "حاسبة التحويل السريع",
    amountLabel: "المبلغ المدخل:",
    convertBtnText: "تحويل",
    clearBtnText: "مسح",
    swapBtnText: "تبديل اتجاه التحويل",
    resultText: "نتيجة التحويل:",
    priceConverterTitle: "حاسبة أسعار المنتجات",
    priceConverterDesc: "أدخل أسعار المنتجات بالعملة القديمة أو الجديدة وسيتم التحويل تلقائياً:",
    productNameHeader: "اسم المنتج",
    oldPriceHeader: "السعر بالقديمة (ل.س)",
    newPriceHeader: "السعر بالجديدة (ل.س)",
    totalLabel: "المجموع",
    addProductBtnText: "إضافة منتج",
    calculateTotalBtnText: "حساب المجموع",
    storeCalculatorTitle: "حاسبة المتجر للعملاء",
    storeCalculatorDesc: "أدخل منتجات العميل واختر العملة للحساب:",
    customerNameLabel: "اسم الزبون:",
    addCustomerItemBtnText: "إضافة منتج للعميل",
    clearCartBtnText: "مسح السلة",
    customerProductNameHeader: "اسم المنتج",
    quantityHeader: "الكمية",
    unitPriceHeader: "السعر للوحدة",
    currencyHeader: "العملة",
    totalHeader: "المجموع",
    deleteHeader: "حذف",
    totalAmountLabel: "المجموع الكلي",
    totalOldCurrencyLabel: "المجموع بالعملة القديمة",
    calculateInvoiceBtnText: "حساب الفاتورة",
    printInvoiceBtnText: "طباعة الفاتورة",
    invoiceTitle: "فاتورة شراء",
    invoiceDateLabel: "تاريخ:",
    invoiceNumberLabel: "رقم الفاتورة:",
    invoiceTimeLabel: "وقت الشراء:",
    invoiceCustomerLabel: "اسم الزبون:",
    invoiceTotalNewLabel: "المجموع بالعملة الجديدة:",
    invoiceTotalOldLabel: "المجموع بالعملة القديمة:",
    invoiceFinalTotalLabel: "المجموع النهائي:",
    historyTitle: "سجل التحويلات",
    clearHistoryBtnText: "مسح سجل التحويلات",
    designerCreditText: "صمم الموقع بواسطة<br><span>Abdullah Al Sarmini</span><br>جميع الحقوق محفوظة © 2026",
    footerDescription: "تم تصميم هذا الموقع للمساعدة في التحويل بين العملة السورية القديمة والجديدة - الموقع مجاني 100% -هذه احدث نسخة للموقع",
    footerCopyright:" للتواصل زوروا صفحة المصمم على الفيسبوك",
    oldCurrencyOption: "قديمة",
    newCurrencyOption: "جديدة",
    oldPlaceholder: "أدخل المبلغ بالليرة القديمة",
    newPlaceholder: "أدخل المبلغ بالليرة الجديدة",
    oldSymbol: "ل.س قديمة",
    newSymbol: "ل.س جديدة",
    addProductPlaceholder: "اسم المنتج",
    customerNamePlaceholder: "أدخل اسم الزبون"
    
};

// نصوص اللغة الإنجليزية
const englishTexts = {
    siteTitle: "Syrian Currency Calculator",
    siteSubtitle: "Conversion between Old and New Lira",
    designerNameHeader: " Website designer : Abdullah Al Sarmini",
    conversionRateLabel: "Conversion Rate:",
    conversionRateValue: "1:100",
    visitorLabel: "Your visit to the site",
    languageText: "العربية",
    quickConverterTitle: "Quick Converter",
    amountLabel: "Enter Amount:",
    convertBtnText: "Convert",
    clearBtnText: "Clear",
    swapBtnText: "Switch Direction",
    resultText: "Conversion Result:",
    priceConverterTitle: "Product Price Calculator",
    priceConverterDesc: "Enter product prices in old or new currency and conversion will be automatic:",
    productNameHeader: "Product Name",
    oldPriceHeader: "Price in Old (SYP)",
    newPriceHeader: "Price in New (SYP)",
    totalLabel: "Total",
    addProductBtnText: "Add Product",
    calculateTotalBtnText: "Calculate Total",
    storeCalculatorTitle: "Store Calculator for Customers",
    storeCalculatorDesc: "Enter customer products and choose currency for calculation:",
    customerNameLabel: "Customer Name:",
    addCustomerItemBtnText: "Add Product for Customer",
    clearCartBtnText: "Clear Cart",
    customerProductNameHeader: "Product Name",
    quantityHeader: "Quantity",
    unitPriceHeader: "Unit Price",
    currencyHeader: "Currency",
    totalHeader: "Total",
    deleteHeader: "Delete",
    totalAmountLabel: "Total Amount",
    totalOldCurrencyLabel: "Total in Old Currency",
    calculateInvoiceBtnText: "Calculate Invoice",
    printInvoiceBtnText: "Print Invoice",
    invoiceTitle: "Purchase Invoice",
    invoiceDateLabel: "Date:",
    invoiceNumberLabel: "Invoice No:",
    invoiceTimeLabel: "Purchase Time:",
    invoiceCustomerLabel: "Customer Name:",
    invoiceTotalNewLabel: "Total in New Currency:",
    invoiceTotalOldLabel: "Total in Old Currency:",
    invoiceFinalTotalLabel: "Final Total:",
    historyTitle: "Conversion History",
    clearHistoryBtnText: "Clear History",
    designerCreditText: "Website designed by<br><span>Abdullah Al Sarmini</span><br>All rights reserved © 2026",
    footerDescription: "This website is designed to help convert between old and new Syrian currency - The site is 100% free - This is the latest version of the website",
    footerCopyright: " To get in touch, visit the designer's Facebook page :",
    oldCurrencyOption: "Old",
    newCurrencyOption: "New",
    oldPlaceholder: "Enter amount in old pounds",
    newPlaceholder: "Enter amount in new pounds",
    oldSymbol: "Old SYP",
    newSymbol: "New SYP",
    addProductPlaceholder: "Product Name",
    customerNamePlaceholder: "Enter customer name"
};

// عناصر DOM
const amountInput = document.getElementById('amount-input');
const inputSymbol = document.getElementById('input-symbol');
const convertBtn = document.getElementById('convert-btn');
const clearBtn = document.getElementById('clear-btn');
const swapBtn = document.getElementById('swap-btn');
const resultDiv = document.getElementById('result');
const resultValue = document.getElementById('result-value');
const conversionDirectionText = document.getElementById('conversion-direction');
const historyList = document.getElementById('history-list');
const clearHistoryBtn = document.getElementById('clear-history');
const addRowBtn = document.getElementById('add-row-btn');
const calculateTotalsBtn = document.getElementById('calculate-totals-btn');
const priceTable = document.getElementById('price-table');
const totalOld = document.getElementById('total-old');
const totalNew = document.getElementById('total-new');
const visitorCountElement = document.getElementById('visitor-count');
const addCustomerItemBtn = document.getElementById('add-customer-item-btn');
const clearCustomerCartBtn = document.getElementById('clear-customer-cart-btn');
const customerCartTable = document.getElementById('customer-cart-table');
const calculateCustomerTotalBtn = document.getElementById('calculate-customer-total-btn');
const printInvoiceBtn = document.getElementById('print-invoice-btn');
const customerTotalNew = document.getElementById('customer-total-new');
const customerTotalOld = document.getElementById('customer-total-old');
const invoicePreview = document.getElementById('invoice-preview');
const invoiceDate = document.getElementById('invoice-date');
const invoiceTime = document.getElementById('invoice-time');
const invoiceNumber = document.getElementById('invoice-number');
const invoiceItems = document.getElementById('invoice-items');
const invoiceTotalNewElement = document.getElementById('invoice-total-new');
const invoiceTotalOldElement = document.getElementById('invoice-total-old');
const invoiceFinalTotal = document.getElementById('invoice-final-total');
const languageSwitcher = document.getElementById('language-switcher');
const customerNameInput = document.getElementById('customer-name-input');
const invoiceCustomerName = document.getElementById('invoice-customer-name');
const designerCreditTextElement = document.getElementById('designer-credit-text');
const footerDescriptionElement = document.getElementById('footer-description');
const footerCopyrightElement = document.getElementById('footer-copyright');

// تهيئة الصفحة
function initPage() {
    updateInputDisplay();
    loadHistoryFromStorage();
    updatePriceTable();
    calculateTotals();
    updateVisitorCount();
    updateCustomerCart();
    
    // تعيين الأحداث
    convertBtn.addEventListener('click', convertCurrency);
    clearBtn.addEventListener('click', clearInput);
    swapBtn.addEventListener('click', toggleConversionDirection);
    clearHistoryBtn.addEventListener('click', clearHistory);
    addRowBtn.addEventListener('click', addProductRow);
    calculateTotalsBtn.addEventListener('click', calculateTotals);
    addCustomerItemBtn.addEventListener('click', addCustomerItem);
    clearCustomerCartBtn.addEventListener('click', clearCustomerCart);
    calculateCustomerTotalBtn.addEventListener('click', calculateCustomerInvoice);
    printInvoiceBtn.addEventListener('click', printInvoice);
    languageSwitcher.addEventListener('click', toggleLanguage);
    
    // إضافة مستمعين لحقول الأسعار
    priceTable.addEventListener('input', function(e) {
        if (e.target.classList.contains('old-price')) {
            updateNewPriceFromOld(e.target);
        } else if (e.target.classList.contains('new-price')) {
            updateOldPriceFromNew(e.target);
        }
        
        // حساب المجموع تلقائياً عند التغيير
        calculateTotals();
    });
    
    // تحديث النتيجة عند تغيير المدخلات
    amountInput.addEventListener('input', function() {
        if (this.value && this.value !== '0') {
            convertCurrency();
        } else {
            resultDiv.classList.remove('show');
        }
    });
    
    // تحديث سعر المنتج في سلة العميل
    customerCartTable.addEventListener('input', function(e) {
        if (e.target.classList.contains('customer-quantity') || 
            e.target.classList.contains('customer-unit-price')) {
            updateCustomerItemTotal(e.target);
            calculateCustomerTotals();
        }
    });
    
    // حذف منتج من سلة العميل
    customerCartTable.addEventListener('click', function(e) {
        if (e.target.closest('.remove-item-btn')) {
            const row = e.target.closest('tr');
            row.remove();
            calculateCustomerTotals();
        }
    });
    
    // تحديث تاريخ ووقت الفاتورة
    updateInvoiceDateTime();
    
    // تحميل اللغة المحفوظة
    loadLanguagePreference();
}

// تبديل اللغة
function toggleLanguage() {
    currentLanguage = currentLanguage === 'ar' ? 'en' : 'ar';
    updateLanguage();
    saveLanguagePreference();
}

// تحديث جميع النصوص حسب اللغة
function updateLanguage() {
    const texts = currentLanguage === 'ar' ? arabicTexts : englishTexts;
    const dir = currentLanguage === 'ar' ? 'rtl' : 'ltr';
    
    // تحديث اتجاه الصفحة
    document.documentElement.dir = dir;
    document.documentElement.lang = currentLanguage;
    
    // تحديث جميع النصوص
    document.getElementById('site-title').textContent = texts.siteTitle;
    document.getElementById('site-subtitle').textContent = texts.siteSubtitle;
    document.getElementById('designer-name-header').textContent = texts.designerNameHeader;
    document.getElementById('conversion-rate-label').textContent = texts.conversionRateLabel;
    document.getElementById('conversion-rate-value').textContent = texts.conversionRateValue;
    document.getElementById('visitor-label').textContent = texts.visitorLabel;
    document.getElementById('language-text').textContent = texts.languageText;
    document.getElementById('quick-converter-title').textContent = texts.quickConverterTitle;
    document.getElementById('amount-label').textContent = texts.amountLabel;
    document.getElementById('convert-btn-text').textContent = texts.convertBtnText;
    document.getElementById('clear-btn-text').textContent = texts.clearBtnText;
    document.getElementById('swap-btn-text').textContent = texts.swapBtnText;
    document.getElementById('result-text').textContent = texts.resultText;
    document.getElementById('price-converter-title').textContent = texts.priceConverterTitle;
    document.getElementById('price-converter-desc').textContent = texts.priceConverterDesc;
    document.getElementById('product-name-header').textContent = texts.productNameHeader;
    document.getElementById('old-price-header').textContent = texts.oldPriceHeader;
    document.getElementById('new-price-header').textContent = texts.newPriceHeader;
    document.getElementById('total-label').textContent = texts.totalLabel;
    document.getElementById('add-product-btn-text').textContent = texts.addProductBtnText;
    document.getElementById('calculate-total-btn-text').textContent = texts.calculateTotalBtnText;
    document.getElementById('store-calculator-title').textContent = texts.storeCalculatorTitle;
    document.getElementById('store-calculator-desc').textContent = texts.storeCalculatorDesc;
    document.getElementById('customer-name-label').textContent = texts.customerNameLabel;
    customerNameInput.placeholder = texts.customerNamePlaceholder;
    document.getElementById('add-customer-item-btn-text').textContent = texts.addCustomerItemBtnText;
    document.getElementById('clear-cart-btn-text').textContent = texts.clearCartBtnText;
    document.getElementById('customer-product-name-header').textContent = texts.customerProductNameHeader;
    document.getElementById('quantity-header').textContent = texts.quantityHeader;
    document.getElementById('unit-price-header').textContent = texts.unitPriceHeader;
    document.getElementById('currency-header').textContent = texts.currencyHeader;
    document.getElementById('total-header').textContent = texts.totalHeader;
    document.getElementById('delete-header').textContent = texts.deleteHeader;
    document.getElementById('total-amount-label').textContent = texts.totalAmountLabel;
    document.getElementById('total-old-currency-label').textContent = texts.totalOldCurrencyLabel;
    document.getElementById('calculate-invoice-btn-text').textContent = texts.calculateInvoiceBtnText;
    document.getElementById('print-invoice-btn-text').textContent = texts.printInvoiceBtnText;
    document.getElementById('invoice-title').textContent = texts.invoiceTitle;
    document.getElementById('invoice-date-label').textContent = texts.invoiceDateLabel;
    document.getElementById('invoice-number-label').textContent = texts.invoiceNumberLabel;
    document.getElementById('invoice-time-label').textContent = texts.invoiceTimeLabel;
    document.getElementById('invoice-customer-label').textContent = texts.invoiceCustomerLabel;
    document.getElementById('invoice-total-new-label').textContent = texts.invoiceTotalNewLabel;
    document.getElementById('invoice-total-old-label').textContent = texts.invoiceTotalOldLabel;
    document.getElementById('invoice-final-total-label').textContent = texts.invoiceFinalTotalLabel;
    document.getElementById('history-title').textContent = texts.historyTitle;
    document.getElementById('clear-history-btn-text').textContent = texts.clearHistoryBtnText;
    
    // تحديث العناصر الإضافية
    if (designerCreditTextElement) {
        designerCreditTextElement.innerHTML = texts.designerCreditText;
    }
    if (footerDescriptionElement) {
        footerDescriptionElement.textContent = texts.footerDescription;
    }
    if (footerCopyrightElement) {
        footerCopyrightElement.textContent = texts.footerCopyright;
    }
    
    // تحديث عنصر العملة في الجدول
    document.querySelectorAll('.customer-currency').forEach(select => {
        select.innerHTML = `<option value="old">${texts.oldCurrencyOption}</option>
                            <option value="new">${texts.newCurrencyOption}</option>`;
    });
    
    // تحديث العناصر النائبة للمنتجات
    document.querySelectorAll('.product-name').forEach(input => {
        input.placeholder = texts.addProductPlaceholder;
    });
    
    // تحديث عرض حقل الإدخال
    updateInputDisplay();
}

// حفظ تفضيل اللغة
function saveLanguagePreference() {
    localStorage.setItem('syrianCurrencyLanguage', currentLanguage);
}

// تحميل تفضيل اللغة
function loadLanguagePreference() {
    const savedLanguage = localStorage.getItem('syrianCurrencyLanguage');
    if (savedLanguage) {
        currentLanguage = savedLanguage;
        updateLanguage();
    }
}

// تحديث عداد الزوار
function updateVisitorCount() {
    // تحميل عدد الزوار من التخزين المحلي
    const savedCount = localStorage.getItem('syrianCurrencyVisitorCount');
    visitorCount = savedCount ? parseInt(savedCount) : 0;
    
    // زيادة العداد
    visitorCount++;
    
    // حفظ في التخزين المحلي
    localStorage.setItem('syrianCurrencyVisitorCount', visitorCount.toString());
    
    // تحديث العرض بالأرقام الإنجليزية فقط
    visitorCountElement.textContent = formatNumber(visitorCount);
}

// تنسيق الأرقام بالإنجليزية فقط بدون فاصلة عشرية غير ضرورية
function formatNumber(num) {
    // تحويل الرقم إلى سلسلة نصية
    let str = num.toString();
    
    // إزالة الكسور غير الضرورية .00
    if (str.includes('.00')) {
        str = str.replace('.00', '');
    }
    
    // إضافة فواصل للألوف باستخدام النمط الإنجليزي
    return str.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

// تحديث عرض حقل الإدخال حسب اتجاه التحويل
function updateInputDisplay() {
    const texts = currentLanguage === 'ar' ? arabicTexts : englishTexts;
    
    if (conversionDirection === 'old-to-new') {
        inputSymbol.textContent = texts.oldSymbol;
        inputSymbol.className = 'currency-symbol old-currency';
        amountInput.placeholder = texts.oldPlaceholder;
    } else {
        inputSymbol.textContent = texts.newSymbol;
        inputSymbol.className = 'currency-symbol new-currency';
        amountInput.placeholder = texts.newPlaceholder;
    }
}

// تبديل اتجاه التحويل
function toggleConversionDirection() {
    conversionDirection = conversionDirection === 'old-to-new' ? 'new-to-old' : 'old-to-new';
    updateInputDisplay();
    
    // إذا كان هناك قيمة في الحقل، قم بالتحويل فوراً
    if (amountInput.value && amountInput.value !== '0') {
        convertCurrency();
    }
}

// تحويل العملة
function convertCurrency() {
    const amount = parseFloat(amountInput.value);
    
    if (!amount || amount <= 0) {
        alert(currentLanguage === 'ar' ? 'يرجى إدخال مبلغ صحيح أكبر من الصفر' : 'Please enter a valid amount greater than zero');
        return;
    }
    
    let convertedAmount, directionText, resultText;
    
    if (conversionDirection === 'old-to-new') {
        // تحويل من قديم إلى جديد: القسمة على 100
        convertedAmount = amount / 100;
        directionText = currentLanguage === 'ar' 
            ? `${formatNumber(amount)} ليرة سورية قديمة = ${formatNumber(convertedAmount)} ليرة سورية جديدة`
            : `${formatNumber(amount)} old SYP = ${formatNumber(convertedAmount)} new SYP`;
        resultText = currentLanguage === 'ar' 
            ? `${formatNumber(convertedAmount)} ليرة جديدة`
            : `${formatNumber(convertedAmount)} new SYP`;
        
        // إضافة إلى السجل
        addToHistory(amount, convertedAmount, 'old-to-new');
    } else {
        // تحويل من جديد إلى قديم: الضرب في 100
        convertedAmount = amount * 100;
        directionText = currentLanguage === 'ar'
            ? `${formatNumber(amount)} ليرة سورية جديدة = ${formatNumber(convertedAmount)} ليرة سورية قديمة`
            : `${formatNumber(amount)} new SYP = ${formatNumber(convertedAmount)} old SYP`;
        resultText = currentLanguage === 'ar'
            ? `${formatNumber(convertedAmount)} ليرة قديمة`
            : `${formatNumber(convertedAmount)} old SYP`;
        
        // إضافة إلى السجل
        addToHistory(convertedAmount, amount, 'new-to-old');
    }
    
    // عرض النتيجة
    resultValue.textContent = resultText;
    conversionDirectionText.textContent = directionText;
    resultDiv.classList.add('show');
}

// مسح حقل الإدخال
function clearInput() {
    amountInput.value = '';
    resultDiv.classList.remove('show');
    amountInput.focus();
}

// إضافة عملية التحويل إلى السجل
function addToHistory(oldAmount, newAmount, direction) {
    const historyItem = {
        id: Date.now(),
        oldAmount,
        newAmount,
        direction,
        timestamp: new Date().toLocaleTimeString(currentLanguage === 'ar' ? 'ar-SY' : 'en-US')
    };
    
    // إضافة إلى بداية المصفوفة
    conversionHistory.unshift(historyItem);
    
    // الاحتفاظ بحد أقصى 10 عناصر
    if (conversionHistory.length > MAX_HISTORY) {
        conversionHistory.pop();
    }
    
    // تحديث العرض وحفظ في التخزين المحلي
    updateHistoryDisplay();
    saveHistoryToStorage();
}

// تحديث عرض السجل
function updateHistoryDisplay() {
    historyList.innerHTML = '';
    
    if (conversionHistory.length === 0) {
        const noHistoryText = currentLanguage === 'ar' 
            ? '<div style="text-align: center; padding: 20px; color: #666;">لا توجد عمليات تحويل سابقة</div>'
            : '<div style="text-align: center; padding: 20px; color: #666;">No previous conversions</div>';
        historyList.innerHTML = noHistoryText;
        return;
    }
    
    conversionHistory.forEach(item => {
        const historyItem = document.createElement('div');
        historyItem.className = 'history-item';
        
        let oldText, newText;
        if (item.direction === 'old-to-new') {
            oldText = currentLanguage === 'ar'
                ? `${formatNumber(item.oldAmount)} <span class="history-old">قديمة</span>`
                : `${formatNumber(item.oldAmount)} <span class="history-old">old</span>`;
            newText = currentLanguage === 'ar'
                ? `${formatNumber(item.newAmount)} <span class="history-new">جديدة</span>`
                : `${formatNumber(item.newAmount)} <span class="history-new">new</span>`;
        } else {
            oldText = currentLanguage === 'ar'
                ? `${formatNumber(item.newAmount)} <span class="history-new">جديدة</span>`
                : `${formatNumber(item.newAmount)} <span class="history-new">new</span>`;
            newText = currentLanguage === 'ar'
                ? `${formatNumber(item.oldAmount)} <span class="history-old">قديمة</span>`
                : `${formatNumber(item.oldAmount)} <span class="history-old">old</span>`;
        }
        
        historyItem.innerHTML = `
            <div>${oldText} → ${newText}</div>
            <div style="font-size: 0.8rem; color: #888;">${item.timestamp}</div>
        `;
        
        historyList.appendChild(historyItem);
    });
}

// مسح السجل
function clearHistory() {
    if (conversionHistory.length === 0) return;
    
    const confirmMessage = currentLanguage === 'ar'
        ? 'هل أنت متأكد من مسح سجل التحويلات؟'
        : 'Are you sure you want to clear the conversion history?';
    
    if (confirm(confirmMessage)) {
        conversionHistory = [];
        updateHistoryDisplay();
        localStorage.removeItem('syrianCurrencyHistory');
    }
}

// حفظ السجل في التخزين المحلي
function saveHistoryToStorage() {
    localStorage.setItem('syrianCurrencyHistory', JSON.stringify(conversionHistory));
}

// تحميل السجل من التخزين المحلي
function loadHistoryFromStorage() {
    const savedHistory = localStorage.getItem('syrianCurrencyHistory');
    if (savedHistory) {
        conversionHistory = JSON.parse(savedHistory);
        updateHistoryDisplay();
    }
}

// إضافة صف منتج جديد
function addProductRow() {
    const tbody = priceTable.querySelector('tbody');
    const newRow = document.createElement('tr');
    const texts = currentLanguage === 'ar' ? arabicTexts : englishTexts;
    
    newRow.innerHTML = `
        <td><input type="text" class="product-name" placeholder="${texts.addProductPlaceholder}"></td>
        <td><input type="number" class="old-price" placeholder="0" min="0"></td>
        <td><input type="number" class="new-price" placeholder="0" min="0"></td>
    `;
    tbody.appendChild(newRow);
    
    // إضافة مستمع للأحداث للحقول الجديدة
    const oldPriceInput = newRow.querySelector('.old-price');
    const newPriceInput = newRow.querySelector('.new-price');
    
    oldPriceInput.addEventListener('input', function() {
        updateNewPriceFromOld(this);
        calculateTotals();
    });
    
    newPriceInput.addEventListener('input', function() {
        updateOldPriceFromNew(this);
        calculateTotals();
    });
}

// تحديث السعر الجديد بناءً على القديم
function updateNewPriceFromOld(oldPriceInput) {
    const row = oldPriceInput.closest('tr');
    const newPriceInput = row.querySelector('.new-price');
    const oldValue = parseFloat(oldPriceInput.value);
    
    if (oldValue && !isNaN(oldValue)) {
        // تحويل من قديم إلى جديد
        newPriceInput.value = (oldValue / 100).toFixed(2);
        // إزالة .00 إذا كان الرقم صحيحاً
        if (newPriceInput.value.endsWith('.00')) {
            newPriceInput.value = newPriceInput.value.replace('.00', '');
        }
    } else if (oldPriceInput.value === '') {
        newPriceInput.value = '';
    }
}

// تحديث السعر القديم بناءً على الجديد
function updateOldPriceFromNew(newPriceInput) {
    const row = newPriceInput.closest('tr');
    const oldPriceInput = row.querySelector('.old-price');
    const newValue = parseFloat(newPriceInput.value);
    
    if (newValue && !isNaN(newValue)) {
        // تحويل من جديد إلى قديم
        oldPriceInput.value = (newValue * 100).toFixed(2);
        // إزالة .00 إذا كان الرقم صحيحاً
        if (oldPriceInput.value.endsWith('.00')) {
            oldPriceInput.value = oldPriceInput.value.replace('.00', '');
        }
    } else if (newPriceInput.value === '') {
        oldPriceInput.value = '';
    }
}

// حساب المجاميع
function calculateTotals() {
    const oldPrices = document.querySelectorAll('.old-price');
    const newPrices = document.querySelectorAll('.new-price');
    
    let totalOldValue = 0;
    let totalNewValue = 0;
    
    oldPrices.forEach(input => {
        const value = parseFloat(input.value);
        if (!isNaN(value) && value > 0) {
            totalOldValue += value;
        }
    });
    
    newPrices.forEach(input => {
        const value = parseFloat(input.value);
        if (!isNaN(value) && value > 0) {
            totalNewValue += value;
        }
    });
    
    totalOld.textContent = formatNumber(totalOldValue);
    totalNew.textContent = formatNumber(totalNewValue);
}

// تحديث جدول الأسعار عند التحميل
function updatePriceTable() {
    const oldPrices = document.querySelectorAll('.old-price');
    const newPrices = document.querySelectorAll('.new-price');
    
    oldPrices.forEach(input => {
        input.addEventListener('input', function() {
            updateNewPriceFromOld(this);
        });
    });
    
    newPrices.forEach(input => {
        input.addEventListener('input', function() {
            updateOldPriceFromNew(this);
        });
    });
}

// إضافة منتج إلى سلة العميل
function addCustomerItem() {
    const tbody = customerCartTable.querySelector('tbody');
    const newRow = document.createElement('tr');
    const texts = currentLanguage === 'ar' ? arabicTexts : englishTexts;
    
    newRow.innerHTML = `
        <td><input type="text" class="customer-product-name" placeholder="${texts.customerProductNameHeader}" value=""></td>
        <td><input type="number" class="customer-quantity" placeholder="1" min="1" value="1"></td>
        <td><input type="number" class="customer-unit-price" placeholder="0" min="0" value="0"></td>
        <td>
            <select class="customer-currency">
                <option value="old">${texts.oldCurrencyOption}</option>
                <option value="new">${texts.newCurrencyOption}</option>
            </select>
        </td>
        <td class="customer-item-total">0</td>
        <td><button class="remove-item-btn"><i class="fas fa-trash"></i></button></td>
    `;
    tbody.appendChild(newRow);
    
    // تحديث المجموع
    updateCustomerItemTotal(newRow.querySelector('.customer-quantity'));
    calculateCustomerTotals();
}

// مسح سلة العميل
function clearCustomerCart() {
    const confirmMessage = currentLanguage === 'ar'
        ? 'هل أنت متأكد من مسح جميع منتجات العميل؟'
        : 'Are you sure you want to clear all customer products?';
    
    if (confirm(confirmMessage)) {
        const tbody = customerCartTable.querySelector('tbody');
        tbody.innerHTML = '';
        calculateCustomerTotals();
        invoicePreview.classList.remove('show');
    }
}

// تحديث سعر المنتج في سلة العميل
function updateCustomerItemTotal(inputElement) {
    const row = inputElement.closest('tr');
    const quantityInput = row.querySelector('.customer-quantity');
    const unitPriceInput = row.querySelector('.customer-unit-price');
    const currencySelect = row.querySelector('.customer-currency');
    const totalCell = row.querySelector('.customer-item-total');
    
    const quantity = parseFloat(quantityInput.value) || 0;
    const unitPrice = parseFloat(unitPriceInput.value) || 0;
    const currency = currencySelect.value;
    
    let total = quantity * unitPrice;
    
    // إذا كانت العملة قديمة، تحويل للجديدة
    if (currency === 'old') {
        total = total / 100;
    }
    
    totalCell.textContent = formatNumber(total);
}

// تحديث سلة العميل عند التحميل
function updateCustomerCart() {
    const rows = customerCartTable.querySelectorAll('tbody tr');
    rows.forEach(row => {
        updateCustomerItemTotal(row.querySelector('.customer-quantity'));
    });
    calculateCustomerTotals();
}

// حساب إجمالي سلة العميل
function calculateCustomerTotals() {
    const rows = customerCartTable.querySelectorAll('tbody tr');
    let totalNewValue = 0;
    let totalOldValue = 0;
    
    rows.forEach(row => {
        const quantityInput = row.querySelector('.customer-quantity');
        const unitPriceInput = row.querySelector('.customer-unit-price');
        const currencySelect = row.querySelector('.customer-currency');
        
        const quantity = parseFloat(quantityInput.value) || 0;
        const unitPrice = parseFloat(unitPriceInput.value) || 0;
        const currency = currencySelect.value;
        
        if (currency === 'new') {
            totalNewValue += quantity * unitPrice;
            totalOldValue += (quantity * unitPrice) * 100;
        } else {
            totalOldValue += quantity * unitPrice;
            totalNewValue += (quantity * unitPrice) / 100;
        }
    });
    
    customerTotalNew.textContent = formatNumber(totalNewValue);
    customerTotalOld.textContent = formatNumber(totalOldValue);
}

// حساب فاتورة العميل
function calculateCustomerInvoice() {
    const rows = customerCartTable.querySelectorAll('tbody tr');
    let totalOldValue = 0;
    let totalNewValue = 0;
    let invoiceItemsHTML = '';
    
    if (rows.length === 0) {
        const noItemsMessage = currentLanguage === 'ar'
            ? 'لا توجد منتجات في السلة'
            : 'No products in cart';
        alert(noItemsMessage);
        return;
    }
    
    rows.forEach((row, index) => {
        const productName = row.querySelector('.customer-product-name').value || 
                           (currentLanguage === 'ar' ? 'منتج غير معروف' : 'Unknown product');
        const quantity = parseFloat(row.querySelector('.customer-quantity').value) || 0;
        const unitPrice = parseFloat(row.querySelector('.customer-unit-price').value) || 0;
        const currencySelect = row.querySelector('.customer-currency');
        const currency = currencySelect.value;
        const currencyText = currency === 'old' 
            ? (currentLanguage === 'ar' ? 'ل.س قديمة' : 'old SYP')
            : (currentLanguage === 'ar' ? 'ل.س جديدة' : 'new SYP');
        
        let itemTotalNew, itemTotalOld;
        
        if (currency === 'new') {
            itemTotalNew = quantity * unitPrice;
            itemTotalOld = itemTotalNew * 100;
        } else {
            itemTotalOld = quantity * unitPrice;
            itemTotalNew = itemTotalOld / 100;
        }
        
        totalNewValue += itemTotalNew;
        totalOldValue += itemTotalOld;
        
        invoiceItemsHTML += `
            <div style="display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid #eee;">
                <div>${index + 1}. ${productName} (${formatNumber(quantity)} × ${formatNumber(unitPrice)} ${currencyText})</div>
                <div>${formatNumber(itemTotalNew)} ${currentLanguage === 'ar' ? 'ل.س جديدة' : 'new SYP'}</div>
            </div>
        `;
    });
    
    // تحديث اسم الزبون في الفاتورة
    const customerName = customerNameInput.value.trim() || 
                        (currentLanguage === 'ar' ? 'غير محدد' : 'Not specified');
    invoiceCustomerName.textContent = customerName;
    
    // تحديث عرض الفاتورة
    invoiceItems.innerHTML = invoiceItemsHTML;
    invoiceTotalNewElement.textContent = `${formatNumber(totalNewValue)} ${currentLanguage === 'ar' ? 'ل.س جديدة' : 'new SYP'}`;
    invoiceTotalOldElement.textContent = `${formatNumber(totalOldValue)} ${currentLanguage === 'ar' ? 'ل.س قديمة' : 'old SYP'}`;
    invoiceFinalTotal.textContent = currentLanguage === 'ar'
        ? `${formatNumber(totalNewValue)} ل.س جديدة`
        : `${formatNumber(totalNewValue)} new SYP`;
    
    // عرض الفاتورة
    invoicePreview.classList.add('show');
    
    // تحديث رقم الفاتورة
    invoiceNumber.textContent = invoiceCounter.toString().padStart(4, '0');
    invoiceCounter++;
}

// تحديث تاريخ ووقت الفاتورة
function updateInvoiceDateTime() {
    const now = new Date();
    const dateString = now.toLocaleDateString(currentLanguage === 'ar' ? 'ar-SY' : 'en-US');
    const timeString = now.toLocaleTimeString(currentLanguage === 'ar' ? 'ar-SY' : 'en-US', { 
        hour: '2-digit', 
        minute: '2-digit' 
    });
    
    invoiceDate.textContent = dateString;
    invoiceTime.textContent = timeString;
}

// طباعة الفاتورة
function printInvoice() {
    if (!invoicePreview.classList.contains('show')) {
        alert(currentLanguage === 'ar' ? 'يرجى حساب الفاتورة أولاً' : 'Please calculate the invoice first');
        return;
    }
    
    const texts = currentLanguage === 'ar' ? arabicTexts : englishTexts;
    const now = new Date();
    const dateString = now.toLocaleDateString(currentLanguage === 'ar' ? 'ar-SY' : 'en-US');
    const timeString = now.toLocaleTimeString(currentLanguage === 'ar' ? 'ar-SY' : 'en-US', { 
        hour: '2-digit', 
        minute: '2-digit' 
    });
    const customerName = invoiceCustomerName.textContent;
    
    const printContent = `
        <!DOCTYPE html>
        <html dir="${currentLanguage === 'ar' ? 'rtl' : 'ltr'}" lang="${currentLanguage}">
        <head>
            <meta charset="UTF-8">
            <title>${texts.invoiceTitle}</title>
            <style>
                body {
                    font-family: 'Arial', sans-serif;
                    padding: 20px;
                    direction: ${currentLanguage === 'ar' ? 'rtl' : 'ltr'};
                    max-width: 800px;
                    margin: 0 auto;
                }
                .invoice-header {
                    text-align: center;
                    margin-bottom: 20px;
                    padding-bottom: 10px;
                    border-bottom: 2px solid #0a3d62;
                }
                .invoice-details {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
                    gap: 10px;
                    margin-bottom: 20px;
                }
                .invoice-items {
                    margin: 20px 0;
                }
                .invoice-item {
                    display: flex;
                    justify-content: space-between;
                    padding: 8px 0;
                    border-bottom: 1px solid #eee;
                }
                .invoice-totals {
                    background-color: #f8f9fa;
                    padding: 15px;
                    border-radius: 8px;
                    margin-top: 20px;
                }
                .total-amount {
                    font-size: 1.2rem;
                    font-weight: bold;
                    margin-top: 10px;
                    padding-top: 10px;
                    border-top: 2px solid #0a3d62;
                }
                .currency-note {
                    color: #666;
                    font-size: 0.9rem;
                    text-align: center;
                    margin-top: 10px;
                    font-style: italic;
                }
                .footer {
                    text-align: center;
                    margin-top: 30px;
                    color: #666;
                }
                @media print {
                    body {
                        font-size: 12pt;
                        padding: 10px;
                    }
                    .no-print {
                        display: none !important;
                    }
                }
            </style>
        </head>
        <body>
            <div class="invoice-header">
                <h2 style="color: #0a3d62; margin: 0;">${texts.invoiceTitle}</h2>
            </div>
            
            <div class="invoice-details">
                <div><strong>${texts.invoiceNumberLabel}</strong> ${invoiceNumber.textContent}</div>
                <div><strong>${texts.invoiceDateLabel}</strong> ${dateString}</div>
                <div><strong>${texts.invoiceTimeLabel}</strong> ${timeString}</div>
                <div><strong>${texts.invoiceCustomerLabel}</strong> ${customerName}</div>
            </div>
            
            <hr>
            
            <div class="invoice-items">
                ${invoiceItems.innerHTML}
            </div>
            
            <hr>
            
            <div class="invoice-totals">
                <div class="invoice-item">
                    <span>${texts.invoiceTotalNewLabel}</span>
                    <span>${invoiceTotalNewElement.textContent}</span>
                </div>
                <div class="invoice-item">
                    <span>${texts.invoiceTotalOldLabel}</span>
                    <span>${invoiceTotalOldElement.textContent}</span>
                </div>
                <div class="invoice-item total-amount">
                    <span>${texts.invoiceFinalTotalLabel}</span>
                    <span>${invoiceFinalTotal.textContent}</span>
                </div>
                
                <div class="currency-note">
                    ${currentLanguage === 'ar' 
                        ? 'ملاحظة: معدل التحويل 1:100 (1 ليرة جديدة = 100 ليرة قديمة)' 
                        : 'Note: Conversion rate 1:100 (1 new pound = 100 old pounds)'}
                </div>
            </div>
            
            <div class="footer">
                <p>${texts.footerDescription}</p>
                <p>${currentLanguage === 'ar' ? 'تم إنشاء الفاتورة بواسطة حاسبة العملة السورية' : 'Invoice generated by Syrian Currency Calculator'}</p>
                <p style="font-size: 0.9rem; margin-top: 10px;">
                    ${currentLanguage === 'ar' ? 'مصمم الموقع: عبد الله السرميني' : 'Website Designer: Abdullah Al Sarmini'}
                </p>
                <p style="font-size: 0.8rem; margin-top: 5px;">${texts.footerCopyright}</p>
            </div>
        </body>
        </html>
    `;
    
    const printWindow = window.open('', '_blank', 'width=800,height=600');
    printWindow.document.write(printContent);
    printWindow.document.close();
    
    // انتظر قليلاً لتحميل المحتوى ثم اطبع
    setTimeout(() => {
        printWindow.focus();
        printWindow.print();
        printWindow.close();
    }, 500);
}

// بدء تشغيل التطبيق عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', initPage);
