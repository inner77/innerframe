let shadowCanEnter = false;
const GUMROAD_URL = "https://innerframe0.gumroad.com/";
const BREVO_URL = "https://9c17414f.sibforms.com/serve/MUIFANXGvB-7__hSRUB9xf7mK2uDXCdUA5i3M1yUAfDqwLt9meznMOAHgPi9eai1XNwhlcArsd2dPrLa0y-FfU4UViIBotxxeTu1PJNkcnHflfx2LmOPkcjrTb12rSSQ--OglazYsEFJb98z-26Nj_v2N00qkuT2HOnieImGc4RSvq-D0NTNzwaK33mYdna7OxsUPMdmBM2ig9_O6g==";

// 1. SECUENCIA DE CARGA (7.2s)
window.onload = () => {
    setTimeout(() => { document.getElementById("loading-bar-fill").style.width = "100%"; }, 100);
    setTimeout(() => {
        document.getElementById("loading-text").innerText = "SISTEMA_OPERATIVO_LISTO";
        document.getElementById("press-enter").classList.remove("hidden");
        shadowCanEnter = true;
    }, 7200);
};

function handleEnter(e) { if (e.key === "Enter" && shadowCanEnter) startSystem(); }
function handleTap() { if (shadowCanEnter) startSystem(); }

// 2. LLUVIA MATRIX REAL (Canvas)
function startSystem() {
    shadowCanEnter = false;
    document.getElementById("phase-loading").classList.add("hidden");
    const voidP = document.getElementById("phase-void");
    voidP.classList.remove("hidden");

    const canvas = document.getElementById("matrix-canvas");
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const letters = "0101010101010101ABCDEFGHIJKLMNOPQRSTUVWXYZ@#$%&*";
    const fontSize = 16;
    const columns = canvas.width / fontSize;
    const drops = Array(Math.floor(columns)).fill(1);

    function drawMatrix() {
        ctx.fillStyle = "rgba(0, 0, 0, 0.05)";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = "#0f0";
        ctx.font = fontSize + "px monospace";
        for (let i = 0; i < drops.length; i++) {
            const text = letters.charAt(Math.floor(Math.random() * letters.length));
            ctx.fillText(text, i * fontSize, drops[i] * fontSize);
            if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) drops[i] = 0;
            drops[i]++;
        }
    }
    let matrixInterval = setInterval(drawMatrix, 33);

    setTimeout(() => {
        clearInterval(matrixInterval);
        voidP.style.opacity = "0";
        setTimeout(() => {
            voidP.classList.add("hidden");
            showManifesto();
        }, 1000);
    }, 7000);
}

// 3. MANIFIESTO LENTO (250ms)
function showManifesto() {
    document.getElementById("main-header").classList.remove("hidden");
    const p = document.getElementById("phase-manifesto");
    p.classList.remove("hidden");
    const txt = "No eres el dueño de tu dinero, eres el combustible de una máquina ajena. Estás vendiendo tu vida para pagar tributos. Tu sistema tiene fugas y te estás desangrando. El tiempo es el único activo no renovable.";
    let words = txt.split(" "), i = 0;
    const content = document.getElementById("manifesto-content");
    content.innerHTML = "";
    
    let timer = setInterval(() => {
        if(i < words.length) {
            content.innerHTML += words[i++] + " ";
        } else {
            clearInterval(timer);
            document.getElementById("manifesto-btn").classList.remove("hidden");
        }
    }, 400); 
}

function showCalculator() {
    document.getElementById("phase-manifesto").classList.add("hidden");
    document.getElementById("phase-calculator").classList.remove("hidden");
}

// 4. DIAGNÓSTICO ESTRUCTURAL (5 Segundos de tensión)
function preImpactSequence() {
    const btn = document.getElementById("calc-trigger-btn");
    btn.disabled = true;
    let dots = 0;
    
    let loadingTimer = setInterval(() => {
        dots++;
        btn.innerText = "CALCULANDO DAÑO ESTRUCTURAL" + ".".repeat(dots % 4);
    }, 500);

    setTimeout(() => {
        clearInterval(loadingTimer);
        const tv = document.getElementById("tv-off");
        tv.classList.add("tv-shutdown");
        setTimeout(() => {
            tv.classList.remove("tv-shutdown");
            tv.style.display = "none";
            document.getElementById("calc-inputs").classList.add("hidden");
            document.getElementById("result-box").classList.remove("hidden");
            calculateData();
        }, 800);
    }, 5000); 
}

function calculateData() {
    const inc = parseFloat(document.getElementById("income").value) || 1;
    const exp = parseFloat(document.getElementById("expenses").value) || 0;
    const lks = parseFloat(document.getElementById("leaks").value) || 0;
    
    const totalExp = exp + lks;
    const leakPct = (totalExp / inc) * 100;
    
    // Cálculo de horas: Proporción de tus gastos sobre tus ingresos aplicada a 160h laborales
    const hoursLost = ((totalExp / inc) * 160).toFixed(0); 
    const years = (leakPct * 0.45).toFixed(1);

    document.getElementById("result-value").innerText = (inc - totalExp).toFixed(0) + "€";
    document.getElementById("life-leak").innerText = leakPct.toFixed(1) + "%";
    document.getElementById("hours-lost").innerText = hoursLost + "h";
    document.getElementById("years-lost").innerText = years + " AÑOS";

    if (leakPct > 70) {
        document.body.classList.add("critical-state");
        document.getElementById("years-lost-card").classList.add("critical-border");
    }
}

// 5. REGISTRO INVISIBLE + TICK + GUMROAD
function validateAndSubmit(e) {
    e.preventDefault();
    const email = document.getElementById("user-email").value;
    if(!email.includes("@")) return alert("ERROR: IDENTIFICACIÓN REQUERIDA");

    const btn = document.getElementById("submit-btn");
    btn.disabled = true;
    btn.innerText = "SINCRO_EN_CURSO...";

    // Enviar a través del iframe oculto en el HTML
    const form = document.createElement('form');
    form.method = 'POST';
    form.action = BREVO_URL;
    form.target = "hidden_iframe"; 
    
    const inp = document.createElement('input');
    inp.name = 'EMAIL'; 
    inp.value = email; 
    form.appendChild(inp);
    
    document.body.appendChild(form);
    form.submit();

    // Feedback visual y redirección
    setTimeout(() => {
        document.getElementById("form-content").classList.add("hidden");
        document.getElementById("brevo-status").classList.remove("hidden");
        
        setTimeout(() => {
            window.location.href = GUMROAD_URL;
        }, 2000);
    }, 1500);
}