// ====================== الحالة العامة للتطبيق ======================
const appState = {
    currentStep: 1,
    totalSteps: 6,
    selectedCustomerId: null,
    selectedCategoryId: null,
    selectedDesignOptionIds: [],
    measurementsData: [],
    previousMeasurements: null,
    newCustomerData: null,
    isSubmitting: false,
    editMode: false,
    editOrderId: null,
    clonedOrder: null, // يُستخدم في النسخ أو التعديل
    allComponents: [] // المكونات المحملة للفئة الحالية
};

// ====================== دوال مساعدة عامة ======================

/**
 * تجميع قيم المقاسات الحالية من الصفحة (لتجنب فقدانها عند إعادة التحميل)
 */
function collectCurrentMeasurements() {
    const values = {};
    document.querySelectorAll('[data-measurement]').forEach(inp => {
        values[inp.dataset.measurement] = inp.value;
    });
    return values;
}

/**
 * تجميع كميات المكونات الحالية من الصفحة
 */
function collectCurrentQuantities() {
    const quantities = {};
    document.querySelectorAll('.component-quantity').forEach(input => {
        if (input.dataset.componentId) {
            quantities[input.dataset.componentId] = input.value;
        }
    });
    return quantities;
}

/**
 * تجميع معرفات خيارات التصميم المختارة حالياً
 */
function collectCurrentDesignOptionIds() {
    const ids = [];
    document.querySelectorAll('.design-option:checked').forEach(el => {
        ids.push(parseInt(el.value));
    });
    return ids;
}

/**
 * عرض رسالة خطأ (يمكن تخصيصها لاحقاً)
 */
function showError(message) {
    alert(message);
}

/**
 * إظهار/إخفاء أزرار التنقل بناءً على الخطوة الحالية
 */
function updateNavigationButtons(step) {
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const submitBtn = document.getElementById('submitBtn');
    if (prevBtn) prevBtn.classList.toggle('hidden', step === 1);
    if (nextBtn) nextBtn.classList.toggle('hidden', step === appState.totalSteps);
    if (submitBtn) submitBtn.classList.toggle('hidden', step !== appState.totalSteps);
}

// ====================== إدارة الخطوات ======================

function showStep(step) {
    // إخفاء جميع الخطوات
    document.querySelectorAll('.step-content').forEach(el => el.classList.add('hidden'));
    const target = document.getElementById(`step${step}`);
    if (target) target.classList.remove('hidden');

    // تحديث شريط الخطوات
    document.querySelectorAll('#stepperHeader .step').forEach(el => {
        el.classList.remove('active', 'completed');
        const stepNum = parseInt(el.getAttribute('data-step'));
        if (stepNum < step) el.classList.add('completed');
        else if (stepNum === step) el.classList.add('active');
    });

    updateNavigationButtons(step);
    appState.currentStep = step;
}

async function nextStep() {
    if (!validateCurrentStep()) return;

    const step = appState.currentStep;

    // في وضع التعديل، عند تجاوز الخطوة 1، تأكد من تعيين الفئة (إن لم تكن مضبوطة)
    if (appState.editMode && step === 1 && appState.clonedOrder) {
        appState.selectedCategoryId = appState.clonedOrder.categoryId;
        const gs = document.getElementById('garmentSelect');
        if (gs) gs.value = appState.selectedCategoryId;
    }

    // تحميل البيانات المناسبة عند الدخول إلى الخطوة التالية
    if (step === 2 && appState.selectedCategoryId) {
        await loadMeasurements(appState.selectedCategoryId);
    }
    if (step === 3 && appState.selectedCategoryId) {
        await loadComponents(appState.selectedCategoryId);
    }
    if (step === 4 && appState.selectedCategoryId) {
        await loadDesignOptions(appState.selectedCategoryId);
        // لم نعد بحاجة لاستدعاء applyClonedDesigns لأن loadDesignOptions تعالج ذلك
    }
    if (step === 5) {
        await loadSummary();
    }

    appState.currentStep++;
    showStep(appState.currentStep);
}

function prevStep() {
    if (appState.currentStep > 1) {
        appState.currentStep--;
        showStep(appState.currentStep);
    }
}

function validateCurrentStep() {
    if (appState.currentStep === 1) {
        // استرجاع بيانات العميل الجديد من الجلسة إن وُجدت
        if (!appState.newCustomerData) {
            const stored = sessionStorage.getItem('newCustomerData');
            if (stored) appState.newCustomerData = JSON.parse(stored);
        }
        const hasValidNew = appState.newCustomerData && appState.newCustomerData.phone;
        const hasValidExisting = appState.selectedCustomerId && appState.selectedCustomerId > 0;
        if (!hasValidNew && !hasValidExisting) {
            showError('الرجاء التحقق من العميل أولاً');
            return false;
        }
    }
    if (appState.currentStep === 2) {
        // في وضع التعديل، إذا لم تكن الفئة محددة بعد، نأخذها من clonedOrder
        if (appState.editMode && !appState.selectedCategoryId) {
            appState.selectedCategoryId = appState.clonedOrder?.categoryId;
            const gs = document.getElementById('garmentSelect');
            if (gs && appState.selectedCategoryId) gs.value = appState.selectedCategoryId;
        }
        const selected = parseInt(document.getElementById('garmentSelect')?.value);
        if (!selected || isNaN(selected)) {
            showError('الرجاء اختيار المنتج');
            return false;
        }
        appState.selectedCategoryId = selected;
    }
    return true;
}

// ====================== إدارة العميل ======================

async function searchCustomer() {
    const name = document.getElementById('customerName').value.trim();
    const phone = document.getElementById('customerPhone').value.trim();
    if (!phone) {
        showError('الرجاء إدخال رقم الهاتف');
        return;
    }

    const resultDiv = document.getElementById('customerResult');
    const recentDiv = document.getElementById('recentOrders');
    resultDiv.innerHTML = '<p class="text-blue-500">جاري البحث...</p>';
    if (recentDiv) recentDiv.classList.add('hidden');

    try {
        const res = await fetch('/Orders/SearchOrCreateCustomer', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, phone })
        });
        const data = await res.json();

        if (data.success) {
            if (data.isNew) {
                // عميل جديد – تخزين مؤقت
                appState.newCustomerData = { name: data.name, phone: data.phone };
                sessionStorage.setItem('newCustomerData', JSON.stringify(appState.newCustomerData));
                appState.selectedCustomerId = 0;
                document.getElementById('customerId').value = '';
                resultDiv.innerHTML = `
                    <div class="bg-blue-50 border border-blue-200 rounded p-3">
                        <p class="text-blue-700 font-medium">🆕 عميل جديد: ${data.name}</p>
                        <p class="text-sm text-gray-500">سيتم إنشاؤه عند حفظ الطلب.</p>
                    </div>`;
                if (recentDiv) recentDiv.classList.add('hidden');
            } else {
                // عميل موجود
                sessionStorage.removeItem('newCustomerData');
                appState.newCustomerData = null;
                appState.selectedCustomerId = data.customerId;
                document.getElementById('customerId').value = data.customerId;
                resultDiv.innerHTML = `
                    <div class="bg-green-50 border border-green-200 rounded p-3">
                        <p class="text-green-700 font-medium">✓ تم التحقق: ${data.name}</p>
                        <p class="text-sm text-gray-500">عميل موجود</p>
                    </div>`;

                // عرض الطلبات السابقة
                if (data.recentOrders && data.recentOrders.length > 0 && recentDiv) {
                    window.recentOrders = data.recentOrders;
                    const recentList = document.getElementById('recentOrdersList');
                    if (recentList) {
                        recentList.innerHTML = data.recentOrders.map(order => `
                            <button type="button"
                                    class="text-left border rounded p-2 hover:bg-blue-50 flex justify-between items-center w-full"
                                    onclick="cloneOrder(${order.id})">
                                <span>طلب #${order.id} - ${order.categoryName}</span>
                                <span class="text-xs text-gray-500">${new Date(order.createAt).toLocaleDateString('ar-EG')}</span>
                            </button>
                        `).join('');
                        recentDiv.classList.remove('hidden');
                    }
                }

                if (data.previousMeasurements && data.previousMeasurements.length > 0) {
                    appState.previousMeasurements = data.previousMeasurements;
                } else {
                    appState.previousMeasurements = null;
                }
            }
        } else {
            resultDiv.innerHTML = `<p class="text-red-500">${data.message || 'حدث خطأ'}</p>`;
        }
    } catch (error) {
        resultDiv.innerHTML = '<p class="text-red-500">فشل الاتصال بالخادم</p>';
    }
}

// ====================== استنساخ طلب سابق ======================

async function cloneOrder(orderId) {
    const order = window.recentOrders?.find(o => o.id === orderId);
    if (!order) return;

    appState.clonedOrder = {
        categoryId: order.categoryId,
        measurements: order.measurements || [],
        designOptionIds: order.designOptionIds || [],
        components: order.components || []
    };

    document.getElementById('garmentSelect').value = order.categoryId;
    appState.selectedCategoryId = order.categoryId;

    await loadMeasurements(order.categoryId);

    alert('تم نسخ بيانات الطلب. يمكنك تعديل ما تريد والمتابعة من الخطوة 2.');
    appState.currentStep = 1; // لإعادة بدء التنقل من الخطوة 2
    showStep(2);
}

// ====================== تحميل المقاسات ======================

async function loadMeasurements(categoryId) {
    const container = document.getElementById('step3');
    const savedValues = collectCurrentMeasurements();

    container.innerHTML = '<p class="text-gray-500">جاري تحميل المقاسات...</p>';

    const prevSource = appState.clonedOrder?.measurements || appState.previousMeasurements || [];

    try {
        const res = await fetch(`/Orders/GetMeasurements?categoryId=${categoryId}`);
        const data = await res.json();
        appState.measurementsData = data.measurements;

        let html = '<h3 class="font-bold mb-3">المقاسات المطلوبة</h3>';
        if (!appState.measurementsData || appState.measurementsData.length === 0) {
            html += '<p class="text-gray-500">لا توجد مقاسات محددة لهذه الفئة.</p>';
        } else {
            html += '<div class="grid grid-cols-1 md:grid-cols-2 gap-3">';
            appState.measurementsData.forEach(name => {
                const prev = prevSource.find(m => m.measurementName === name);
                const value = savedValues[name] !== undefined ? savedValues[name] : (prev ? prev.value : '');
                html += `
                <div class="flex items-center gap-3 bg-gray-50 p-3 rounded">
                    <label class="w-24 text-sm font-medium">${name}</label>
                    <input type="number" step="0.1" class="border rounded p-2 flex-1"
                           data-measurement="${name}" value="${value}" placeholder="القيمة" />
                </div>`;
            });
            html += '</div>';
        }
        container.innerHTML = html;
    } catch {
        container.innerHTML = '<p class="text-red-500">فشل تحميل المقاسات</p>';
    } finally {
        // بعد التحميل، نحذف القياسات المؤقتة من clonedOrder (خاصية استُهلكت)
        if (appState.clonedOrder) delete appState.clonedOrder.measurements;
    }
}

// ====================== تحميل المكونات ======================

async function loadComponents(categoryId) {
    const container = document.getElementById('componentsContainer');
    if (!container) return;

    const savedQuantities = collectCurrentQuantities();

    container.innerHTML = '<p class="text-gray-500">جاري تحميل المكونات...</p>';

    try {
        const res = await fetch(`/Orders/GetComponentsByCategory?categoryId=${categoryId}`);
        const apiComponents = await res.json() || [];
        appState.allComponents = apiComponents;

        // components الأصلية من الطلب (للتعديل أو النسخ)
        const clonedComps = appState.clonedOrder?.components || [];

        // دمج المكونات الأصلية غير الموجودة في apiComponents
        const mergedComponents = [...apiComponents];
        for (const cloned of clonedComps) {
            if (!mergedComponents.some(c => c.id === cloned.componentId)) {
                // هذا المكون غير موجود في القائمة الحالية، نحتاج إضافته يدوياً
                // قد لا تتوفر بياناته الكاملة، لكننا نضيفه بالحد الأدنى
                mergedComponents.push({
                    id: cloned.componentId,
                    name: `مكون #${cloned.componentId} (غير متوفر حالياً)`,
                    imageUrl: null,
                    stockQuantity: 0,
                    unit: '',
                    unitPrice: cloned.unitPrice || 0
                });
            }
        }

        let html = '<h3 class="font-semibold mb-3">المكونات المرتبطة بهذا المنتج</h3>';
        if (mergedComponents.length === 0) {
            html += '<p class="text-gray-500">لا توجد مكونات مرتبطة بهذه الفئة.</p>';
        } else {
            html += '<div class="grid grid-cols-1 md:grid-cols-2 gap-4">';
            mergedComponents.forEach(comp => {
                const cloned = clonedComps.find(c => c.componentId === comp.id);
                let qty = 0;
                if (savedQuantities[comp.id] !== undefined) {
                    qty = savedQuantities[comp.id];
                } else if (cloned) {
                    qty = cloned.quantity;
                }

                const imgSrc = comp.imageUrl ? `/uploads/components/${comp.imageUrl}` : '/assets/no-image.jpg';
                html += `
                <div class="border rounded-lg p-4 bg-white shadow-sm">
                    <div class="flex items-center gap-3 mb-3">
                        <img src="${imgSrc}" alt="${comp.name}" class="w-12 h-12 object-cover rounded-full border"
                             onerror="this.src='/assets/no-image.jpg'" />
                        <div>
                            <p class="font-medium">${comp.name}</p>
                            <p class="text-sm text-gray-500">المخزون: ${comp.stockQuantity} ${comp.unit || ''}</p>
                            <p class="text-sm text-green-600">سعر الوحدة: ${(comp.unitPrice || 0).toFixed(2)} ج.م</p>
                        </div>
                    </div>
                    <div class="flex items-center gap-2">
                        <label class="text-sm">الكمية المطلوبة:</label>
                        <input type="number" min="0" max="${comp.stockQuantity || 9999}" value="${qty}"
                               class="border rounded p-1 w-24 component-quantity"
                               data-component-id="${comp.id}"
                               data-unit-price="${comp.unitPrice || 0}"
                               onchange="updateComponentTotal(this)" />
                        <span class="text-sm font-medium component-total" id="total-${comp.id}">${(qty * (comp.unitPrice || 0)).toFixed(2)} ج.م</span>
                    </div>
                </div>`;
            });
            html += '</div>';
            html += '<div class="mt-4 p-3 bg-blue-50 rounded-lg">';
            html += '<p class="font-semibold">إجمالي تكلفة المكونات: <span id="totalComponentsCost">0.00</span> ج.م</p>';
            html += '</div>';
        }
        container.innerHTML = html;
        updateTotalCost();
    } catch (error) {
        console.error('Error loading components:', error);
        container.innerHTML = '<p class="text-red-500">فشل تحميل المكونات</p>';
    } finally {
        // لاحظ: لم نعد نحذف components من clonedOrder هنا لنتمكن من إعادة استخدامها عند الرجوع
        // إذا أردت حذفها بعد الاستخدام الأول، يمكنك تأجيل ذلك لدالة submitOrder
    }
}

function updateComponentTotal(input) {
    const quantity = parseInt(input.value) || 0;
    const unitPrice = parseFloat(input.dataset.unitPrice) || 0;
    const total = quantity * unitPrice;

    const totalSpan = document.getElementById(`total-${input.dataset.componentId}`);
    if (totalSpan) totalSpan.textContent = total.toFixed(2) + ' ج.م';

    updateTotalCost();
}

function updateTotalCost() {
    const inputs = document.querySelectorAll('.component-quantity');
    let total = 0;
    inputs.forEach(input => {
        const quantity = parseInt(input.value) || 0;
        const unitPrice = parseFloat(input.dataset.unitPrice) || 0;
        total += quantity * unitPrice;
    });
    const totalSpan = document.getElementById('totalComponentsCost');
    if (totalSpan) totalSpan.textContent = total.toFixed(2);
}

// ====================== تحميل خيارات التصميم ======================

async function loadDesignOptions(categoryId) {
    const container = document.getElementById('step5');

    // حفظ الاختيارات الحالية قبل إعادة التوليد
    const currentSelectedIds = collectCurrentDesignOptionIds();

    container.innerHTML = '<p class="text-gray-500">جاري تحميل خيارات التصميم...</p>';

    try {
        const res = await fetch(`/Orders/GetDesignOptions?categoryId=${categoryId}`);
        const attributes = await res.json();

        let html = '<h3 class="font-bold mb-3">خيارات التصميم</h3>';
        if (!attributes || attributes.length === 0) {
            html += '<p class="text-gray-500">لا توجد خيارات تصميم لهذه الفئة.</p>';
        } else {
            attributes.forEach(attr => {
                html += `<p class="font-semibold mt-2">${attr.name}</p>`;
                html += '<div class="grid grid-cols-2 md:grid-cols-3 gap-2 mb-3">';
                attr.options.forEach(opt => {
                    html += `
                    <label class="border rounded p-2 flex items-center gap-2 cursor-pointer hover:bg-gray-50">
                        <input type="radio" name="${attr.name}" value="${opt.id}" class="design-option" />
                        <img src="/uploads/GarmentAttribute/${opt.imageUrl}" class="w-8 h-8 rounded"
                             onerror="this.src='/assets/no-image.jpg'" />
                        <div>
                            <span class="text-sm">${opt.value}</span>
                            ${opt.componentName ? `<br><small class="text-gray-500">🧵 ${opt.componentName} ${opt.additionalQuantity ? '+' + opt.additionalQuantity : ''}</small>` : ''}
                        </div>
                    </label>`;
                });
                html += '</div>';
            });
        }
        container.innerHTML = html;

        // تحديد الخيارات: الحالية أولاً، ثم من clonedOrder (للتعديل/النسخ)
        const idsToSelect = currentSelectedIds.length > 0
            ? currentSelectedIds
            : (appState.clonedOrder?.designOptionIds || []);

        idsToSelect.forEach(id => {
            const radio = document.querySelector(`.design-option[value="${id}"]`);
            if (radio) radio.checked = true;
        });

        // تحديث كميات المكونات المرتبطة بالتصميمات
        if (idsToSelect.length > 0) {
            updateComponentsFromDesigns();
        }
    } catch (error) {
        console.error(error);
        container.innerHTML = '<p class="text-red-500">فشل تحميل خيارات التصميم</p>';
    }
}

// دالة مساعدة لتحديث المكونات بناءً على التصميمات المختارة
function updateComponentsFromDesigns() {
    const selectedOptions = document.querySelectorAll('.design-option:checked');
    if (selectedOptions.length === 0) return;

    const componentMap = new Map();

    selectedOptions.forEach(option => {
        const label = option.closest('label');
        const smallText = label?.querySelector('small')?.innerText || '';
        const match = smallText.match(/🧵\s*(.+?)\s*\+?\s*([\d.]+)?/);
        if (match) {
            const componentName = match[1].trim();
            const quantity = parseFloat(match[2]) || 0;
            const comp = appState.allComponents?.find(c => c.name === componentName);
            if (comp && quantity > 0) {
                componentMap.set(comp.id, (componentMap.get(comp.id) || 0) + quantity);
            }
        }
    });

    componentMap.forEach((qty, compId) => {
        const input = document.querySelector(`.component-quantity[data-component-id="${compId}"]`);
        if (input) {
            input.value = qty;
            updateComponentTotal(input);
        }
    });
}

// ====================== تحميل ملخص الطلب ======================

async function loadSummary() {
    const container = document.getElementById('step6');
    container.innerHTML = '<p class="text-gray-500">جاري تجهيز الملخص...</p>';

    // جمع معرفات التصميم المختارة
    appState.selectedDesignOptionIds = collectCurrentDesignOptionIds();

    const customerText = appState.newCustomerData
        ? `عميل جديد: ${appState.newCustomerData.name} (${appState.newCustomerData.phone})`
        : document.getElementById('customerResult')?.innerText?.split('\n')[0] || 'غير محدد';
    const garmentText = document.querySelector('#garmentSelect option:checked')?.textContent || 'غير محدد';

    let html = `
    <div class="bg-white border rounded-lg p-4 shadow-sm">
        <h3 class="font-bold mb-3 text-lg">📋 ملخص الطلب</h3>
        <p><strong>العميل:</strong> ${customerText}</p>
        <p><strong>المنتج:</strong> ${garmentText}</p>
        <h4 class="font-semibold mt-3">📏 المقاسات:</h4>`;

    document.querySelectorAll('[data-measurement]').forEach(input => {
        html += `<p class="text-sm">• ${input.dataset.measurement}: ${input.value} سم</p>`;
    });

    html += '<h4 class="font-semibold mt-3">🎨 التصميم:</h4>';
    document.querySelectorAll('.design-option:checked').forEach(el => {
        const label = el.closest('label');
        const attrName = el.getAttribute('name');
        const valueText = label?.querySelector('span')?.innerText || '';
        html += `<p class="text-sm">• ${attrName}: ${valueText}</p>`;
    });

    const selectedComponents = [];
    let totalComponentsCost = 0;
    document.querySelectorAll('.component-quantity').forEach(input => {
        const quantity = parseInt(input.value) || 0;
        if (quantity > 0) {
            const compId = parseInt(input.dataset.componentId);
            const unitPrice = parseFloat(input.dataset.unitPrice) || 0;
            const total = quantity * unitPrice;
            totalComponentsCost += total;
            selectedComponents.push({ componentId: compId, quantity, unitPrice, total });
        }
    });

    if (selectedComponents.length > 0) {
        html += '<h4 class="font-semibold mt-3">🧵 المكونات المختارة:</h4>';
        selectedComponents.forEach(comp => {
            html += `<p class="text-sm">• ${comp.componentId}: ${comp.quantity} × ${comp.unitPrice} = ${comp.total.toFixed(2)} ج.م</p>`;
        });
        html += `<p class="font-semibold mt-2">💰 إجمالي تكلفة المكونات: ${totalComponentsCost.toFixed(2)} ج.م</p>`;
    }

    html += '</div>';
    container.innerHTML = html;
}

// ====================== إرسال الطلب ======================

async function submitOrder() {
    if (appState.isSubmitting) return;
    appState.isSubmitting = true;

    const submitBtn = document.getElementById('submitBtn');
    submitBtn.disabled = true;
    submitBtn.textContent = 'جاري الحفظ...';

    try {
        // استعادة بيانات العميل الجديد من الجلسة إن لزم
        if (!appState.newCustomerData) {
            const stored = sessionStorage.getItem('newCustomerData');
            if (stored) appState.newCustomerData = JSON.parse(stored);
        }

        const hasValidExisting = appState.selectedCustomerId && appState.selectedCustomerId > 0;
        const hasValidNew = appState.newCustomerData && appState.newCustomerData.phone && appState.newCustomerData.phone.trim().length >= 3;

        if (!hasValidExisting && !hasValidNew) {
            showError('الرجاء التحقق من العميل أولاً.');
            resetSubmitButton(submitBtn);
            return;
        }

        // تجميع المقاسات
        const measurements = [];
        document.querySelectorAll('[data-measurement]').forEach(input => {
            measurements.push({
                measurementName: input.dataset.measurement,
                value: parseFloat(input.value) || 0
            });
        });

        // تجميع المكونات
        const components = [];
        document.querySelectorAll('.component-quantity').forEach(input => {
            const qty = parseInt(input.value) || 0;
            const compId = parseInt(input.dataset.componentId);
            if (!isNaN(compId) && compId > 0 && qty > 0) {
                components.push({
                    componentId: compId,
                    quantity: qty,
                    unitPrice: parseFloat(input.dataset.unitPrice) || 0
                });
            }
        });
        console.log('Sending components:', components);

        const dto = {
            customerId: hasValidExisting ? appState.selectedCustomerId : 0,
            newCustomer: hasValidNew ? { name: appState.newCustomerData.name, phone: appState.newCustomerData.phone } : null,
            categoryId: appState.selectedCategoryId,
            measurements: measurements,
            selectedDesignOptionIds: appState.selectedDesignOptionIds,
            components: components,
            totalPrice: 0,
            discount: 0,
            deliveryAfter: new Date().toISOString()
        };

        console.log('Sending components:', components);
        console.log('dto:', dto);


        const url = appState.editMode ? `/Orders/Edit/${appState.editOrderId}` : '/Orders/Create';
        const res = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(dto)
        });

        if (res.ok) {
            const result = await res.json();
            if (result.success) {
                sessionStorage.removeItem('newCustomerData');
                alert('✅ تم حفظ الطلب بنجاح');
                window.location.href = result.redirectUrl || '/Orders';
            } else {
                showError('❌ ' + (result.message || 'فشل الحفظ'));
            }
        } else {
            showError('❌ حدث خطأ في الخادم');
        }
    } catch (error) {
        showError('❌ فشل الاتصال بالخادم');
    } finally {
        if (!window.location.href.includes('/Orders')) {
            resetSubmitButton(submitBtn);
        }
    }
}

function resetSubmitButton(btn) {
    appState.isSubmitting = false;
    btn.disabled = false;
    btn.textContent = 'حفظ الطلب';
}

// ====================== تهيئة وضع التعديل ======================

function initOrderStepper(mode) {
    if (mode === 'edit' && window.orderData) {
        appState.editMode = true;
        appState.editOrderId = window.orderData.orderId;

        // 1. إعداد العميل
        const cust = window.orderData.customer;
        if (cust && cust.id) {
            appState.selectedCustomerId = cust.id;
            document.getElementById('customerId').value = cust.id;

            // إخفاء نموذج البحث عن عميل
            const nameField = document.getElementById('customerName');
            const phoneField = document.getElementById('customerPhone');
            const searchBtn = document.querySelector('#step1 button[type="button"]');
            if (nameField) nameField.closest('.flex-col').style.display = 'none';
            if (phoneField) phoneField.closest('.flex-col').style.display = 'none';
            if (searchBtn) searchBtn.style.display = 'none';

            document.getElementById('customerResult').innerHTML = `
                <div class="bg-green-50 border border-green-200 rounded p-3">
                    <p class="text-green-700 font-medium">✓ ${cust.name}</p>
                    <p class="text-sm text-gray-500">${cust.phone}</p>
                </div>`;
            document.getElementById('recentOrders')?.classList.add('hidden');
            sessionStorage.removeItem('newCustomerData');
            appState.newCustomerData = null;
        }

        // 2. تخزين بيانات الطلب المستنسخة
        appState.clonedOrder = {
            categoryId: window.orderData.categoryId,
            measurements: window.orderData.measurements || [],
            designOptionIds: window.orderData.designs.map(d => d.optionId),
            components: window.orderData.components || []
        };

        appState.selectedCategoryId = window.orderData.categoryId;

        // 3. ضبط القائمة المنسدلة للمنتج (باستخدام MutationObserver)
        const step2Container = document.getElementById('step2');
        if (step2Container) {
            const observer = new MutationObserver((mutations, obs) => {
                const gs = document.getElementById('garmentSelect');
                if (gs && gs.options.length > 0) {
                    gs.value = appState.selectedCategoryId;
                    if (gs.value != appState.selectedCategoryId) {
                        // أضف الخيار إذا لم يكن موجوداً
                        const option = document.createElement('option');
                        option.value = appState.selectedCategoryId;
                        option.textContent = 'الفئة الحالية';
                        gs.appendChild(option);
                        gs.value = appState.selectedCategoryId;
                    }
                    obs.disconnect();
                }
            });
            observer.observe(step2Container, { childList: true, subtree: true });
        }

        // احتياطي بعد فترة قصيرة
        setTimeout(() => {
            const gs = document.getElementById('garmentSelect');
            if (gs && gs.options.length > 0 && gs.value != appState.selectedCategoryId) {
                gs.value = appState.selectedCategoryId;
                if (gs.value != appState.selectedCategoryId) {
                    const option = document.createElement('option');
                    option.value = appState.selectedCategoryId;
                    option.textContent = 'الفئة الحالية';
                    gs.appendChild(option);
                    gs.value = appState.selectedCategoryId;
                }
            }
        }, 1500);
    }

    // بدء عرض الخطوة الأولى
    showStep(1);
    console.log('Order Stepper initialized' + (appState.editMode ? ' (edit mode)' : ''));
}

// ====================== بدء التشغيل التلقائي ======================
document.addEventListener('DOMContentLoaded', () => {
    // إذا كانت الصفحة لا تستدعي initOrderStepper يدويًا (مثل صفحة create العادية)
    if (!window.orderData) {
        showStep(1);
        console.log('Order Stepper (create mode) initialized');
    }
});