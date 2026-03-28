const questions = [
    {
        q: "Apakah kamu tetap memilih untuk memperkokoh pondasi hubungan kita meski badai dari luar (tantangan restu) tak kunjung reda?",
        yes: "Kamu adalah pejuang yang gigih; bagimu cinta adalah komitmen untuk bertahan di dalam badai, bukan hanya saat cuaca cerah.",
        no: "Kamu adalah sosok diplomatik; kamu percaya bahwa kedamaian eksternal adalah kunci utama sebelum melangkah lebih jauh."
    },
    {
        q: "Apakah kamu merasa restu orang tua hanyalah 'cahaya tambahan' dan bukan syarat mutlak untuk kita tetap bahagia bersama?",
        yes: "Kemandirian emosionalmu kuat; kamu percaya kebahagiaan kita dibangun oleh kita sendiri, sementara dukungan orang lain adalah bonus.",
        no: "Kamu sangat menghargai harmoni keluarga; bagimu, restu adalah fondasi penting yang memberikan ketenangan batin dalam hubungan."
    },
    {
        q: "Jika harus menunggu lebih lama, apakah ketakutan terbesarmu adalah kehilangan semangat untuk bertahan di sampingku?",
        yes: "Kehadiran emosional adalah segalanya bagimu; selama api semangat itu ada, waktu bukanlah halangan yang berarti.",
        no: "Kamu menghargai efisiensi hidup; kamu ingin memastikan bahwa setiap detik yang kita habiskan memiliki arah yang jelas dan pasti."
    },
    {
        q: "Apakah kamu percaya ada 'jalan ketiga' yang bisa menyelamatkan hubungan kita tanpa harus menyakiti hati orang tua sepenuhnya?",
        yes: "Kamu adalah orang yang optimis dan bijaksana; kamu tidak terjebak dalam dikotomi 'hitam-putih' dan selalu mencari solusi kreatif.",
        no: "Kamu adalah orang yang realistis; kamu sadar bahwa dalam perjuangan besar, terkadang ada pilihan sulit yang harus diambil."
    }
];

let currentIndex = 0;
let answers = [];
let savedFeeling = "";
const myPhoneNumber = "6285379504992"; // GANTI DENGAN NOMOR WA ANDA (Contoh: 628123456789)

const questionText = document.getElementById('question-text');
const progress = document.getElementById('progress');
const questionCard = document.getElementById('question-card');
const resultCard = document.getElementById('result-card');
const resultContent = document.getElementById('result-content');

function showQuestion() {
    if (currentIndex < questions.length) {
        questionText.innerText = questions[currentIndex].q;
        progress.style.width = `${((currentIndex) / questions.length) * 100}%`;
    } else {
        showResult();
    }
}

function handleAnswer(isYes) {
    const feedback = isYes ? questions[currentIndex].yes : questions[currentIndex].no;
    answers.push(feedback);
    currentIndex++;
    
    questionCard.style.opacity = 0;
    setTimeout(() => {
        showQuestion();
        questionCard.style.opacity = 1;
    }, 300);
}

function showResult() {
    questionCard.classList.add('hidden');
    resultCard.classList.remove('hidden');
    
    let html = "<h3>Hasilnyaaa:</h3>";
    answers.forEach((text, index) => {
        html += `<div class="result-item"><b>${index + 1}.</b> ${text}</div>`;
    });
    
    resultContent.innerHTML = html;
    startTimer(30);
}

function startTimer(seconds) {
    const timerDiv = document.createElement('div');
    timerDiv.className = 'timer-container';
    timerDiv.innerHTML = `Jangan lupa screenshot!<br>Beralih dalam: <span id="timer-count">${seconds}</span> detik`;
    document.body.appendChild(timerDiv);

    let timeLeft = seconds;
    const countdown = setInterval(() => {
        timeLeft--;
        document.getElementById('timer-count').innerText = timeLeft;

        if (timeLeft <= 0) {
            clearInterval(countdown);
            timerDiv.style.display = 'none';
            createPopup();
        }
    }, 1000);
}

function createPopup() {
    const popupDiv = document.createElement('div');
    popupDiv.className = 'popup';
    popupDiv.id = 'rewardPopup';
    
    popupDiv.innerHTML = `
        <div class="popup-content">
            <h3>Kado Kecil untuk Munel</h3>
            <p>Berikan ungkapan perasaanmu saat ini untuk mendapatkan Gift spesial dari Ayang.</p>
            <textarea id="feelingInput" placeholder="Tuliskan perasaanmu di sini (minimal 25 kata)..." oninput="checkWordCount()"></textarea>
            <span class="word-count" id="wordCountLabel">0 / 25 kata</span>
            <button id="sendBtn" class="btn btn-disabled" disabled onclick="processReward()">Klaim Reward</button>
        </div>
    `;
    document.body.appendChild(popupDiv);

    // Siapkan Modal Reward (Tersembunyi)
    const modalDiv = document.createElement('div');
    modalDiv.className = 'reward-modal';
    modalDiv.id = 'customRewardModal';
    modalDiv.innerHTML = `
        <div class="reward-card">
            <div class="reward-icon">🎁</div>
            <h2>Selamat Sayang!</h2>
            <p>Kamu berhak mendapatkan:</p>
            <div class="reward-amount">Rp 50.000</div>
            <p><b>PENTING:</b> Silakan SCREENSHOT halaman ini untuk ditukarkan ke Ayang!</p>
            <button class="btn btn-yes" onclick="redirectToWA()">Kirim ke WhatsApp</button>
            <p class="reward-footer">Klik tombol di atas untuk menyelesaikan</p>
        </div>
    `;
    document.body.appendChild(modalDiv);
}

function checkWordCount() {
    const text = document.getElementById('feelingInput').value.trim();
    const words = text.split(/\s+/).filter(word => word.length > 0);
    const count = words.length;
    
    const label = document.getElementById('wordCountLabel');
    const btn = document.getElementById('sendBtn');
    
    label.innerText = `${count} / 25 kata`;
    
    if (count >= 25) {
        btn.disabled = false;
        btn.classList.remove('btn-disabled');
        btn.classList.add('btn-yes');
    } else {
        btn.disabled = true;
        btn.classList.add('btn-disabled');
    }
}

function processReward() {
    savedFeeling = document.getElementById('feelingInput').value;
    document.getElementById('rewardPopup').style.display = 'none';
    document.getElementById('customRewardModal').style.display = 'flex';
}

function redirectToWA() {
    const message = encodeURIComponent(
        `Halo Ayang, ini ungkapan hatiku:\n\n` + 
        `"${savedFeeling}"\n\n` +
        `Yeeay! Aku dapat reward: Rp 50.000`
    );
    window.location.href = `https://wa.me/${myPhoneNumber}?text=${message}`;
}

// Inisialisasi
showQuestion();
