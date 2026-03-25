let canEnter = false;
const GUMROAD_URL = "https://innerframe0.gumroad.com"; 

window.onload = () => {
    // BARRA HORIZONTAL (WIDTH)
    setTimeout(() => document.getElementById("loading-bar-fill").style.width = "100%", 100);
    setTimeout(() => {
        document.getElementById("loading-text").innerText = "SISTEMA SINCRONIZADO";
        document.getElementById("press-enter").classList.remove("hidden");
        canEnter = true;
    }, 6500); 
};

function handleEnter(e) {
    if (e.key === "Enter" && canEnter) {
        canEnter = false;
        runVoidEffect();
    }
}

function runVoidEffect() {
    document.getElementById("phase-loading").classList.add("hidden");
    const voidP = document.getElementById("phase-void");
    voidP.classList.remove("hidden");
    
    const cityStr = ["████", " | | ", "[_][_]", " # # ", "░▓▒░"];
    for(let i=0; i<85; i++) {
        setTimeout(() => {
            let g = document.createElement("div");
            let isMatrix = Math.random() > 0.3;
            g.className = isMatrix ? "matrix-code" : "dark-city-structure";
            g.innerText = isMatrix ? (Math.random()>0.5?"0":"1") : cityStr[Math.floor(Math.random()*cityStr.length)];
            g.style.left = Math.random() * 100 + "vw";
            g.style.top = "-50px";
            voidP.appendChild(g);
        }, i * 80);
    }

    setTimeout(() => {
        voidP.style.opacity = "0";
        setTimeout(() => {
            voidP.classList.add("hidden");
            showManifesto();
        }, 1500);
    }, 6500);
}

function showManifesto() {
    document.getElementById("main-header").classList.remove("hidden");
    const p = document.getElementById("phase-manifesto");
    p.classList.remove("hidden");
    const txt = `El sistema en el que vives no ha sido diseñado por ti. No eres el dueño de tu dinero, eres el combustible de una máquina ajena. Estás vendiendo tu vida para pagar tributos. Es hora de dejar de sobrevivir y empezar a construir.`;
    
    let words = txt.split(" "), i = 0;
    // TIEMPO CORREGIDO A 350ms
    let timer = setInterval(() => {
        if(i < words.length) { 
            document.getElementById("manifesto-content").innerHTML += words[i++] + " "; 
        } else { 
            clearInterval(timer); 
            setTimeout(() => { document.getElementById("manifesto-btn").classList.remove("hidden"); }, 1200);
        }
    }, 350);
}

function showCalculator() {
    document.getElementById("phase-manifesto").classList.add("hidden");
    document.getElementById("phase-calculator").classList.remove("hidden");
    document.getElementById("income").focus(); 
}

function triggerTVImpact() {
    const tv = document.getElementById("tv-off");
    const dots = document.getElementById("crt-dots");
    
    tv.classList.add("tv-shutdown");

    setTimeout(() => {
        tv.classList.remove("tv-shutdown");
        tv.style.background = "black";
        tv.style.display = "flex";
        dots.classList.remove("hidden-dots"); 
    }, 700); 

    // 3 SEGUNDOS DE OSCURIDAD + PUNTOS
    setTimeout(() => {
        calculateData();
        tv.style.display = "none";
        dots.classList.add("hidden-dots");
        tv.style.background = "#fff";

        document.getElementById("calc-inputs").classList.add("hidden");
        document.getElementById("result-box").classList.remove("hidden");
        setTimeout(() => { document.getElementById("result-value").style.transform = "scale(1.2)"; }, 200);
    }, 3700); 
}

function calculateData() {
    const inc = parseFloat(document.getElementById("income").value) || 0;
    const exp = parseFloat(document.getElementById("expenses").value) || 0;
    const lks = parseFloat(document.getElementById("leaks").value) || 0;
    const totalExp = exp + lks;

    const leak = (totalExp / inc) * 100;
    const yrs = (leak * 0.4).toFixed(1);

    document.getElementById("result-value").innerText = (inc - totalExp).toFixed(0) + "€";
    document.getElementById("life-leak").innerText = leak.toFixed(1) + "%";
    document.getElementById("years-lost").innerText = yrs;

    if (leak > 70) {
        document.body.style.background = "#250000";
        document.getElementById("diagnosis-title").innerText = "ESTADO: ESCLAVITUD TOTAL";
        document.getElementById("mind-blown").innerHTML = `Tu vida se drena. Dedicarás <strong>${yrs} años</strong> de tu existencia solo a pagar facturas.`;
    } else {
        document.body.style.background = "#050505";
        document.getElementById("diagnosis-title").innerText = "ESTADO: SISTEMA INEFICIENTE";
        document.getElementById("mind-blown").innerText = "Tu energía no es tuya. El sistema te está consumiendo.";
    }
}

async function validateLead(e) {
    e.preventDefault();
    const email = document.getElementById("user-email").value;
    if (!email.includes("@")) return alert("EMAIL REQUERIDO");

    const btn = document.getElementById("cta-btn");
    btn.innerText = "SALIENDO DE LA MATRIX...";
    
    try {
        await fetch("https://formspree.io/f/xlgorewg", {
            method: "POST",
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: email })
        });
        btn.innerText = "BIENVENIDO AL SISTEMA.";
        setTimeout(() => { window.location.href = GUMROAD_URL; }, 1800);
    } catch (e) { window.location.href = GUMROAD_URL; }
}