#!/usr/bin/env python3
# -*- coding: utf-8 -*-

import re
import json

def parse_questions_from_file(file_path):
    """
    Parse all questions from the text file
    Expected format:
    ข้อ ๑. คำถาม
    ก. ตัวเลือก 1
    ข. ตัวเลือก 2
    ค. ตัวเลือก 3
    ง. ตัวเลือก 4
    """
    
    questions = []
    
    with open(file_path, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # Split by question pattern
    # Pattern: ข้อ followed by Thai numerals or Arabic numbers
    question_pattern = r'ข้อ\s*[๐-๙0-9]+\.?\s+'
    
    # Split content by questions
    parts = re.split(question_pattern, content)
    
    # Find all question numbers
    question_numbers = re.findall(question_pattern, content)
    
    print(f"Found {len(question_numbers)} potential questions")
    
    for i, (num_text, q_text) in enumerate(zip(question_numbers, parts[1:]), 1):
        # Extract question and choices
        lines = q_text.strip().split('\n')
        
        if not lines:
            continue
            
        # First non-empty line is the question
        question_text = ""
        choices = []
        current_choice = None
        
        for line in lines:
            line = line.strip()
            if not line:
                continue
                
            # Check if it's a choice (starts with ก. ข. ค. ง.)
            choice_match = re.match(r'^([ก-ง])\.\s*(.+)$', line)
            
            if choice_match:
                if current_choice:
                    choices.append(current_choice)
                current_choice = choice_match.group(2).strip()
            elif current_choice is not None:
                # Continuation of current choice
                current_choice += " " + line
            elif not question_text:
                # This is the question
                question_text = line
            else:
                # Continuation of question
                question_text += " " + line
        
        # Add last choice
        if current_choice:
            choices.append(current_choice)
        
        # Only add if we have a question and choices
        if question_text and len(choices) >= 4:
            # Determine correct answer (look for patterns like "ถูกทุกข้อ", "(ถูก)" etc)
            correct_idx = 0  # Default to first choice
            
            for idx, choice in enumerate(choices):
                if '(ถูก)' in choice or choice.strip() == 'ถูกทุกข้อ':
                    correct_idx = idx
                    break
            
            # If no explicit marker, check the last words
            # Common pattern: if choice contains "ถูก" and others don't
            if correct_idx == 0:
                for idx, choice in enumerate(choices):
                    if 'ถูกทุกข้อ' in choice or 'ถูกทั้งหมด' in choice:
                        correct_idx = idx
                        break
            
            question_obj = {
                'id': i,
                'q': question_text,
                'c': choices[:4],  # Take first 4 choices
                'a': correct_idx
            }
            
            questions.append(question_obj)
    
    print(f"Successfully parsed {len(questions)} questions")
    return questions

def write_questions_to_js(questions, output_file):
    """Write questions to JavaScript file"""
    
    with open(output_file, 'w', encoding='utf-8') as f:
        f.write('// ข้อสอบนิติกรปฏิบัติการ ทั้งหมด ' + str(len(questions)) + ' ข้อ\n')
        f.write('// ข้อมูลจากไฟล์: นิติกรปฏิบัติการ ปี.txt\n')
        f.write('// สร้างโดย: Python Script (Fixed Parser)\n')
        f.write('\n')
        f.write('const ALL_QUESTIONS = ')
        
        # Write as JSON
        json_str = json.dumps(questions, ensure_ascii=False, indent=4)
        f.write(json_str)
        
        f.write(';\n\n')
        f.write('// Export for use in quiz\n')
        f.write('if (typeof module !== "undefined" && module.exports) {\n')
        f.write('    module.exports = ALL_QUESTIONS;\n')
        f.write('}\n')

if __name__ == '__main__':
    input_file = r'C:\Users\zanyk\Downloads\นิติกรปฏิบัติการ ปี.txt'
    output_file = r'C:\Users\zanyk\Desktop\quiz-nitigorn\questions.js'
    
    print(f"Parsing questions from: {input_file}")
    questions = parse_questions_from_file(input_file)
    
    print(f"Writing {len(questions)} questions to: {output_file}")
    write_questions_to_js(questions, output_file)
    
    print("✅ Complete!")
    print(f"Total questions parsed: {len(questions)}")
