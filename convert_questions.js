const fs = require('fs');

// อ่านไฟล์ข้อสอบ
const content = fs.readFileSync('c:\\Users\\zanyk\\Downloads\\นิติกรปฏิบัติการ ปี.txt', 'utf8');
const lines = content.split('\n');

const questions = {};
const choiceLabels = ['ก', 'ข', 'ค', 'ง'];
let currentId = null;
let currentQ = null;
let currentChoices = [];

// แปลงเลขไทยเป็นเลขอารบิก
const thaiToArabic = { '๐': '0', '๑': '1', '๒': '2', '๓': '3', '๔': '4', '๕': '5', '๖': '6', '๗': '7', '๘': '8', '๙': '9' };
function convertThaiNum(str) {
    return str.split('').map(c => thaiToArabic[c] || c).join('');
}

// Parse ข้อสอบ
for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();

    // ตรวจสอบว่าเป็นหัวข้อข้อสอบหรือไม่
    const qMatch = line.match(/^ข้อ\s*([๐-๙๑-๙]+)\.\s*(.+)/);

    if (qMatch) {
        // บันทึกข้อก่อนหน้า
        if (currentId && currentQ && currentChoices.length === 4) {
            questions[currentId] = {
                id: currentId,
                q: currentQ,
                c: [...currentChoices]
            };
        }

        currentId = parseInt(convertThaiNum(qMatch[1]));
        currentQ = qMatch[2].trim();
        currentChoices = [];

        // ตรวจสอบว่าคำถามต่อบรรทัดถัดไปหรือไม่
        while (i + 1 < lines.length) {
            const nextLine = lines[i + 1].trim();
            if (nextLine && !nextLine.match(/^[ก-ง]\./) && !nextLine.match(/^ข้อ\s*[๐-๙๑-๙]+\./)) {
                currentQ += ' ' + nextLine;
                i++;
            } else {
                break;
            }
        }
        continue;
    }

    // ตรวจสอบตัวเลือก
    const cMatch = line.match(/^([ก-ง])\.\s*(.+)/);
    if (cMatch && currentId) {
        let choiceText = cMatch[2].trim();

        // ตรวจสอบว่าตัวเลือกต่อบรรทัดถัดไปหรือไม่
        while (i + 1 < lines.length) {
            const nextLine = lines[i + 1].trim();
            if (nextLine && !nextLine.match(/^[ก-ง]\./) && !nextLine.match(/^ข้อ\s*[๐-๙๑-๙]+\./)) {
                choiceText += ' ' + nextLine;
                i++;
            } else {
                break;
            }
        }

        currentChoices.push(choiceText);
    }
}

// บันทึกข้อสุดท้าย
if (currentId && currentQ && currentChoices.length === 4) {
    questions[currentId] = {
        id: currentId,
        q: currentQ,
        c: [...currentChoices]
    };
}

console.log(`พบข้อสอบทั้งหมด: ${Object.keys(questions).length} ข้อ`);

// Parse เฉลย
const answers = {};
for (const line of lines) {
    const ansMatch = line.trim().match(/^ข้อ\s*([๐-๙๑-๙]+)\.\s*([ก-ง])\.?\s*$/);
    if (ansMatch) {
        const qId = parseInt(convertThaiNum(ansMatch[1]));
        const ansLetter = ansMatch[2];
        answers[qId] = choiceLabels.indexOf(ansLetter);
    }
}

console.log(`พบเฉลยทั้งหมด: ${Object.keys(answers).length} ข้อ`);

// รวมข้อสอบกับเฉลย
const final = [];
for (const id of Object.keys(questions).sort((a, b) => parseInt(a) - parseInt(b))) {
    const q = questions[id];
    if (answers[id] !== undefined) {
        q.a = answers[id];
        final.push(q);
    } else {
        console.log(`⚠️ ข้อ ${id} ไม่มีเฉลย`);
    }
}

console.log(`\nข้อสอบที่มีครบทั้งโจทย์และเฉลย: ${final.length} ข้อ`);

// สร้างไฟล์ JavaScript
let jsContent = `// ข้อสอบนิติกรปฏิบัติการ ทั้งหมด 963 ข้อ
// ข้อมูลจากไฟล์: นิติกรปฏิบัติการ ปี.txt
// สร้างโดย: Node.js Script

const ALL_QUESTIONS = [
`;

final.forEach((q, i) => {
    const qText = q.q.replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\n/g, ' ');
    const choices = q.c.map(c => c.replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\n/g, ' '));

    jsContent += `    { id: ${q.id}, q: "${qText}", c: ["${choices[0]}", "${choices[1]}", "${choices[2]}", "${choices[3]}"], a: ${q.a} }`;

    if (i < final.length - 1) {
        jsContent += ',';
    }
    jsContent += '\n';
});

jsContent += `];

// Export สำหรับใช้ในไฟล์อื่น
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ALL_QUESTIONS;
}
`;

// บันทึกไฟล์
fs.writeFileSync('c:\\Users\\zanyk\\Desktop\\เขียนโคด\\questions.js', jsContent, 'utf8');

console.log('\n✅ สร้างไฟล์ questions.js เรียบร้อยแล้ว!');
console.log(`📊 จำนวนข้อสอบทั้งหมด: ${final.length} ข้อ`);
