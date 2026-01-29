const fs = require('fs');

// อ่านไฟล์ต้นฉบับ
let content = fs.readFileSync('C:\\Users\\zanyk\\Downloads\\นิติกรปฏิบัติการ ปี.txt', 'utf8');

// ลบ form feed และ characters พิเศษ
content = content.replace(/\f/g, ' ');
content = content.replace(/\r/g, '');

// แปลงตัวเลขไทยเป็นอารบิก
function thaiToArabic(str) {
    const thaiNums = ['๐', '๑', '๒', '๓', '๔', '๕', '๖', '๗', '๘', '๙'];
    let result = str;
    thaiNums.forEach((thai, idx) => {
        result = result.replace(new RegExp(thai, 'g'), idx.toString());
    });
    return result;
}

const allQuestions = {}; // เก็บทุกเวอร์ชันของคำถาม
const lines = content.split('\n');

let i = 0;
while (i < lines.length) {
    const line = lines[i].trim();

    // ตรวจสอบว่าเป็นคำถามใหม่หรือไม่
    const questionMatch = line.match(/^ข้อ\s*([๐-๙0-9]+)\.?\s*(.+)/);

    if (questionMatch) {
        const numStr = thaiToArabic(questionMatch[1]);
        const questionNum = parseInt(numStr);
        let questionText = questionMatch[2].trim();

        // อ่านต่อจนเจอตัวเลือก
        i++;
        while (i < lines.length) {
            const nextLine = lines[i].trim();

            // ถ้าเจอตัวเลือกให้หยุด
            if (nextLine.match(/^[ก-ง]\.\s*.+/)) {
                break;
            }

            // ถ้าเจอคำถามใหม่ให้หยุด
            if (nextLine.match(/^ข้อ\s*[๐-๙0-9]+/)) {
                break;
            }

            // ต่อคำถาม (ไม่เอาบรรทัดที่เป็นตัวเลขล้วน ๆ)
            if (nextLine && !nextLine.match(/^\d+$/) && nextLine.length > 0) {
                questionText += ' ' + nextLine;
            }

            i++;
        }

        // อ่านตัวเลือก
        const choices = [];
        while (i < lines.length && choices.length < 4) {
            const choiceLine = lines[i].trim();
            const choiceMatch = choiceLine.match(/^([ก-ง])\.\s*(.+)/);

            if (choiceMatch) {
                let choiceText = choiceMatch[2].trim();

                // อ่านต่อจนเจอตัวเลือกถัดไป หรือคำถามถัดไป
                i++;
                while (i < lines.length) {
                    const nextLine = lines[i].trim();

                    // หยุดถ้าเจอตัวเลือกใหม่
                    if (nextLine.match(/^[ก-ง]\.\s*.+/)) {
                        break;
                    }

                    // หยุดถ้าเจอคำถามใหม่
                    if (nextLine.match(/^ข้อ\s*[๐-๙0-9]+/)) {
                        break;
                    }

                    // ต่อตัวเลือก (ไม่เอาบรรทัดที่เป็นตัวเลขล้วน ๆ)
                    if (nextLine && !nextLine.match(/^\d+$/) && nextLine.length > 0) {
                        choiceText += ' ' + nextLine;
                    }

                    i++;
                }

                choices.push(choiceText);
            } else {
                break;
            }
        }

        // บันทึกคำถาม (เก็บทุกเวอร์ชัน)
        if (questionText && choices.length >= 4) {
            // หาคำตอบที่ถูก
            let correctIdx = 3; // default

            choices.forEach((choice, idx) => {
                // ตรวจสอบคำตอบที่ถูก
                if (choice.includes('(ถูก)')) {
                    correctIdx = idx;
                }
            });

            // ตรวจสอบ "ถูกทุกข้อ"
            if (choices[3] && (
                choices[3].includes('ถูกทุกข้อ') ||
                choices[3].includes('ถูกทั้งหมด') ||
                choices[3].includes('ผิดทุกข้อ') ||
                choices[3].includes('ผิดทั้งหมด')
            )) {
                correctIdx = 3;
            }

            const questionObj = {
                id: questionNum,
                q: questionText.trim(),
                c: choices.slice(0, 4),
                a: correctIdx,
                quality: questionText.length + choices.join('').length // คุณภาพ = ความยาวรวม
            };

            // เก็บเฉพาะเวอร์ชันที่ดีที่สุด (ยาวที่สุด = สมบูรณ์ที่สุด)
            if (!allQuestions[questionNum] || questionObj.quality > allQuestions[questionNum].quality) {
                allQuestions[questionNum] = questionObj;
            }
        }
    } else {
        i++;
    }
}

// แปลงเป็น array และเรียงลำดับ
const questions = Object.values(allQuestions)
    .map(q => ({ id: q.id, q: q.q, c: q.c, a: q.a }))
    .sort((a, b) => a.id - b.id);

// เขียนไฟล์
const output = `// ข้อสอบนิติกรปฏิบัติการ ทั้งหมด ${questions.length} ข้อ
// ข้อมูลจากไฟล์: นิติกรปฏิบัติการ ปี.txt
// สร้างโดย: Complete Parser (เก็บเวอร์ชันที่สมบูรณ์ที่สุดของแต่ละข้อ)

const ALL_QUESTIONS = ${JSON.stringify(questions, null, 2)};

// Export for use in quiz
if (typeof module !== "undefined" && module.exports) {
    module.exports = ALL_QUESTIONS;
}
`;

fs.writeFileSync('questions.js', output, 'utf8');

console.log(`✅ สำเร็จ! Parse ได้ทั้งหมด ${questions.length} คำถาม`);
console.log(`คำถามแรก: ข้อ ${questions[0].id}`);
console.log(`คำถามสุดท้าย: ข้อ ${questions[questions.length - 1].id}`);

// ตรวจสอบว่ามีข้อที่หายไปหรือไม่
const expectedTotal = questions[questions.length - 1].id - questions[0].id + 1;
const missing = expectedTotal - questions.length;
if (missing > 0) {
    console.log(`⚠️ มีข้อที่หายไป: ${missing} ข้อ`);
} else {
    console.log(`✅ ครบทุกข้อ ไม่มีข้อใดหายไป!`);
}
