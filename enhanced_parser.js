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

const questions = [];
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

            // ต่อคำถาม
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

                    // ต่อตัวเลือก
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

        // บันทึกคำถาม
        if (questionText && choices.length >= 4) {
            // หาคำตอบที่ถูก
            let correctIdx = 3; // default

            choices.forEach((choice, idx) => {
                // ตรวจสอบคำตอบที่ถูก
                if (choice.includes('(ถูก)')) {
                    correctIdx = idx;
                    choices[idx] = choice.replace('(ถูก)', '').trim();
                }
            });

            // ตรวจสอบ "ถูกทุกข้อ"
            if (choices[3] && (choices[3].includes('ถูกทุกข้อ') || choices[3].includes('ถูกทั้งหมด') || choices[3].includes('ผิดทุกข้อ'))) {
                correctIdx = 3;
            }

            questions.push({
                id: questionNum,
                q: questionText.trim(),
                c: choices.slice(0, 4),
                a: correctIdx
            });
        }
    } else {
        i++;
    }
}

// เรียงลำดับตาม id
questions.sort((a, b) => a.id - b.id);

// เขียนไฟล์
const output = `// ข้อสอบนิติกรปฏิบัติการ ทั้งหมด ${questions.length} ข้อ
// ข้อมูลจากไฟล์: นิติกรปฏิบัติการ ปี.txt
// สร้างโดย: Node.js Enhanced Parser

const ALL_QUESTIONS = ${JSON.stringify(questions, null, 2)};

// Export for use in quiz
if (typeof module !== "undefined" && module.exports) {
    module.exports = ALL_QUESTIONS;
}
`;

fs.writeFileSync('questions.js', output, 'utf8');

console.log(`✅ สำเร็จ! Parse ได้ทั้งหมด ${questions.length} คำถาม`);

// แสดงสถิติ
const uniqueIds = new Set(questions.map(q => q.id));
console.log(`จำนวนคำถามไม่ซ้ำ: ${uniqueIds.size}`);
console.log(`คำถามแรก: ข้อ ${questions[0].id}`);
console.log(`คำถามสุดท้าย: ข้อ ${questions[questions.length - 1].id}`);
