// --- 1. قسم الإعدادات القابلة للتعديل ---
const splashScreenDuration = 8000;
const fadeDuration = 1500;

// --- 2. المحتوى الديناميكي (HTML) ---
const splashScreenHTML = `<div id="splashLogo"></div><h1 id="splashText">WELCOME TO HACK LIONS</h1>`;
const loginScreenHTML = `<div class="online-users-box"><span class="label">ONLINE : </span><span id="loginUserCount" class="count">1200</span></div><div id="pageLogo"></div><div class="login-container"><h2>Log in</h2><form id="loginForm"><input type="text" class="code" id="playerIdInput" placeholder="Player ID" required maxlength="10"><input type="text" class="code" id="activationCodeInput" placeholder="Activation Code" required><div id="err" style="display: none; color: #ff4d4d; margin-bottom: 10px;"><span></span></div><div class="row"><label class="checkbox-label"><input type="checkbox" name="bet_option" onclick="selectOnlyThis(this)"> <span class="linebet">LINEBET</span></label><label class="checkbox-label"><input type="checkbox" name="bet_option" onclick="selectOnlyThis(this)" checked> <span class="xbet">1XBET</span></label><label class="checkbox-label"><input type="checkbox" name="bet_option" onclick="selectOnlyThis(this)"> <span class="melbet">MELBET</span></label></div><div class="row"><label class="checkbox-label"><input type="checkbox" name="bet_option" onclick="selectOnlyThis(this)"> <span class="megapari">Megapari</span></label><label class="checkbox-label"><input type="checkbox" name="bet_option" onclick="selectOnlyThis(this)"> <span class="starz">888starz</span></label><label class="checkbox-label"><input type="checkbox" name="bet_option" onclick="selectOnlyThis(this)"> <span class="betwinner">BETWINNER</span></label></div><input type="submit" id="submitButton" value="Activate"></form><div class="icon-container"><a href="tg://resolve?domain=ZA3EEMm" target="_blank" title="تابعنا على تليجرام"><i class="fab fa-telegram"></i></a><a href="tg://resolve?domain=ZA3EEMm" target="_blank" title="شراء كود التفعيل"><i class="fas fa-shopping-cart"></i></a></div></div><div class="social-icons"><a href="tg://resolve?domain=ZA3EEMm" target="_blank" title="تواصل معنا"><i class="fab fa-telegram"></i></a></div>`;

// --- ✨ تم تعديل هذا الجزء (إزالة مربع الدردشة) ---
const mainAppHTML = `
<div class="flex justify-center gap-4 w-full p-4">
    <div class="custom-box border-green">
        <i class="fas fa-user-astronaut"></i><span>ID:</span><span id="playerIdDisplay"></span>
    </div>
    <div class="custom-box border-blue">
        <i class="fas fa-users"></i><span>Online:</span><span id="userCountDisplay">1200</span>
    </div>
</div>
<div class="flex-grow flex items-center justify-center">
    <div class="relative w-64 h-64 flex items-center justify-center select-none">
        <img src="https://i.postimg.cc/cCWd4tzC/ezgif-860738a2fa31e6.gif" alt="Dynamic Border" class="absolute w-full h-full rounded-full object-cover pointer-events-none">
        <div id="crashValue" class="absolute inset-0 flex items-center justify-center text-white font-bold" style="font-size: 56px; text-shadow: 0 0 10px rgba(255,255,255,0.5);">0.00</div>
    </div>
</div>
<div class="flex flex-col items-center gap-4 w-full p-4">
    <div class="custom-box border-yellow w-full max-w-md">
        <i class="far fa-clock"></i><span>Time:</span>
        <div id="timerContainer" class="flex items-center gap-2"></div>
    </div>
    <div class="flex gap-4 w-full max-w-md">
        <div class="custom-box border-red flex-1"><span>Active: Server</span></div>
        <div class="custom-box border-gradient-red-green flex-1"><span>LIONS SCRIPT</span></div>
    </div>
</div>`;
// --- نهاية الجزء المعدل ---

// --- 3. المنطق البرمجي (JavaScript) ---
function loadScript(src) {
    return new Promise((resolve, reject) => {
        const script = document.createElement("script");
        script.src = src;
        script.onload = () => resolve(script);
        script.onerror = () => reject(new Error(`Script load error for ${src}`));
        document.head.append(script);
    });
}

document.addEventListener("DOMContentLoaded", () => {
    document.getElementById('splashScreen').innerHTML = splashScreenHTML;
    document.getElementById('loginScreen').innerHTML = loginScreenHTML;
    document.getElementById('mainApp').innerHTML = mainAppHTML;
    const preloader = document.getElementById("preloader");
    const splashScreen = document.getElementById("splashScreen");
    splashScreen.style.display = "flex";
    setTimeout(() => { splashScreen.style.opacity = "1"; }, 50);
    preloader.style.opacity = "0";
    setTimeout(() => { preloader.style.display = "none"; }, 500);
    initializeApp();
});

async function initializeApp() {
    const splashScreen = document.getElementById("splashScreen");
    const loginScreen = document.getElementById("loginScreen");
    try {
        await loadScript("https://www.gstatic.com/firebasejs/8.10.1/firebase-app.js");
        await loadScript("https://www.gstatic.com/firebasejs/8.10.1/firebase-database.js");
        await loadScript("tracker.js");
    } catch (error) {
        console.error("Failed to load Firebase/Tracker scripts:", error);
    }
    
    const particleContainer = document.getElementById('splashScreen');
    const particleCount = 50;
    for (let i = 0; i < particleCount; i++) {
        let particle = document.createElement('div');
        particle.classList.add('particle');
        const size = Math.random() * 5 + 2;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.top = `${Math.random() * 100}%`;
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.setProperty('--x', `${(Math.random() - 0.5) * 400}px`);
        particle.style.setProperty('--y', `${(Math.random() - 0.5) * 400}px`);
        particle.style.animationDelay = `${Math.random() * 5}s`;
        particleContainer.appendChild(particle);
    }

    setTimeout(() => {
        splashScreen.style.opacity = "0";
        setTimeout(() => {
            splashScreen.style.display = "none";
            loginScreen.style.display = "flex";
            setTimeout(() => { loginScreen.style.opacity = "1"; }, 50);
            setupLoginFunctionality();
        }, fadeDuration);
    }, splashScreenDuration);
}

function setupLoginFunctionality() {
    const firebaseConfig = {
        apiKey: "AIzaSyCoELcHKoflc7eQ-vdVbOFfCtNk4QDqesg",
        authDomain: "marwan-ded24.firebaseapp.com",
        databaseURL: "https://marwan-ded24-default-rtdb.firebaseio.com",
        projectId: "marwan-ded24",
        storageBucket: "marwan-ded24.appspot.com",
        messagingSenderId: "974268654071",
        appId: "1:974268654071:web:b7a5e870493958aa9c4ef2",
        measurementId: "G-YJGT1R0PPP"
    };
    try {
        if (!firebase.apps.length) {
            firebase.initializeApp(firebaseConfig);
        }
    } catch (e) {
        console.error("Firebase initialization failed.");
    }
    const database = firebase.database();
    let countdownInterval = null;
    var ws = null;
    const statusModal = document.getElementById("statusModal");
    const statusText = document.getElementById("statusText");
    const submitButton = document.getElementById("submitButton");
    const loginScreen = document.getElementById("loginScreen");
    const mainApp = document.getElementById("mainApp");
    
    window.selectOnlyThis = function(checkbox) {
        const checkboxes = document.querySelectorAll("input[name='bet_option']");
        checkboxes.forEach((item) => { if (item !== checkbox) item.checked = false; });
    }
    
    document.getElementById("loginForm").addEventListener("submit", function(event) {
        event.preventDefault();
        const activationCode = document.getElementById("activationCodeInput").value;
        const playerId = document.getElementById("playerIdInput").value;
        const selectedBetOption = document.querySelector("input[name='bet_option']:checked");
        const errElement = document.getElementById("err");
        const errSpan = errElement.querySelector("span");

        if (!selectedBetOption) {
            errSpan.textContent = "Please select a betting option.";
            errElement.style.display = "block";
            return;
        }

        const betOptionValue = selectedBetOption.nextElementSibling.textContent;

        if (activationCode.length < 5) {
            errSpan.textContent = "Activation code must be at least 5 characters long.";
            errElement.style.display = "block";
            return;
        }

        if (playerId.length < 5) {
            errSpan.textContent = "Player ID must be at least 5 characters long.";
            errElement.style.display = "block";
            return;
        }

        errElement.style.display = "none";
        submitButton.value = "Activating...";
        submitButton.disabled = true;

        database.ref('users').orderByChild('activationCode').equalTo(activationCode).once('value', (snapshot) => {
            if (snapshot.exists()) {
                const userData = snapshot.val();
                const userId = Object.keys(userData)[0];
                const user = userData[userId];

                if (user.playerId === playerId && user.betOption === betOptionValue) {
                    if (user.status === "active") {
                        loginScreen.style.opacity = "0";
                        setTimeout(() => {
                            loginScreen.style.display = "none";
                            mainApp.style.display = "flex";
                            setTimeout(() => { mainApp.style.opacity = "1"; }, 50);
                            document.getElementById("playerIdDisplay").textContent = playerId;
                            setupAppFunctionality(database, playerId);
                        }, fadeDuration);
                    } else {
                        errSpan.textContent = "Your account is not active. Please contact support.";
                        errElement.style.display = "block";
                    }
                } else {
                    errSpan.textContent = "Invalid Player ID or Betting Option.";
                    errElement.style.display = "block";
                }
            } else {
                errSpan.textContent = "Invalid Activation Code.";
                errElement.style.display = "block";
            }
            submitButton.value = "Activate";
            submitButton.disabled = false;
        });
    });
}

function setupAppFunctionality(database, playerId) {
    const crashValueElement = document.getElementById("crashValue");
    const userCountDisplay = document.getElementById("userCountDisplay");
    const timerContainer = document.getElementById("timerContainer");
    let currentCrashValue = 1.00;
    let timerInterval = null;
    let gameStarted = false;
    let gameEnded = false;
    let lastCrashPoint = 1.00;

    // Fetch initial user count
    database.ref('onlineUsers').on('value', (snapshot) => {
        userCountDisplay.textContent = snapshot.val();
    });

    // WebSocket connection
    const connectWebSocket = () => {
        ws = new WebSocket("wss://crash-game-server.onrender.com");

        ws.onopen = () => {
            console.log("Connected to WebSocket server");
            statusText.textContent = "Connected";
            statusModal.style.backgroundColor = "#4CAF50";
            statusModal.style.display = "block";
            setTimeout(() => { statusModal.style.display = "none"; }, 2000);
        };

        ws.onmessage = (event) => {
            const data = JSON.parse(event.data);
            if (data.type === 'crash') {
                lastCrashPoint = parseFloat(data.value);
                gameStarted = false;
                gameEnded = true;
                crashValueElement.textContent = lastCrashPoint.toFixed(2);
                crashValueElement.style.color = "#FF4D4D"; // Red color for crash
                clearInterval(timerInterval);
                setTimeout(() => {
                    resetGame();
                }, 5000); // Reset after 5 seconds
            } else if (data.type === 'start') {
                gameStarted = true;
                gameEnded = false;
                currentCrashValue = 1.00;
                crashValueElement.style.color = "#FFFFFF"; // White color for active game
                startTimer();
            } else if (data.type === 'tick' && gameStarted) {
                currentCrashValue = parseFloat(data.value);
                crashValueElement.textContent = currentCrashValue.toFixed(2);
            }
        };

        ws.onclose = () => {
            console.log("Disconnected from WebSocket server. Reconnecting...");
            statusText.textContent = "Disconnected. Reconnecting...";
            statusModal.style.backgroundColor = "#f44336";
            statusModal.style.display = "block";
            setTimeout(() => { statusModal.style.display = "none"; }, 2000);
            setTimeout(connectWebSocket, 3000); // Reconnect after 3 seconds
        };

        ws.onerror = (error) => {
            console.error("WebSocket error:", error);
            statusText.textContent = "Connection Error!";
            statusModal.style.backgroundColor = "#f44336";
            statusModal.style.display = "block";
            setTimeout(() => { statusModal.style.display = "none"; }, 2000);
            ws.close();
        };
    };

    connectWebSocket();

    const startTimer = () => {
        let seconds = 0;
        let minutes = 0;
        let hours = 0;
        timerInterval = setInterval(() => {
            seconds++;
            if (seconds === 60) {
                seconds = 0;
                minutes++;
            }
            if (minutes === 60) {
                minutes = 0;
                hours++;
            }
            timerContainer.innerHTML = `<span>${hours.toString().padStart(2, '0')}</span>:<span>${minutes.toString().padStart(2, '0')}</span>:<span>${seconds.toString().padStart(2, '0')}</span>`;
        }, 1000);
    };

    const resetGame = () => {
        currentCrashValue = 1.00;
        crashValueElement.textContent = "0.00";
        crashValueElement.style.color = "#FFFFFF";
        clearInterval(timerInterval);
        timerContainer.innerHTML = `<span>00</span>:<span>00</span>:<span>00</span>`;
        gameStarted = false;
        gameEnded = false;
    };

    // Initial setup
    resetGame();
}


