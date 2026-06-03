/* ===========================
   DARK MODE
=========================== */

const darkModeBtn = document.getElementById("darkModeBtn");

darkModeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark-mode");

    if(document.body.classList.contains("dark-mode")){
        darkModeBtn.innerHTML = "☀️";
        localStorage.setItem("theme","dark");
    }else{
        darkModeBtn.innerHTML = "🌙";
        localStorage.setItem("theme","light");
    }

});

window.addEventListener("load",()=>{

    const savedTheme = localStorage.getItem("theme");

    if(savedTheme === "dark"){
        document.body.classList.add("dark-mode");
        darkModeBtn.innerHTML = "☀️";
    }

});


/* ===========================
   MODULO CALCULATOR
=========================== */

function hitungModulo(){

    let num = parseInt(
        document.getElementById("num").value
    );

    let mod = parseInt(
        document.getElementById("mod").value
    );

    if(isNaN(num) || isNaN(mod) || mod === 0){

        document.getElementById("modResult").innerHTML =
        `
        <span class="text-danger">
            Masukkan nilai yang valid.
        </span>
        `;

        return;
    }

    let hasil = num % mod;

    document.getElementById("modResult").innerHTML =
    `
    <strong>Hasil:</strong><br>
    ${num} mod ${mod} = ${hasil}
    <br><br>
    ${num} ≡ ${hasil} (mod ${mod})
    `;
}


/* ===========================
   MODULAR INVERSE
=========================== */

function modInverse(a,m){

    a = ((a % m) + m) % m;

    for(let x = 1; x < m; x++){

        if((a * x) % m === 1){
            return x;
        }

    }

    return -1;
}


/* ===========================
   CRT SOLVER
=========================== */

function solveCRT(){

    let a1 = parseInt(document.getElementById("a1").value);
    let m1 = parseInt(document.getElementById("m1").value);

    let a2 = parseInt(document.getElementById("a2").value);
    let m2 = parseInt(document.getElementById("m2").value);

    let a3 = parseInt(document.getElementById("a3").value);
    let m3 = parseInt(document.getElementById("m3").value);

    if(
        isNaN(a1)||isNaN(m1)||
        isNaN(a2)||isNaN(m2)||
        isNaN(a3)||isNaN(m3)
    ){

        document.getElementById("crtResult").innerHTML =
        "Lengkapi semua input.";

        return;
    }

    let M = m1 * m2 * m3;

    let M1 = M / m1;
    let M2 = M / m2;
    let M3 = M / m3;

    let y1 = modInverse(M1,m1);
    let y2 = modInverse(M2,m2);
    let y3 = modInverse(M3,m3);

    if(y1 === -1 || y2 === -1 || y3 === -1){

        document.getElementById("crtResult").innerHTML =
        `
        CRT tidak dapat dihitung.

        Pastikan modulus saling relatif prima.
        `;

        return;
    }

    let x =
        (a1 * M1 * y1) +
        (a2 * M2 * y2) +
        (a3 * M3 * y3);

    let solusi =
        ((x % M) + M) % M;

    document.getElementById("crtResult").innerHTML =

`
LANGKAH 1
M = m1 × m2 × m3

M = ${m1} × ${m2} × ${m3}
M = ${M}


LANGKAH 2
M1 = ${M1}
M2 = ${M2}
M3 = ${M3}


LANGKAH 3
y1 = ${y1}
y2 = ${y2}
y3 = ${y3}


LANGKAH 4
x = (a1×M1×y1)
  + (a2×M2×y2)
  + (a3×M3×y3)

x = ${x}


HASIL AKHIR

x ≡ ${solusi} (mod ${M})
`;

}


/* ===========================
   QUIZ
=========================== */

function cekJawaban(){

    let jawaban = parseInt(
        document.getElementById("jawaban").value
    );

    const hasilQuiz =
    document.getElementById("hasilQuiz");

    if(jawaban === 23){

        hasilQuiz.innerHTML =
        `
        <span class="text-success">
        ✅ Jawaban Benar!
        </span>
        `;

        document
        .getElementById("quizCheck")
        .checked = true;

        simpanProgress();

    }else{

        hasilQuiz.innerHTML =
        `
        <span class="text-danger">
        ❌ Jawaban Salah.
        </span>

        <br>

        Solusi terkecil adalah:

        <strong>23</strong>
        `;
    }

}


/* ===========================
   PROGRESS LOCAL STORAGE
=========================== */

const progressChecks =
document.querySelectorAll(".progress-check");

function simpanProgress(){

    progressChecks.forEach(check=>{

        localStorage.setItem(
            check.id,
            check.checked
        );

    });

}

function loadProgress(){

    progressChecks.forEach(check=>{

        const saved =
        localStorage.getItem(check.id);

        if(saved === "true"){
            check.checked = true;
        }

        check.addEventListener(
            "change",
            simpanProgress
        );

    });

}

loadProgress();


/* ===========================
   AUTO MARK MATERI
=========================== */

window.addEventListener("scroll",()=>{

    const materiSection =
    document.getElementById("materi");

    const position =
    materiSection.getBoundingClientRect();

    if(position.top < 200){

        const materiCheck =
        document.getElementById("materiCheck");

        materiCheck.checked = true;

        simpanProgress();
    }

});


/* ===========================
   AUTO MARK CRT
=========================== */

document.addEventListener("click",(e)=>{

    if(
        e.target.innerText ===
        "Cari Solusi"
    ){

        const crtCheck =
        document.getElementById("crtCheck");

        crtCheck.checked = true;

        simpanProgress();
    }

});


/* ===========================
   WELCOME MESSAGE
=========================== */

window.onload = () => {

    console.log(
        "setiaTHIS.zeniTH berhasil dimuat"
    );

};