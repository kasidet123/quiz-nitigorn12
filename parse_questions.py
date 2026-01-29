import re

# อ่านไฟล์ข้อสอบ
with open(r'c:\Users\zanyk\Downloads\นิติกรปฏิบัติการ ปี.txt', 'r', encoding='utf-8') as f:
    content = f.read()

# แยกส่วนข้อสอบและเฉลย
lines = content.split('\n')

# Dictionary เก็บข้อสอบ
questions_dict = {}
current_id = None
current_question = None
current_choices = []
choice_labels = ['ก', 'ข', 'ค', 'ง']

# Parse ข้อสอบ
i = 0
while i < len(lines):
    line = lines[i].strip()
    
    # ตรวจสอบว่าเป็นหัวข้อข้อสอบหรือไม่ (ข้อ ๑., ข้อ ๒., etc.)
    q_match = re.match(r'^ข้อ\s*([๐-๙๑-๙]+)\.\s*(.+)', line)
    
    if q_match:
        # บันทึกข้อก่อนหน้า (ถ้ามี)
        if current_id and current_question and len(current_choices) == 4:
            questions_dict[current_id] = {
                'id': current_id,
                'q': current_question,
                'c': current_choices.copy()
            }
        
        # แปลงเลขไทยเป็นเลขอารบิก
        thai_num = q_match.group(1)
        thai_to_arabic = str.maketrans('๐๑๒๓๔๕๖๗๘๙', '0123456789')
        current_id = int(thai_num.translate(thai_to_arabic))
        
        current_question = q_match.group(2).strip()
        current_choices = []
        
        # ตรวจสอบว่าคำถามต่อบรรทัดถัดไปหรือไม่
        i += 1
        while i < len(lines):
            next_line = lines[i].strip()
            # ถ้าไม่ใช่ตัวเลือก ก. ข. ค. ง. และไม่ใช่ข้อใหม่ ให้ต่อท้ายคำถาม
            if next_line and not re.match(r'^[ก-ง]\.\s*.+', next_line) and not re.match(r'^ข้อ\s*[๐-๙๑-๙]+\.', next_line):
                current_question += ' ' + next_line
                i += 1
            else:
                break
        continue
    
    # ตรวจสอบตัวเลือก ก. ข. ค. ง.
    choice_match = re.match(r'^([ก-ง])\.\s*(.+)', line)
    if choice_match and current_id:
        choice_letter = choice_match.group(1)
        choice_text = choice_match.group(2).strip()
        
        # ตรวจสอบว่าตัวเลือกต่อบรรทัดถัดไปหรือไม่
        i += 1
        while i < len(lines):
            next_line = lines[i].strip()
            # ถ้าไม่ใช่ตัวเลือกใหม่ และไม่ใช่ข้อใหม่ ให้ต่อท้ายตัวเลือก
            if next_line and not re.match(r'^[ก-ง]\.\s*.+', next_line) and not re.match(r'^ข้อ\s*[๐-๙๑-๙]+\.', next_line):
                choice_text += ' ' + next_line
                i += 1
            else:
                break
        
        current_choices.append(choice_text)
        continue
    
    i += 1

# บันทึกข้อสุดท้าย
if current_id and current_question and len(current_choices) == 4:
    questions_dict[current_id] = {
        'id': current_id,
        'q': current_question,
        'c': current_choices.copy()
    }

print(f"พบข้อสอบทั้งหมด: {len(questions_dict)} ข้อ")

# Parse เฉลย
answers_dict = {}
for line in lines:
    # ตรวจหาเฉลย เช่น "ข้อ ๑. ค." หรือ "ข้อ ๑๐. ง."
    ans_match = re.match(r'^ข้อ\s*([๐-๙๑-๙]+)\.\s*([ก-ง])\.?\s*$', line.strip())
    if ans_match:
        thai_num = ans_match.group(1)
        thai_to_arabic = str.maketrans('๐๑๒๓๔๕๖๗๘๙', '0123456789')
        q_id = int(thai_num.translate(thai_to_arabic))
        answer_letter = ans_match.group(2)
        
        # แปลง ก ข ค ง เป็น 0 1 2 3
        answer_index = choice_labels.index(answer_letter)
        answers_dict[q_id] = answer_index

print(f"พบเฉลยทั้งหมด: {len(answers_dict)} ข้อ")

# รวมข้อสอบกับเฉลย
final_questions = []
for q_id in sorted(questions_dict.keys()):
    q_data = questions_dict[q_id]
    if q_id in answers_dict:
        q_data['a'] = answers_dict[q_id]
        final_questions.append(q_data)
    else:
        print(f"⚠️ ข้อ {q_id} ไม่มีเฉลย")

print(f"\nข้อสอบที่มีครบทั้งโจทย์และเฉลย: {len(final_questions)} ข้อ")

# สร้างไฟล์ JavaScript
js_content = """// ข้อสอบนิติกรปฏิบัติการ ทั้งหมด 963 ข้อ
// ข้อมูลจากไฟล์: นิติกรปฏิบัติการ ปี.txt
// สร้างโดย: Python Script (parse_questions.py)

const ALL_QUESTIONS = [
"""

for i, q in enumerate(final_questions):
    # Escape quotes ในข้อความ
    question_text = q['q'].replace('\\', '\\\\').replace('"', '\\"').replace('\n', ' ')
    choices = [c.replace('\\', '\\\\').replace('"', '\\"').replace('\n', ' ') for c in q['c']]
    
    js_content += f'    {{ id: {q["id"]}, q: "{question_text}", c: ["{choices[0]}", "{choices[1]}", "{choices[2]}", "{choices[3]}"], a: {q["a"]} }}'
    
    if i < len(final_questions) - 1:
        js_content += ','
    js_content += '\n'

js_content += """];

// Export สำหรับใช้ในไฟล์อื่น
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ALL_QUESTIONS;
}
"""

# บันทึกไฟล์
with open(r'c:\Users\zanyk\Desktop\เขียนโคด\questions.js', 'w', encoding='utf-8') as f:
    f.write(js_content)

print(f"\n✅ สร้างไฟล์ questions.js เรียบร้อยแล้ว!")
print(f"📊 จำนวนข้อสอบทั้งหมด: {len(final_questions)} ข้อ")
