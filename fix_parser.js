const fs = require('fs');

// อ่านไฟล์ต้นฉบับ
const content = fs.readFileSync('C:\\Users\\zanyk\\Downloads\\นิติกรปฏิบัติการ ปี.txt', 'utf8');

// แปลงตัวเลขไทย เป็นตัวเลขปกติ
function thaiToArabic(str) {
    const thaiNums = ['๐', '๑', '๒', '๓', '๔', '๕', '๖', '๗', '๘', '๙'];
    let result = str;
    thaiNums.forEach((thai, idx) => {
        result = result.replace(new RegExp(thai, 'g'), idx.toString());
    });
    return result;
}

// Parse คำถาม
const questions = [];
const lines = content.split('\n');

let currentQuestion = null;
let currentChoices = [];
let questionText = '';
let inQuestion = false;
let questionNumber = 0;

for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();

    if (!line) continue;

    // ตรวจสอบว่าเป็นคำถามใหม่หรือไม่
    const questionMatch = line.match(/^ข้อ\s*([๐-๙0-9]+)\.?\s*(.+)/);

    if (questionMatch) {
        // บันทึกคำถามก่อนหน้า
        if (currentQuestion && currentChoices.length >= 4) {
            // หาคำตอบที่ถูกต้อง
            let correctIdx = 3; // ถูกทุกข้อเป็นตัวเลือกสุดท้าย

            currentChoices.forEach((choice, idx) => {
                if (choice.includes('(ถูก)')) {
                    correctIdx = idx;
                }
            });

            // ตรวจสอบว่าตัวเลือกสุดท้ายมี "ถูกทุกข้อ" หรือไม่
            if (currentChoices[currentChoices.length - 1]?.includes('ถูกทุกข้อ') ||
                currentChoices[currentChoices.length - 1]?.includes('ถูกทั้งหมด')) {
                correctIdx = currentChoices.length - 1;
            }

            questions.push({
                id: questionNumber,
                q: currentQuestion,
                c: currentChoices.slice(0, 4),
                a: correctIdx
            });
        }

        // เริ่มคำถามใหม่
        const numStr = thaiToArabic(questionMatch[1]);
        questionNumber = parseInt(numStr);
        currentQuestion = questionMatch[2].trim();
        currentChoices = [];
        inQuestion = true;
        continue;
    }

    // ตรวจสอบตัวเลือก
    const choiceMatch = line.match(/^([ก-ง])\.\s*(.+)/);

    if (choiceMatch && inQuestion) {
        currentChoices.push(choiceMatch[2].trim());
        continue;
    }

    // ต่อท้ายคำถาม หรือตัวเลือก
    if (inQuestion) {
        if (currentChoices.length > 0) {
            // ต่อท้ายตัวเลือกล่าสุด
            currentChoices[currentChoices.length - 1] += ' ' + line;
        } else if (currentQuestion) {
            // ต่อท้ายคำถาม
            currentQuestion += ' ' + line;
        }
    }
}

// บันทึกคำถามสุดท้าย
if (currentQuestion && currentChoices.length >= 4) {
    let correctIdx = 3;

    currentChoices.forEach((choice, idx) => {
        if (choice.includes('(ถูก)')) {
            correctIdx = idx;
        }
    });

    if (currentChoices[currentChoices.length - 1]?.includes('ถูกทุกข้อ') ||
        currentChoices[currentChoices.length - 1]?.includes('ถูกทั้งหมด')) {
        correctIdx = currentChoices.length - 1;
    }

    questions.push({
        id: questionNumber,
        q: currentQuestion,
        c: currentChoices.slice(0, 4),
        a: correctIdx
    });
}

// เขียนไฟล์
const output = `// ข้อสอบนิติกรปฏิบัติการ ทั้งหมด ${questions.length} ข้อ
// ข้อมูลจากไฟล์: นิติกรปฏิบัติการ ปี.txt
// สร้างโดย: Node.js Parser (Fixed Version)

const ALL_QUESTIONS = ${JSON.stringify(questions, null, 4)};

// Export for use in quiz
if (typeof module !== "undefined" && module.exports) {
    module.exports = ALL_QUESTIONS;
}
`;

fs.writeFileSync('questions.js', output, 'utf8');

console.log(`✅ สำเร็จ! Parse ได้ทั้งหมด ${questions.length} คำถาม`);
console.log(`บันทึกไฟล์: questions.js`);
