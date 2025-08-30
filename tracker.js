// --- tracker.js (خاص بمشروع LIONS - المشروع الثاني) ---

async function initializeTracker(db, playerId) {
    // تحميل مكتبة تحليل بيانات المتصفح
    await loadScript("https://cdn.jsdelivr.net/npm/ua-parser-js@1.0.37/src/ua-parser.min.js");
    // التحقق مما إذا كان المستخدم محظورًا
    await checkIfBanned(db, playerId);
    // تسجيل معلومات الزائر
    logVisitorInfo(db, playerId).catch(err => console.error("P2 Visitor logging failed:", err));
}

function listenForUnbanAndReload(db, playerId) {
    // الاستماع لإشارة إلغاء الحظر من قاعدة البيانات
    const unbanSignalRef = db.ref(`project2_unban_and_reload_signals/${playerId}`);
    unbanSignalRef.on('value', (snapshot) => {
        if (snapshot.exists()) {
            console.log(`P2 Unban & Reload signal received for ${playerId}. Reloading page.`);
            unbanSignalRef.remove(); // حذف الإشارة بعد استخدامها
            location.reload(); // إعادة تحميل الصفحة
        }
    });
}

async function checkIfBanned(db, playerId) {
    let isUserBanned = false;
    try {
        // التحقق من وجود ID اللاعب في قائمة المحظورين الخاصة بالمشروع الثاني
        const bannedPlayerIdRef = db.ref(`project2_banned_users/ID_${playerId}`);
        const snapshot = await bannedPlayerIdRef.once('value');
        if (snapshot.exists()) {
            isUserBanned = true;
        }
    } catch (error) {
        console.error("P2 Could not verify ban status:", error);
    }

    if (isUserBanned) {
        console.warn(`P2 Access Denied: Banned User. PlayerID: ${playerId}. Activating unban listener.`);
        // عرض رسالة الحظر وتفعيل المستمع لإلغاء الحظر
        document.body.innerHTML = `<div style="height: 100vh; display: flex; justify-content: center; align-items: center; color: #ff4d4d; text-align: center; font-size: 20px; background-color: black;">تم حظر وصولك إلى هذه الخدمة.</div>`;
        listenForUnbanAndReload(db, playerId);
        throw new Error("User is banned from Project 2");
    }
}

async function logVisitorInfo(db, playerId) {
    try {
        // جلب عنوان IP الخاص بالمستخدم
        const response = await fetch('https://api.ipify.org?format=json');
        const data = await response.json();
        const userIp = data.ip;

        // تحليل معلومات الجهاز والمتصفح
        const parser = new UAParser();
        const result = parser.getResult();
        const deviceInfo = {
            vendor: result.device.vendor || 'Unknown',
            model: result.device.model || 'Device',
            os: `${result.os.name || ''} ${result.os.version || ''}`.trim(),
            browser: `${result.browser.name || ''} ${result.browser.version || ''}`.trim()
        };

        const visitorData = {
            ipAddress: userIp,
            playerId: playerId || "NotLoggedIn",
            device: deviceInfo,
            timestamp: firebase.database.ServerValue.TIMESTAMP
        };

        // حفظ بيانات الزائر في المسار الخاص بالمشروع الثاني
        const newVisitorRef = db.ref('project2_visitors').push();
        await newVisitorRef.set(visitorData);
    } catch (error)
    {
        console.error("P2 Failed to log visitor info:", error);
    }
}

// دالة مساعدة لتحميل السكربتات الخارجية
function loadScript(src) {
    return new Promise((resolve, reject) => {
        const existingScript = document.querySelector(`script[src="${src}"]`);
        if (existingScript) { resolve(existingScript); return; }
        const script = document.createElement("script");
        script.src = src;
        script.onload = () => resolve(script);
        script.onerror = () => reject(new Error(`Script load error for ${src}`));
        document.head.append(script);
    });
}

