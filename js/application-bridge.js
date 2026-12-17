/* Shared, privacy-conscious bridge from Cal.com booking to confirmed Firestore application. */
(() => {
  "use strict";
  const KEY = "vertex.pendingInterview.v1";
  const TTL = 24 * 60 * 60 * 1000;
  const URLS = [
    "https://europe-west1-vertex-ai-1618.cloudfunctions.net/createVertexContributor",
    "https://createvertexcontributor-o5h7dmtija-ew.a.run.app/"
  ];
  const messages = {
    tr: {
      missing: "Mülakat randevusu oluştu ancak rezervasyon kimliği veya tarihi alınamadı. Başvurunuz henüz kaydedilmedi. Sayfayı kapatmadan destek ekibine bildirin.",
      failure: "Başvurunuz Vertex Konsol'a kaydedilemedi. Sistem otomatik yeniden denedi; gerekirse aşağıdaki 'Kaydı Tekrar Dene' seçeneğini kullanın.",
      conflict: "Bu başvuru kaydı farklı bir e-posta ile ilişkilendirilmiş. Lütfen Vertex ekibiyle iletişime geçin.",
      confirm: "Başvuru kaydı henüz doğrulanmadı.",
      retry: "Kaydı Tekrar Dene",
      guardian: "Veli e-postası henüz gönderilemedi. Bu sayfayı açık tutup kaydı tekrar deneyin.",
      guardianExpired: "Veli bağlantısının süresi doldu. Yeni bağlantı için Vertex ile iletişime geçin.",
      guardianRequired: "Velinin adını, soyadını ve senden farklı bir e-posta adresini gir.",
      minimumAge: "Başvurmak için 14 yaşını doldurmuş olmalısın."
    },
    en: {
      missing: "The interview was booked, but its ID or time was not received. Your application has not been saved. Please contact support without closing this page.",
      failure: "Your application was not saved to Vertex Console. Automatic retries were attempted; use Retry Saving below if needed.",
      conflict: "This booking is already associated with another email. Please contact the Vertex team.",
      confirm: "Application storage could not be confirmed.",
      retry: "Retry Saving",
      guardian: "The guardian email could not be sent yet. Keep this page open and retry.",
      guardianExpired: "The guardian link expired. Contact Vertex for a new link.",
      guardianRequired: "Enter your guardian’s full name and a different email address.",
      minimumAge: "You must be at least 14 years old to apply."
    }
  };
  const t = () => messages[document.documentElement.lang] || messages.en;

  function extract(raw) {
    const pending = [raw], visited = new Set();
    let uid = null, startTime = null;
    for (let i = 0; i < pending.length && i < 24; i++) {
      const item = pending[i];
      if (!item || typeof item !== "object" || visited.has(item)) continue;
      visited.add(item);
      const candidateUid = item.uid ?? item.bookingUid ?? item.booking_uid ?? item.id;
      const candidateTime = item.startTime ?? item.start ?? item.bookingStartTime ?? item.date;
      if (candidateUid != null && candidateTime != null && Number.isFinite(Date.parse(candidateTime))) {
        return { uid: String(candidateUid), startTime: new Date(candidateTime).toISOString() };
      }
      if (uid == null && candidateUid != null) uid = String(candidateUid);
      if (startTime == null && candidateTime != null && Number.isFinite(Date.parse(candidateTime))) startTime = new Date(candidateTime).toISOString();
      for (const key of ["detail", "data", "booking", "payload", "event"]) {
        if (item[key] && typeof item[key] === "object") pending.push(item[key]);
      }
    }
    return { uid, startTime };
  }

  function remember(booking) {
    if (!booking?.uid || !booking?.startTime) return;
    try { sessionStorage.setItem(KEY, JSON.stringify({ booking, storedAt: Date.now() })); } catch {}
  }
  function restore() {
    try {
      const value = JSON.parse(sessionStorage.getItem(KEY));
      if (Date.now() - value.storedAt > TTL || value.storedAt > Date.now()) { forget(); return null; }
      const info = extract(value.booking);
      return info.uid && info.startTime ? info : null;
    } catch { return null; }
  }
  function forget() {
    try { sessionStorage.removeItem(KEY); } catch {}
  }

  let client;
  async function initCheck(){
    const response=await fetch('/join-app-check.json',{cache:'no-store'});
    if(!response.ok) throw Error();
    const {firebase,siteKey}=await response.json();
    if(!firebase?.appId||!firebase.apiKey||!siteKey) throw Error();
    const [{initializeApp},{initializeAppCheck,ReCaptchaEnterpriseProvider,getToken}]=await Promise.all([
      import('https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js'),
      import('https://www.gstatic.com/firebasejs/11.10.0/firebase-app-check.js')
    ]);
    const check=initializeAppCheck(initializeApp(firebase,'vertex-join'),{
      provider:new ReCaptchaEnterpriseProvider(siteKey),isTokenAutoRefreshEnabled:true
    });
    return async()=> (await getToken(check)).token;
  }
  async function submit(data) {
    let token;
    try {
      client ||= initCheck();
      token=await (await client)();
      if(!token) throw Error();
    } catch {
      client=undefined;
      throw Object.assign(Error('Verification failed'),{code:'attestation-required',status:403});
    }
    data={...data};
    for(const key of ['terms','contract','doctrine']){
      if(document.getElementById(key+'Check')?.checked!==true) throw Object.assign(Error('Consent required'),{status:400});
      data[key+'Accepted']=true;
    }
    // Cal.com emits the booking event; the browser persists immediately and
    // retries temporary transport errors without making the applicant click again.
    // The backend uses the booking UID as an idempotency key.
    let lastError;
    const retryable = error => !error?.status || [408, 429, 500, 502, 503, 504].includes(error.status);
    for (let attempt = 0; attempt < 3; attempt++) {
      for (let i = 0; i < URLS.length; i++) {
        let response;
        try {
          response = await fetch(URLS[i], {
            method: "POST",
            headers: { "X-Firebase-AppCheck": token, "Content-Type": "application/json" },
            body: JSON.stringify(data),
            signal: AbortSignal.timeout(20000),
            credentials: "omit"
          });
        } catch (error) {
          lastError = error;
          // The second host is a fallback for transport failures.
          continue;
        }
        let result;
        try { result = await response.json(); } catch { result = null; }
        if (response.ok && result?.success === true && typeof result.id === "string" && result.id.length) {
          if (data.guardianEmail && !["pending","approved","declined"].includes(result.guardianConsentStatus)) {
            throw Object.assign(new Error("Guardian email not confirmed"),{status:503,code:"guardian-delivery-pending"});
          }
          return result;
        }
        lastError = Object.assign(new Error("Application storage not confirmed"), { status: response.status, code: result?.code });
        if (![404, 408, 429, 500, 502, 503, 504].includes(response.status)) throw lastError;
      }
      if (!retryable(lastError) || attempt === 2) break;
      await new Promise(resolve => setTimeout(resolve, attempt === 0 ? 1500 : 4000));
    }
    throw lastError || new Error("Application storage not confirmed");
  }

  function report(error, statusBox, onRetry) {
    const feedback = {
      "guardian-delivery-pending":"guardian", "guardian-delivery-failed":"guardian",
      "guardian-expired":"guardianExpired", "guardian-required":"guardianRequired",
      "under-minimum-age":"minimumAge"
    };
    const messagesByCode={
      'duplicate-application':['Bu e-posta ile bir başvuru zaten var.','An application already exists for this email.'],
      'attestation-required':['Güvenlik doğrulaması tamamlanamadı. Lütfen tekrar dene.','Verification failed. Please retry.'],
      'booking-required':['Takvimi tekrar açıp randevu seç.','Reopen the calendar and choose an interview.'],
      'invalid-booking':['Mülakat saatini ve rezervasyondaki e-postanı kontrol et.','Check the interview time and booking email.']
    };
    const message = messagesByCode[error?.code]?.[document.documentElement.lang==='tr'?0:1] || t()[feedback[error?.code]] || (error?.status === 409 ? t().conflict : t().failure);
    console.error("[APPLICATION] Persistence not confirmed", { status: error?.status || null, kind: error?.name || "error" });
    if (!statusBox) { alert(message); return; }
    statusBox.className = "interview-status-box";
    statusBox.style.display = "flex";
    statusBox.replaceChildren();
    const content = document.createElement("div");
    content.className = "status-content";
    const heading = document.createElement("strong");
    heading.textContent = t().confirm;
    const detail = document.createElement("span");
    detail.textContent = message;
    content.append(heading, detail);
    statusBox.append(content);
    // Only an error state offers manual recovery; never a second submit step.
    const retrySubmission = typeof onRetry === "function" ? onRetry : () => {
      const form = document.getElementById("joinForm");
      const submitter = document.getElementById("submitBtn");
      if (form && submitter && !submitter.disabled) form.requestSubmit(submitter);
    };
    if (error?.status !== 409 && error?.status !== 400 && error?.status !== 403 && error?.status !== 410) {
      const retry = document.createElement("button");
      retry.type = "button";
      retry.className = "btn btn-primary join-submit-btn";
      retry.textContent = t().retry;
      retry.addEventListener("click", () => {
        retry.disabled = true;
        retrySubmission();
      });
      statusBox.append(retry);
    }
    statusBox.setAttribute("role", "alert");
  }
  function missing(statusBox) {
    if (!statusBox) return;
    statusBox.style.display = "flex";
    statusBox.className = "interview-status-box";
    statusBox.replaceChildren();
    const text = document.createElement("span");
    text.textContent = t().missing;
    statusBox.append(text);
    statusBox.setAttribute("role", "alert");
  }
  window.VertexApplication = { extract, submit, remember, restore, forget, report, missing };
})();