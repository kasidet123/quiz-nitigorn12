
const fs = require('fs');

const inputFile = 'c:\\Users\\zanyk\\Downloads\\นิติกรปฏิบัติการ ปี.txt';
// Output to current directory
const outputFile = 'questions.js';

const thaiDigits = '๐๑๒๓๔๕๖๗๘๙';
const arabicDigits = '0123456789';

function thaiToInt(str) {
    if (!str) return null;
    let converted = '';
    for (let i = 0; i < str.length; i++) {
        const char = str[i];
        const idx = thaiDigits.indexOf(char);
        if (idx !== -1) {
            converted += arabicDigits[idx];
        } else {
            converted += char;
        }
    }
    const num = parseInt(converted, 10);
    return isNaN(num) ? null : num;
}

function parseFile() {
    if (!fs.existsSync(inputFile)) {
        console.error(`File not found: ${inputFile}`);
        return;
    }

    const content = fs.readFileSync(inputFile, 'utf-8');
    const lines = content.split(/\r?\n/);

    const questions = {};
    const answerKey = {};

    let currentQNum = null;
    let currentQText = [];
    let currentOptions = {};
    let currentOptionChar = null;

    // Regex
    // Line starting with page break or form feed
    const pageBreakRegex = /^\f|^\d+\s*$|^$/;

    // Check answer key pattern: "ข้อ ๑. ก."
    // JS Regex doesn't support unicode range directly nicely without u flag and specific ranges, 
    // but we can just match characters. [๐-๙] works if script encoding is proper.
    const akRegex = /^ข้อ\s*([๐-๙\d]+)\.\s*([กขคง])\.?\s*$/;

    // Question: "ข้อ ๑. Text"
    const qRegex = /^ข้อ\s*([๐-๙\d]+)\.\s*(.*)/;

    // Option: "ก. Text"
    const optRegex = /^([กขคง])\.\s*(.*)/;

    for (let i = 0; i < lines.length; i++) {
        let line = lines[i].trim();
        if (!line) continue;
        // Skip page numbers like "140" or things with form feed
        if (line.match(/^\f/) || (line.match(/^\d+$/) && line.length < 5)) continue;
        if (line.includes("เฉลย") && line.length < 20) continue;

        // 1. Answer Key Line
        const akMatch = line.match(akRegex);
        if (akMatch) {
            const qNum = thaiToInt(akMatch[1]);
            const ans = akMatch[2];
            answerKey[qNum] = ans;
            continue;
        }

        // 2. Question Start
        const qMatch = line.match(qRegex);
        if (qMatch) {
            // Save prev
            if (currentQNum !== null) {
                questions[currentQNum] = {
                    text: currentQText.join('\n').trim(),
                    options: currentOptions
                };
            }

            currentQNum = thaiToInt(qMatch[1]);
            const text = qMatch[2].trim();
            currentQText = text ? [text] : [];
            currentOptions = {};
            currentOptionChar = null;
            continue;
        }

        // 3. Option Start
        const optMatch = line.match(optRegex);
        if (optMatch && currentQNum !== null) {
            const char = optMatch[1];
            const text = optMatch[2].trim();
            currentOptions[char] = text;
            currentOptionChar = char;
            continue;
        }

        // 4. Continuation
        if (currentOptionChar) {
            currentOptions[currentOptionChar] += " " + line;
        } else if (currentQNum !== null) {
            currentQText.push(line);
        }
    }

    // Save last
    if (currentQNum !== null) {
        questions[currentQNum] = {
            text: currentQText.join('\n').trim(),
            options: currentOptions
        };
    }

    // Merge
    const finalData = [];
    const qNums = Object.keys(questions).map(Number).sort((a, b) => a - b);

    for (const qNum of qNums) {
        const qData = questions[qNum];
        let correct = answerKey[qNum];

        // Check inline "(ถูก)"
        for (const char in qData.options) {
            if (qData.options[char].includes('(ถูก)')) {
                correct = char;
                qData.options[char] = qData.options[char].replace('(ถูก)', '').trim();
            }
        }

        // Skip empty options or malformed? No, keep all.

        finalData.push({
            id: qNum,
            question: qData.text,
            options: qData.options,
            answer: correct
        });
    }

    console.log(`Parsed ${finalData.length} questions.`);
    const outputContent = `window.allQuestions = ${JSON.stringify(finalData, null, 2)};`;

    fs.writeFileSync(outputFile, outputContent, 'utf-8');
    console.log(`Saved to ${outputFile}`);
}

parseFile();
