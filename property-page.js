const detailsModalHost = document.getElementById("propertyDetailsModal");
const transactionModalHost = document.getElementById("transactionModal");

if (detailsModalHost) {
  detailsModalHost.innerHTML = `
    <div class="modal-dialog modal-dialog-centered modal-lg">
      <div class="modal-content property-modal-content">
        <div class="modal-header border-0 pb-0">
          <h5 class="modal-title fw-bold" id="modalPropertyTitle">تفاصيل العقار</h5>
          <button type="button" class="btn-close ms-0 me-auto" data-bs-dismiss="modal" aria-label="Close"></button>
        </div>
        <div class="modal-body pt-3">
          <div class="row g-4 align-items-center">
            <div class="col-md-5">
              <div class="property-gallery">
                <div class="property-gallery-stage">
                  <button type="button" class="property-gallery-nav property-gallery-prev" id="modalGalleryPrev" aria-label="الصورة السابقة">
                    <i class="bi bi-chevron-right"></i>
                  </button>
                  <img id="modalPropertyImage" class="img-fluid rounded-4 w-100 property-gallery-image" alt="property">
                  <button type="button" class="property-gallery-nav property-gallery-next" id="modalGalleryNext" aria-label="الصورة التالية">
                    <i class="bi bi-chevron-left"></i>
                  </button>
                </div>
                <div class="property-gallery-thumbs" id="modalGalleryThumbs"></div>
              </div>
            </div>
            <div class="col-md-7">
              <div class="d-flex align-items-center gap-2 mb-3">
                <span class="detail-label">نوع العملية</span>
                <span id="modalPropertyOperation" class="operation-badge">بيع</span>
              </div>
              <p class="detail-row mb-2"><strong>السعر:</strong> <span id="modalPropertyPrice"></span></p>
              <p class="detail-row mb-2"><strong>الموقع:</strong> <span id="modalPropertyLocation"></span></p>
              <p class="detail-row mb-2"><strong>التفاصيل:</strong> <span id="modalPropertyMeta"></span></p>
              <p class="detail-row mb-0"><strong>الوصف:</strong> <span id="modalPropertyDescription"></span></p>
            </div>
          </div>
        </div>
        <div class="modal-footer border-0 pt-0">
          <button type="button" class="btn buy-btn" id="modalBuyBtn">شراء الآن</button>
        </div>
      </div>
    </div>
  `;
}

if (transactionModalHost) {
  transactionModalHost.innerHTML = `
    <div class="modal-dialog modal-dialog-centered modal-lg">
      <div class="modal-content property-modal-content">
        <div class="modal-header border-0 pb-0">
          <h5 class="modal-title fw-bold" id="transactionModalTitle">إتمام عملية الشراء</h5>
          <button type="button" class="btn-close ms-0 me-auto" data-bs-dismiss="modal" aria-label="Close"></button>
        </div>
        <div class="modal-body pt-2">
          <form id="transactionForm">
            <div class="transaction-summary mb-3">
              <p class="mb-1"><strong>العقار:</strong> <span id="transactionPropertyTitle"></span></p>
              <p class="mb-1"><strong>نوع العملية:</strong> <span id="transactionPropertyOperation"></span></p>
              <p class="mb-0"><strong>السعر:</strong> <span id="transactionPropertyPrice"></span></p>
            </div>
            <div class="row g-3">
              <div class="col-12">
                <h6 class="party-title mb-1">بيانات الطرف الأول (المشتري / المستأجر)</h6>
              </div>
              <div class="col-md-6">
                <label class="form-label">الاسم بالكامل</label>
                <input type="text" class="form-control modal-input" required>
              </div>
              <div class="col-md-6">
                <label class="form-label">رقم الهاتف</label>
                <input type="tel" class="form-control modal-input" required>
              </div>
              <div class="col-md-6">
                <label class="form-label">البريد الإلكتروني</label>
                <input type="email" class="form-control modal-input" required>
              </div>
              <div class="col-md-6">
                <label class="form-label">الرقم القومي / جواز السفر</label>
                <input type="text" class="form-control modal-input" required>
              </div>
              <div class="col-md-6">
                <label class="form-label">وسيلة الدفع (الطرف الأول)</label>
                <select class="form-select modal-input" id="buyerPaymentMethod" required>
                  <option value="">اختر وسيلة الدفع</option>
                  <option>تحويل بنكي</option>
                  <option>كاش</option>
                  <option>محفظة إلكترونية</option>
                  <option>بطاقة ائتمانية</option>
                </select>
              </div>
              <div class="col-md-6">
                <label class="form-label">هل متاح قسط؟ (في حالة الشراء)</label>
                <select class="form-select modal-input" id="installmentAvailable">
                  <option value="no">لا</option>
                  <option value="yes">نعم</option>
                </select>
              </div>
              <div class="col-12 d-none" id="installmentFields">
                <div class="row g-3">
                  <div class="col-md-4">
                    <label class="form-label">مدة القسط</label>
                    <select class="form-select modal-input" id="installmentDuration">
                      <option value="3">3 شهور</option>
                      <option value="6">6 شهور</option>
                      <option value="9">9 شهور</option>
                      <option value="12">12 شهر</option>
                      <option value="18">18 شهر</option>
                      <option value="24">24 شهر</option>
                      <option value="36">3 سنوات</option>
                      <option value="48">4 سنوات</option>
                      <option value="60">5 سنوات</option>
                      <option value="72">6 سنوات</option>
                    </select>
                  </div>
                  <div class="col-md-4">
                    <label class="form-label">نسبة الفائدة السنوية</label>
                    <input type="number" class="form-control modal-input" id="interestRate" value="10" min="1" max="25" step="0.1">
                  </div>
                  <div class="col-md-4">
                    <label class="form-label">القسط الشهري المتوقع</label>
                    <input type="text" class="form-control modal-input" id="monthlyInstallment" readonly>
                  </div>
                  <div class="col-md-6">
                    <label class="form-label">إجمالي بعد الفائدة</label>
                    <input type="text" class="form-control modal-input" id="totalWithInterest" readonly>
                  </div>
                  <div class="col-md-6">
                    <label class="form-label">أصل المبلغ</label>
                    <input type="text" class="form-control modal-input" id="principalAmount" readonly>
                  </div>
                </div>
              </div>
              <div class="col-12 pt-1">
                <h6 class="party-title mb-1">بيانات الطرف الثاني (المالك / البائع)</h6>
              </div>
              <div class="col-md-6">
                <label class="form-label">اسم المالك</label>
                <input type="text" class="form-control modal-input" id="ownerName" readonly>
              </div>
              <div class="col-md-6">
                <label class="form-label">رقم هاتف المالك</label>
                <input type="tel" class="form-control modal-input" id="ownerPhone" readonly>
              </div>
              <div class="col-md-6">
                <label class="form-label">البريد الإلكتروني للمالك</label>
                <input type="email" class="form-control modal-input" id="ownerEmail" readonly>
              </div>
              <div class="col-12">
                <label class="form-label">ملاحظات إضافية</label>
                <textarea class="form-control modal-input" rows="3" placeholder="أي شروط أو ملاحظات للطرفين"></textarea>
              </div>
            </div>
          </form>
        </div>
        <div class="modal-footer border-0 pt-0">
          <button type="submit" form="transactionForm" class="btn buy-btn" id="transactionSubmitBtn">تأكيد العملية</button>
        </div>
      </div>
    </div>
  `;
}

const cards = document.querySelectorAll(".property-open");

if (cards.length && detailsModalHost && transactionModalHost && window.bootstrap) {
  const propertyModal = new bootstrap.Modal(detailsModalHost);
  const transactionModal = new bootstrap.Modal(transactionModalHost);
  const modalBuyBtn = document.getElementById("modalBuyBtn");
  const transactionForm = document.getElementById("transactionForm");
  const installmentAvailable = document.getElementById("installmentAvailable");
  const installmentFields = document.getElementById("installmentFields");
  const installmentDuration = document.getElementById("installmentDuration");
  const interestRate = document.getElementById("interestRate");
  const monthlyInstallment = document.getElementById("monthlyInstallment");
  const totalWithInterest = document.getElementById("totalWithInterest");
  const principalAmount = document.getElementById("principalAmount");
  const modalPropertyImage = document.getElementById("modalPropertyImage");
  const modalGalleryThumbs = document.getElementById("modalGalleryThumbs");
  const modalGalleryPrev = document.getElementById("modalGalleryPrev");
  const modalGalleryNext = document.getElementById("modalGalleryNext");
  const buyerPaymentMethod = document.getElementById("buyerPaymentMethod");
  const ownerNameInput = document.getElementById("ownerName");
  const ownerPhoneInput = document.getElementById("ownerPhone");
  const ownerEmailInput = document.getElementById("ownerEmail");

  let selectedProperty = {
    title: "",
    operation: "",
    price: "",
    principal: 0,
    ownerName: "",
    ownerPhone: "",
    ownerEmail: ""
  };
  let openTransactionAfterDetails = false;
  let activeGallery = [];
  let activeGalleryIndex = 0;

  function parsePrice(priceText) {
    const normalized = priceText.replace(/[^0-9.]/g, "");
    return Number(normalized || 0);
  }

  function formatCurrency(value) {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0
    }).format(value);
  }

  function buildGalleryImages(primaryImage, seed) {
    const fallbackPool = [
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1460317442991-0ec209397118?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1560185007-c5ca9d2c014d?auto=format&fit=crop&w=900&q=80"
    ];

    const images = [primaryImage];
    for (let i = 0; images.length < 3; i += 1) {
      const candidate = fallbackPool[(seed + i) % fallbackPool.length];
      if (!images.includes(candidate)) images.push(candidate);
    }

    return images;
  }

  function renderGallery() {
    if (!activeGallery.length) return;

    modalPropertyImage.classList.remove("gallery-image-active");
    modalPropertyImage.setAttribute("src", activeGallery[activeGalleryIndex]);

    window.requestAnimationFrame(() => {
      modalPropertyImage.classList.add("gallery-image-active");
    });

    modalGalleryThumbs.innerHTML = activeGallery
      .map((image, index) => `
        <button type="button" class="property-gallery-thumb ${index === activeGalleryIndex ? "active" : ""}" data-gallery-index="${index}" aria-label="عرض الصورة ${index + 1}">
          <img src="${image}" alt="صورة العقار ${index + 1}">
        </button>
      `)
      .join("");
  }

  function setActiveGalleryImage(index) {
    if (!activeGallery.length) return;
    activeGalleryIndex = (index + activeGallery.length) % activeGallery.length;
    renderGallery();
  }

  function updateInstallmentSummary() {
    const durationMonths = Number(installmentDuration.value || 0);
    const annualRate = Number(interestRate.value || 0) / 100;
    const principal = selectedProperty.principal || 0;
    const years = durationMonths / 12;
    const total = principal * (1 + annualRate * years);
    const monthly = durationMonths ? total / durationMonths : 0;

    principalAmount.value = formatCurrency(principal);
    totalWithInterest.value = formatCurrency(total);
    monthlyInstallment.value = formatCurrency(monthly);
  }

  function toggleInstallmentSection() {
    const isRent = selectedProperty.operation === "إيجار";
    const canUseInstallment = !isRent && installmentAvailable.value === "yes";
    installmentFields.classList.toggle("d-none", !canUseInstallment);
    if (canUseInstallment) updateInstallmentSummary();
  }

  function openPropertyModal(card, index) {
    const title = card.querySelector("h3")?.textContent?.trim() || "تفاصيل العقار";
    const meta = card.querySelector(".property-meta")?.textContent?.trim() || "-";
    const price = card.querySelector(".property-footer b")?.textContent?.trim() || "-";
    const image = card.querySelector("img")?.getAttribute("src") || "";
    const operation = card.dataset.operation || "بيع";
    const description = card.dataset.description || "عقار مميز مناسب للسكن أو الاستثمار.";
    const publisher = card.querySelector(".property-footer span")?.textContent?.replace("منشور من قبل", "").trim() || "المالك";
    const ownerPhone = card.dataset.ownerPhone || "01000000000";
    const ownerEmail = card.dataset.ownerEmail || "owner@aqari.com";
    const location = card.dataset.location || title.split("-")[1]?.trim() || "غير محدد";

    document.getElementById("modalPropertyTitle").textContent = title;
    document.getElementById("modalPropertyOperation").textContent = operation;
    document.getElementById("modalPropertyPrice").textContent = price;
    document.getElementById("modalPropertyLocation").textContent = location;
    document.getElementById("modalPropertyMeta").textContent = meta;
    document.getElementById("modalPropertyDescription").textContent = description;
    activeGallery = buildGalleryImages(image, index);
    activeGalleryIndex = 0;
    renderGallery();
    modalBuyBtn.textContent = operation === "إيجار" ? "تواصل للإيجار" : "شراء الآن";

    selectedProperty = {
      title,
      operation,
      price,
      principal: parsePrice(price),
      ownerName: publisher,
      ownerPhone,
      ownerEmail
    };

    propertyModal.show();
  }

  cards.forEach((card, index) => {
    card.addEventListener("click", () => openPropertyModal(card, index));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openPropertyModal(card, index);
      }
    });
  });

  modalGalleryPrev.addEventListener("click", () => setActiveGalleryImage(activeGalleryIndex - 1));
  modalGalleryNext.addEventListener("click", () => setActiveGalleryImage(activeGalleryIndex + 1));
  modalGalleryThumbs.addEventListener("click", (event) => {
    const thumb = event.target.closest("[data-gallery-index]");
    if (!thumb) return;
    setActiveGalleryImage(Number(thumb.dataset.galleryIndex));
  });

  modalBuyBtn.addEventListener("click", () => {
    openTransactionAfterDetails = true;
    propertyModal.hide();
  });

  detailsModalHost.addEventListener("hidden.bs.modal", () => {
    if (!openTransactionAfterDetails) return;

    document.getElementById("transactionPropertyTitle").textContent = selectedProperty.title;
    document.getElementById("transactionPropertyOperation").textContent = selectedProperty.operation;
    document.getElementById("transactionPropertyPrice").textContent = selectedProperty.price;

    const isRent = selectedProperty.operation === "إيجار";
    document.getElementById("transactionModalTitle").textContent = isRent ? "إتمام طلب الإيجار" : "إتمام عملية الشراء";
    document.getElementById("transactionSubmitBtn").textContent = isRent ? "إرسال طلب الإيجار" : "تأكيد الشراء";
    ownerNameInput.value = selectedProperty.ownerName;
    ownerPhoneInput.value = selectedProperty.ownerPhone;
    ownerEmailInput.value = selectedProperty.ownerEmail;
    buyerPaymentMethod.required = true;
    installmentAvailable.value = "no";
    installmentAvailable.disabled = isRent;
    principalAmount.value = formatCurrency(selectedProperty.principal);
    totalWithInterest.value = "";
    monthlyInstallment.value = "";
    toggleInstallmentSection();

    transactionModal.show();
    openTransactionAfterDetails = false;
  });

  installmentAvailable.addEventListener("change", toggleInstallmentSection);
  installmentDuration.addEventListener("change", updateInstallmentSummary);
  interestRate.addEventListener("input", updateInstallmentSummary);

  transactionForm.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("تم إرسال الطلب بنجاح، سيتم التواصل مع الطرفين لإتمام العملية.");
    transactionModal.hide();
    transactionForm.reset();
  });
}
