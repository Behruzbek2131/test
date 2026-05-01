const questions = [
    { q: 'let str = "Hello"; console.log(str.toLowerCase());', a: ["HELLO", "Hello", "hello", "HeLLo"], c: 2 },
    { q: 'let str = "world"; console.log(str.toUpperCase());', a: ["World", "world", "WORLD", "wORLD"], c: 2 },
    { q: 'let text = "Frontend"; console.log(text.includes("end"));', a: ["true", "false", '"end"', "Error"], c: 0 },
    { q: 'let str = "JavaScript"; console.log(str.substring(4,10));', a: ["JavaSc", "Script", "aScri", "Scrip"], c: 1 },
    { q: 'let str = "Developer"; console.log(str.slice(2,6));', a: ["velo", "velope", "evel", "velop"], c: 0 },
    { q: '"ha".repeat(3)', a: ["hahaha", "ha3", "ha ha ha", "Error"], c: 0 },
    { q: '"JavaScript".startsWith("Java")', a: ["true", "false", "undefined", "null"], c: 0 },
    { q: '"JavaScript".endsWith("java")', a: ["true", "false", "undefined", "Error"], c: 1 },
    { q: '"programming".indexOf("g")', a: ["2", "3", "6", "7"], c: 10 }, // Savol 9: index 10 (oxirgi g)
    { q: '"banana".lastIndexOf("a")', a: ["3", "4", "5", "6"], c: 2 },
    { q: '"Code".charCodeAt(0)', a: ["65", "67", "68", "70"], c: 1 },
    { q: '"Code".charAt(2)', a: ["o", "d", "e", "D"], c: 1 },
    { q: '"  hello world  ".trim()', a: ['"  hello world  "', '"hello world"', '"hello"', '"world"'], c: 1 },
    { q: '"I love JS".replace("JS", "JavaScript")', a: ['"I love JS"', '"I love JavaScript"', '"I love Java Script"', "Error"], c: 1 },
    { q: '"A,B,C,D".split(",")', a: ['"A,B,C,D"', '["A", "B", "C", "D"]', '["A,B,C,D"]', '["A", "BCD"]'], c: 1 },
    { q: '"Hello ".concat("World")', a: ['"HelloWorld"', '"Hello World"', '"World Hello"', "Error"], c: 1 },
    { q: '"5".padStart(3, "0")', a: ['"05"', '"005"', '"500"', '"5"'], c: 1 },
    { q: '"7".padEnd(4, "*")', a: ['"7***"', '"***7"', '"7*"', '"7777"'], c: 0 },
    { q: '"frontend".length', a: ["7", "8", "9", "10"], c: 1 },
    { q: '"hello"[1]', a: ["h", "e", "l", "o"], c: 1 },
    { q: '"JavaScript".slice(-3)', a: ['"ipt"', '"ript"', '"iptJava"', '"ava"'], c: 0 },
    { q: '"123456".substring(2)', a: ['"12"', '"3456"', '"23456"', '"56"'], c: 1 },
    { q: '"frontend".includes("Front")', a: ["true", "false", '"Front"', "Error"], c: 1 },
    { q: '"abc".repeat(0)', a: ['""', '"abc"', "Error", "undefined"], c: 0 },
    { q: '"abc".repeat(2)', a: ['"abcabc"', '"abc2"', '"ababc"', '"abc abc"'], c: 0 },
    { q: '"hello".replace("l","L")', a: ['"heLlo"', '"heLLo"', '"hello"', '"HELLO"'], c: 0 },
    { q: '"Test".padStart(6,"*")', a: ['"**Test"', '"Test**"', '"*Test*"', '"Test"'], c: 0 },
    { q: '"developer".charCodeAt(3)', a: ["118", "101", "108", "111"], c: 1 },
    { q: '"java script".split(" ")', a: ['["java", "script"]', '["javas", "cript"]', '["java script"]', "Error"], c: 0 },
    { q: '"Example".slice(0, "Example".length - 1)', a: ['"Exampl"', '"Example"', '"xample"', '"Exam"'], c: 0 }
];

let correctTotal = 0;
let wrongTotal = 0;
let answeredCount = 0;

const quizContainer = document.getElementById('quiz-container');

// Testlarni yuklash
questions.forEach((item, index) => {
    const qDiv = document.createElement('div');
    qDiv.className = 'question-card';
    qDiv.innerHTML = `
        <div class="question-text">${index + 1}. ${item.q}</div>
        <div class="options-container" id="q${index}">
            ${item.a.map((opt, i) => `<div class="option" onclick="checkAnswer(${index}, ${i})">${String.fromCharCode(65+i)}) ${opt}</div>`).join('')}
        </div>
    `;
    quizContainer.appendChild(qDiv);
});

function checkAnswer(qIdx, selectedIdx) {
    const options = document.getElementById(`q${qIdx}`).children;
    const correctIdx = questions[qIdx].c;

    if (options[0].classList.contains('disabled')) return; // Bir marta bosilsa boshqa ishlamasin

    answeredCount++;
    document.getElementById('total-count').innerText = answeredCount;

    if (selectedIdx === correctIdx) {
        options[selectedIdx].classList.add('correct');
        correctTotal++;
        document.getElementById('correct-count').innerText = correctTotal;
    } else {
        options[selectedIdx].classList.add('wrong');
        options[correctIdx].classList.add('correct');
        wrongTotal++;
        document.getElementById('wrong-count').innerText = wrongTotal;
    }

    // Savolni bloklash
    Array.from(options).forEach(opt => opt.classList.add('disabled'));
}

function showResults() {
    const resultDiv = document.getElementById('final-result');
    resultDiv.innerHTML = `Natija: 30 tadan ${correctTotal} ta to'g'ri!`;
    window.scrollTo(0, document.body.scrollHeight);
}