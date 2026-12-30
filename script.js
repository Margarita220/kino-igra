const questions = [
    {
        audio: "audio/белый свет.mp3",
        image: "images/kavkaz.jpg",
        correctSong: "Где-то на белом свете",
        movie: "Кавказская пленница, или Новые приключения Шурика (1966)",
        hint: "Эта мелодия тесно связана с географией, вечным холодом и животными, которые не дают планете остановиться.",
        fact: "Песню исполнила Аида Ведищева. По сюжету Нина поёт её, сидя на большом камне во время похода.",
        options: [
            "Где-то на белом свете",
            "Звенит январская вьюга",
            "Если б я был султан",
            "Остров невезения"
        ]
    },
    {
        audio: "audio/все равно.mp3",
        image: "images/bril_ruka.jpg",
        correctSong: "А нам всё равно",
        movie: "Бриллиантовая рука (1968)",
        hint: "Философский гимн ночных собирателей волшебной травы, для которых лесные хищники не представляют никакой угрозы.",
        fact: "Знаменитую «Песню про зайцев» исполнил Юрий Никулин в ресторане «Плакучая ива».",
        options: [
            "Остров невезения",
            "А нам всё равно",
            "Помоги мне",
            "Разговор со счастьем"
        ]
    },
    {
        audio: "audio/вьюга.mp3",
        image: "images/ivan.jpg",
        correctSong: "Звенит январская вьюга",
        movie: "Иван Васильевич меняет профессию (1973)",
        hint: "Композиция о стремительном беге времени, зимней непогоде и внезапном осознании того, что чувства действительно существуют.",
        fact: "В фильме песню исполняет Нина Бродская (в кадре поёт жена режиссёра Зиночка).",
        options: [
            "Ожидание праздника",
            "Звенит январская вьюга",
            "Кап-кап-кап (Маруся)",
            "Позвони мне, позвони"
        ]
    },
    {
        audio: "audio/буратино.mp3",
        image: "images/buratino.jpg",
        correctSong: "Бу-ра-ти-но!",
        movie: "Приключения Буратино (1975)",
        hint: "Энергичная мелодия о длинноносом обладателе золотого артефакта, чьё имя зрители скандируют по слогам.",
        fact: "Музыку написал Алексей Рыбников, а текст — Юрий Энтин. В финале каждого куплета звучит знаменитое скандирование.",
        options: [
            "Песня Красной Шапочки",
            "Чунга-Чанга",
            "Бу-ра-ти-но!",
            "Крылатые качели"
        ]
    },
    {
        audio: "audio/настроение.mp3",
        image: "images/ironiya.jpg",
        correctSong: "Ожидание праздника",
        movie: "Ирония судьбы, или С лёгким паром! (1975)",
        hint: "Лёгкая инструментальная композиция Микаэла Таривердиева, создающая атмосферу предновогодней суеты и тихого зимнего чуда.",
        fact: "Эта музыка звучит в фильме как лейтмотив приближающегося Нового года, когда герои готовятся к праздничной ночи.",
        options: [
            "На Тихорецкую состав отправится",
            "Мне нравится, что вы больны не мной",
            "Ожидание праздника",
            "Пять минут"
        ]
    }
];

let currentIndex = 0;
let score = 0;
let hintUsed = false;
let answered = false;

const audioPlayer = document.getElementById('audio-player');
const playBtn = document.getElementById('play-btn');
const vinyl = document.getElementById('vinyl-disc');
const hintBox = document.getElementById('hint-box');
const optionsContainer = document.getElementById('options-container');
const answerReveal = document.getElementById('answer-reveal');

function shuffle(array) {
    return array.sort(() => Math.random() - 0.5);
}

function loadQuestion() {
    answered = false;
    hintUsed = false;
    const q = questions[currentIndex];

    document.getElementById('question-counter').textContent = `Раунд ${currentIndex + 1} из ${questions.length}`;
    hintBox.style.display = 'none';
    hintBox.textContent = q.hint;
    answerReveal.style.display = 'none';

    audioPlayer.src = q.audio;
    playBtn.textContent = '▶ Слушать';
    vinyl.classList.remove('spinning');

    optionsContainer.innerHTML = '';
    const shuffledOptions = shuffle([...q.options]);

    shuffledOptions.forEach(option => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.textContent = option;
        btn.onclick = () => checkAnswer(btn, option);
        optionsContainer.appendChild(btn);
    });
}

function toggleAudio() {
    if (audioPlayer.paused) {
        audioPlayer.play();
        playBtn.textContent = '⏸ Пауза';
        vinyl.classList.add('spinning');
    } else {
        audioPlayer.pause();
        playBtn.textContent = '▶ Слушать';
        vinyl.classList.remove('spinning');
    }
}

audioPlayer.onended = () => {
    playBtn.textContent = '▶ Слушать';
    vinyl.classList.remove('spinning');
};

function showHint() {
    if (!hintUsed) {
        hintBox.style.display = 'block';
        hintUsed = true;
    }
}

function checkAnswer(selectedBtn, selectedOption) {
    if (answered) return;
    answered = true;

    const q = questions[currentIndex];
    const allButtons = document.querySelectorAll('.option-btn');
    const statusEl = document.getElementById('result-status');

    allButtons.forEach(btn => {
        btn.disabled = true;
        if (btn.textContent === q.correctSong) {
            btn.classList.add('correct');
        }
    });

    if (selectedOption === q.correctSong) {
        score++;
        document.getElementById('score').textContent = score;
        statusEl.textContent = "🎉 Верно! Отличный слух!";
        statusEl.style.color = "var(--success)";
    } else {
        selectedBtn.classList.add('wrong');
        statusEl.textContent = `❌ Не угадали! Правильный ответ: «${q.correctSong}»`;
        statusEl.style.color = "var(--accent)";
    }

    document.getElementById('movie-poster').src = q.image;
    document.getElementById('movie-title').textContent = q.movie;
    document.getElementById('song-fact').textContent = q.fact;
    answerReveal.style.display = 'block';
}

function nextQuestion() {
    audioPlayer.pause();
    currentIndex++;
    if (currentIndex < questions.length) {
        loadQuestion();
    } else {
        showEndScreen();
    }
}

function showEndScreen() {
    document.getElementById('game-screen').style.display = 'none';
    document.getElementById('end-screen').style.display = 'block';
    document.getElementById('final-score').textContent = `${score} / ${questions.length}`;

    const msgEl = document.getElementById('final-message');
    if (score === questions.length) {
        msgEl.textContent = "Браво! Вы настоящий знаток советского кинематографа!";
    } else if (score >= 3) {
        msgEl.textContent = "Отличный результат! Классика кино вам хорошо знакома.";
    } else {
        msgEl.textContent = "Хороший повод пересмотреть любимые советские фильмы!";
    }
}

function restartGame() {
    currentIndex = 0;
    score = 0;
    document.getElementById('score').textContent = '0';
    document.getElementById('end-screen').style.display = 'none';
    document.getElementById('game-screen').style.display = 'block';
    loadQuestion();
}

loadQuestion();
