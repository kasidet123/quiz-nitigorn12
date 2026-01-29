// ข้อสอบ 1-40 พร้อมเหตุผล
const questionsDB = [
    { id: 1, q: "ตั้งแต่วันที่ ๑ ตุลาคม ๒๕๖๘ ประธานศาลฎีกา ชื่อว่าอะไร", c: ["นายไสลเกษ วัฒนพันธ์", "นายธานี สิงหนาท", "นายอดิศักดิ์ ตันติวงศ์", "นางชนากานต์ ธีรเวชพลกุล"], a: 2, ex: "นายอดิศักดิ์ ตันติวงศ์ เป็นประธานศาลฎีกาคนปัจจุบัน ตั้งแต่วันที่ 1 ตุลาคม 2568" },
    { id: 2, q: "ข้อใดเป็นนโยบายของประธานศาลฎีกาคนปัจจุบัน", c: ["คุณธรรมนำทาง", "สร้างศรัทธา", "พัฒนาคุณภาพ", "ถูกทุกข้อ"], a: 3, ex: "นโยบายของประธานศาลฎีกาครอบคลุมทั้ง คุณธรรมนำทาง สร้างศรัทธา และพัฒนาคุณภาพ ทั้ง 3 ข้อ" },
    { id: 3, q: "ปัจจุบันศาลยุติธรรมใช้แผนยุทธศาสตร์ฉบับใด", c: ["ฉบับ พ.ศ. ๒๕๖๙ – ๒๕๗๒", "ฉบับ พ.ศ. ๒๕๖๐ - ๒๕๗๐", "ฉบับ พ.ศ. ๒๕๖๕ - ๒๕๗๕", "ฉบับ พ.ศ. ๒๕๖๑ - ๒๕๗๑"], a: 0, ex: "แผนยุทธศาสตร์ที่ใช้ในปัจจุบันคือฉบับ พ.ศ. 2569-2572" },
    { id: 4, q: "ยุทธศาสตร์ศาลยุติธรรมมีกี่ข้อ", c: ["๗ ข้อ", "๖ ข้อ", "๕ ข้อ", "๘ ข้อ"], a: 2, ex: "มียุทธศาสตร์ทั้งหมด 5 ข้อ" },
    { id: 5, q: "ข้อใดเป็นยุทธศาสตร์ศาลยุติธรรม", c: ["การอำนวยความยุติธรรมถูกต้องเป็นธรรมอย่างรวดเร็ว", "นวัตกรรมสมัยใหม่ และทุกคนเข้าถึงได้อย่างเสมอภาค", "พร้อมมุ่งสู่อนาคต และความเชื่อมั่นและศรัทธาของประชาชน", "ถูกทุกข้อ"], a: 3, ex: "ยุทธศาสตร์ครอบคลุมทุกข้อที่กล่าวมา" },
    { id: 6, q: "วิสัยทัศน์ศาลยุติธรรมคืออะไร", c: ["ศาลยุติธรรมอำนวยความยุติธรรมอย่างรวดเร็ว เข้าถึงได้ด้วยนวัตกรรมสมัยใหม่ เพื่อความเชื่อมั่นและความเท่าเทียมในสังคม", "ศาลยุติธรรมอำนวยความยุติธรรมด้วยความรวดเร็ว", "ศาลยุติธรรมอำนวยความยุติธรรมอย่างเป็นธรรม", "ไม่มีข้อใดถูก"], a: 0 },
    { id: 7, q: "ข้อใดเป็นพันธกิจของศาลยุติธรรม", c: ["พิจารณาพิพากษาคดีด้วยความถูกต้องเป็นธรรมและรวดเร็ว", "คุ้มครองสิทธิเสรีภาพตามที่กฎหมายบัญญัติอย่างเสมอภาค", "อำนวยความยุติธรรมตามมาตรฐานสากล ทันสมัย และตอบสนองความต้องการของประชาชนในยุคดิจิทัล และดำรงความเชื่อมั่นและศรัทธาของประชาชน", "ถูกทุกข้อ"], a: 3 },
    { id: 8, q: "FAIR หมายถึงอะไร", c: ["ค่านิยมองค์กรของสำนักงานศาลยุติธรรม", "ค่านิยมองค์กรของศาลยุติธรรม", "ค่านิยมองค์กรของข้าราชการศาลยุติธรรม", "ค่านิยมองค์กรของผู้พิพากษา"], a: 0 },
    { id: 9, q: "คำว่า FAIR ตัวอักษร F หมายถึงอะไร", c: ["รวดเร็วด้านบริการ", "ปฏิบัติงานด้วยความรับผิดชอบ", "อยู่ในกรอบแห่งความซื่อสัตย์", "เป็นที่ประจักษ์ความน่าเชื่อถือ"], a: 0, ex: "F = Fast (รวดเร็วด้านบริการ)" },
    { id: 10, q: "คำว่า FAIR ตัวอักษร A หมายถึงอะไร", c: ["รวดเร็วด้านบริการ", "ปฏิบัติงานด้วยความรับผิดชอบ", "อยู่ในกรอบแห่งความซื่อสัตย์", "เป็นที่ประจักษ์ความน่าเชื่อถือ"], a: 1, ex: "A = Accountable (ปฏิบัติงานด้วยความรับผิดชอบ)" },
    { id: 11, q: "คำว่า FAIR ตัวอักษร I หมายถึงอะไร", c: ["รวดเร็วด้านบริการ", "ปฏิบัติงานด้วยความรับผิดชอบ", "อยู่ในกรอบแห่งความซื่อสัตย์", "เป็นที่ประจักษ์ความน่าเชื่อถือ"], a: 2, ex: "I = Integrity (อยู่ในกรอบแห่งความซื่อสัตย์สุจริต)" },
    { id: 12, q: "คำว่า FAIR ตัวอักษร R หมายถึงอะไร", c: ["รวดเร็วด้านบริการ", "ปฏิบัติงานด้วยความรับผิดชอบ", "อยู่ในกรอบแห่งความซื่อสัตย์", "เป็นที่ประจักษ์ความน่าเชื่อถือ"], a: 3, ex: "R = Reliable (เป็นที่ประจักษ์ความน่าเชื่อถือ)" },
    { id: 13, q: "สัญลักษณ์หรือแบรนด์ของศาลยุติธรรมประกอบด้วยตัวอักษรอะไรบ้าง", c: ["อักษร COJ สีน้ำเงินและโมเดลรูปค้อน", "อักษร COJ สีฟ้าและโมเดลรูปค้อน", "อักษร COJ สีน้ำเงินและโมเดลรูปขวาน", "อักษร COJ สีฟ้าและโมเดลรูปขวาน"], a: 0, ex: "COJ (Courts of Justice) สีน้ำเงิน พร้อมโมเดลรูปค้อน" },
    { id: 14, q: "ใครเป็นผู้พิจารณาอนุมัติ เมื่ออธิบดีผู้พิพากษาภาค หรืออธิบดีผู้พิพากษาศาลชั้นต้น ต้องการจะเดินทางไปราชการภายในประเทศ", c: ["ประธานศาลฎีกา", "ประธานศาลอุทธรณ์", "ก.บ.ศ.", "ก.ต."], a: 0 },
    { id: 15, q: "เลขาธิการสำนักงานศาลยุติธรรม จะเดินทางไปราชการในประเทศ ต้องได้รับอนุมัติจากใคร", c: ["ประธานศาลฎีกา", "ประธานศาลอุทธรณ์", "ก.บ.ศ.", "ก.ต."], a: 0 },
    { id: 16, q: "นาย ก. รับราชการอยู่ในสำนักงานเลขานุการคณะกรรมการวินิจฉัยชี้ขาดอำนาจหน้าที่ระหว่างศาล ต้องการจะเดินทางไปราชการที่จังหวัดเชียงใหม่ ต้องได้รับอนุมัติจากใคร", c: ["ประธานศาลฎีกา", "ประธานศาลอุทธรณ์", "ก.บ.ศ.", "ก.ต."], a: 0 },
    { id: 17, q: "นาย ก. รับราชการอยู่ในศาลอาญา ต้องการจะเดินทางไปราชการที่จังหวัดหนองคาย ต้องได้รับอนุมัติจากใคร", c: ["อธิบดีผู้พิพากษาศาลอาญา", "เลขาธิการสำนักงานศาลยุติธรรม", "รองอธิบดีผู้พิพากษาศาลอาญา", "ก.ศ."], a: 0 },
    { id: 18, q: "นาย ก. รับราชการเป็นผู้พิพากษาหัวหน้าศาลจังหวัดสว่างแดนดิน ต้องการจะเดินทางไปราชการที่กรุงเทพมหานคร จะต้องได้รับอนุมัติจากใคร", c: ["ประธานศาลอุทธรณ์ภาค ๔", "อธิบดีผู้พิพากษาภาค ๔", "ก.บ.ศ.", "ประธานศาลฎีกา"], a: 1 },
    { id: 19, q: "นาย ข. รับราชการตำแหน่งนิติกรชำนาญการพิเศษ ประจำอยู่ในสำนักศาลยุติธรรมประจำ ภาค ๔ ต้องการเดินทางไปราชการที่จังหวัดสงขลา จะต้องได้รับอนุมัติจากใคร", c: ["อธิบดีผู้พิพากษาภาค ๔", "ประธานศาลอุทธรณ์ภาค ๔", "ผู้อำนวยการที่ตนรับราชการอยู่", "เลขาอธิบดีผู้พิพากษาภาค ๔"], a: 0 },
    { id: 20, q: "นาย ค. รับราชการอยู่ในศาลจังหวัดสว่างแดนดิน ต้องการจะเดินทางไปราชการที่จังหวัดภูเก็ต จะต้องได้รับอนุมัติจากใคร", c: ["อธิบดีผู้พิพากษาภาค ๔", "ผู้อำนวยการประจำศาลจังหวัดสว่างแดนดิน", "ผู้พิพากษาหัวหน้าศาลจังหวัดสว่างแดนดิน", "ไม่มีข้อใดถูก"], a: 2 },
    { id: 21, q: "นาย ง. รับราชการเป็นผู้พิพากษาศาลจังหวัดร้อยเอ็ด ต้องการจะเดินทางราชการที่จังหวัดระยอง จะต้องได้รับอนุมัติจากใคร", c: ["อธิบดีผู้พิพากษาภาค ๔", "ผู้อำนวยการประจำศาลจังหวัดร้อยเอ็ด", "ผู้พิพากษาหัวหน้าศาลจังหวัดร้อยเอ็ด", "ไม่มีข้อใดถูก"], a: 2 },
    { id: 22, q: "นาย ฉ. รับราชการอยู่ในสำนักงานศาลยุติธรรม ต้องการจะเดินทางไปราชการที่จังหวัดเชียงใหม่ จะต้องได้รับอนุมัติจากใคร", c: ["ประธานศาลฎีกา", "ผู้อำนวยการสำนักงานศาลยุติธรรม", "เลขาธิการสำนักงานศาลยุติธรรม", "ก.ศ."], a: 2 },
    { id: 23, q: "ประธานศาลอุทธรณ์ จะเดินทางไปราชการในประเทศต้องได้รับอนุมัติจากใคร", c: ["ประธานศาลฎีกา", "ก.ต.", "ก.บ.ศ.", "อยู่ในดุลพินิจของประธานศาลอุทธรณ์ แต่ให้ประธานศาลอุทธรณ์แจ้งเป็นหนังสือให้ประธานศาลฎีกาทราบ"], a: 3 },
    { id: 24, q: "การเดินทางไปราชการต่างประเทศของประธานศาลฎีกาทุกกรณี จะต้องได้รับอนุมัติจากใคร", c: ["อยู่ในดุลพินิจของประธานศาลฎีกา", "ก.ต.", "นายกรัฐมนตรี", "ก.บ.ศ."], a: 0 },
    { id: 25, q: "หากประธานศาลอุทธรณ์ หรือรองประธานศาลฎีกา ต้องการจะเดินทางไปราชการต่างประเทศ จะต้องได้รับอนุมัติจากใคร", c: ["อยู่ในดุลพินิจของผู้เดินทางแต่ต้องแจ้งเป็นหนังสือให้ประธานศาลฎีกาทราบ", "ประธานศาลฎีกา", "ก.ต. และ ก.บ.ศ.", "ไม่มีข้อใดถูก"], a: 1 },
    { id: 26, q: "หากเลขาธิการสำนักงานศาลยุติธรรม หรืออธิบดีผู้พิพากษาศาลชั้นต้น ต้องการจะเดินทางไปราชการต่างประเทศ จะต้องได้รับอนุมัติจากใคร", c: ["อยู่ในดุลพินิจของผู้เดินทางแต่ต้องแจ้งเป็นหนังสือให้ประธานศาลฎีกาทราบ", "ประธานศาลฎีกา", "ก.ต. และ ก.บ.ศ.", "ไม่มีข้อใดถูก"], a: 1 },
    { id: 27, q: "นายเขียวรับราชการตำแหน่งนิติกรชำนาญการ อยู่ในศาลจังหวัดร้อยเอ็ด ต้องการเดินทางไปราชการต่างประเทศ จะต้องได้รับอนุมัติจากใคร", c: ["เลขาธิการสำนักงานศาลยุติธรรม", "ประธานศาลฎีกา", "ผู้พิพากษาหัวหน้าศาลจังหวัดร้อยเอ็ด", "ไม่มีข้อใดถูก"], a: 1 },
    { id: 28, q: "นายขาวรับราชการตำแหน่งผู้พิพากษาหัวหน้าศาลจังหวัดมุกดาหาร ต้องการเดินทางไปราชการที่ต่างประเทศ ต้องได้รับอนุมัติจากใคร", c: ["อธิบดีผู้พิพากษาภาค ๔", "เลขาธิการสำนักงานศาลยุติธรรม", "ประธานศาลฎีกา", "ก.ต."], a: 2 },
    { id: 29, q: "ผู้อำนวยการประจำศาลจังหวัดสว่างแดนดิน ต้องการเดินทางไปราชการต่างประเทศ จะต้องได้รับอนุมัติจากใคร", c: ["อธิบดีผู้พิพากษาภาค ๔", "เลขาธิการสำนักงานศาลยุติธรรม", "ประธานศาลฎีกา", "ก.ต."], a: 2 },
    { id: 30, q: "นายแดงเป็นลูกจ้างชั่วคราวอยู่ในศาลจังหวัดขอนแก่น ต้องการจะเดินทางไปราชการที่จังหวัดสุไหงโกลก จะต้องได้รับอนุมัติจากใคร", c: ["ผู้พิพากษาหัวหน้าศาลจังหวัดขอนแก่น", "อธิบดีผู้พิพากษาภาค ๔", "ผู้อำนวยการประจำศาลจังหวัดขอนแก่น", "ผู้พิพากษาศาลจังหวัดขอนแก่น"], a: 0 },
    { id: 31, q: "นายม่วงเป็นพนักงานราชการอยู่ในศาลแขวงอุดรธานี ต้องการเดินทางไปราชการที่ต่างประเทศ จะต้องได้รับอนุมัติจากใคร", c: ["อธิบดีผู้พิพากษาภาค ๔", "เลขาธิการสำนักงานศาลยุติธรรม", "ประธานศาลฎีกา", "ก.ต."], a: 2 },
    { id: 32, q: "ในศาลชั้นต้น แบ่งคดีออกเป็นกี่ประเภท", c: ["๒ ประเภท", "๓ ประเภท", "๔ ประเภท", "๕ ประเภท"], a: 1, ex: "แบ่งเป็น 3 ประเภท คือ คดีจัดการพิเศษ คดีสามัญ และคดีสามัญพิเศษ" },
    { id: 33, q: "ข้อใดเป็นประเภทคดีที่แบ่งไว้ในศาลชั้นต้น", c: ["คดีจัดการพิเศษ", "คดีสามัญ", "คดีสามัญพิเศษ", "ถูกทุกข้อ"], a: 3 },
    { id: 34, q: "ข้อใดเป็นลักษณะคดีจัดการพิเศษ", c: ["คดีที่ไม่ยุ่งยาก และพิจารณาเสร็จในวันเดียว", "คดีที่มีความยุ่งยากซับซ้อน", "คดีที่ต้องสืบพยานและนัดฟังคำพิพากษา", "ถูกทุกข้อ"], a: 0 },
    { id: 35, q: "ข้อใดเป็นคดีจัดการพิเศษ", c: ["คดีมโนสาเร่", "คดีไม่มีข้อยุ่งยาก", "คดีผู้บริโภค", "ถูกทุกข้อ"], a: 3 },
    { id: 36, q: "ข้อใดเป็นคดีจัดการพิเศษ", c: ["คดีร้องขอจัดการมรดก", "คดีร้องขอคืนของกลาง", "คดีสืบพยานประเด็น", "ถูกทุกข้อ"], a: 3 },
    { id: 37, q: "ข้อใดเป็นลักษณะคดีสามัญ", c: ["คดีที่ไม่ยุ่งยาก และพิจารณาเสร็จในวันเดียว", "คดีที่มีความยุ่งยากซับซ้อน", "คดีที่ต้องสืบพยานและนัดฟังคำพิพากษา", "ถูกทุกข้อ"], a: 2 },
    { id: 38, q: "ข้อใดเป็นลักษณะของคดีสามัญพิเศษ", c: ["คดีสามัญที่มีความยุ่งยากซับซ้อน ไม่สามารถนัดสืบพยานต่อเนื่องกันไปจนเสร็จ จำเป็นต้องกำหนดวันนัดสืบพยานต่อเนื่องเป็นช่วง ๆ", "คดีสามัญที่มีผู้เสียหายจำนวนมาก มีการกระทำหลายกรรม หรือต้องใช้พยานหลักฐานจำนวนมาก", "คดีอาญาทุจริตและประพฤติมิชอบ", "ถูกทุกข้อ"], a: 3 },
    { id: 39, q: "ประชาชนสามารถตรวจสอบความคืบหน้าของคดีว่าอยู่ในขั้นตอนใดจากระบบติดตามอะไร", c: ["Tracking System", "efiling", "Cios", "ถูกทุกข้อ"], a: 0 },
    { id: 40, q: "สำนักงานศาลยุติธรรมจะต้องทบทวนความเหมาะสมของระยะเวลาการพิจารณาพิพากษาคดีแต่ละประเภทอย่างน้อยทุกกี่ปี", c: ["๑ ปี", "๒ ปี", "๓ ปี", "๔ ปี"], a: 2, ex: "ต้องทบทวนทุก 3 ปี เพื่อให้สอดคล้องกับสถานการณ์ปัจจุบัน" }
];

let questionPool = [];
let currentQ = null;
let mastered = 0;
let totalAttempts = 0;
let correctAttempts = 0;
const totalQ = questionsDB.length;
let timerSeconds = 0;
let timerInterval = null;
let achievements = [];
let quizStarted = false;
let showingExplanation = false;

// Audio Context
const audioContext = new (window.AudioContext || window.webkitAudioContext)();

function playSound(frequency, duration, type = 'sine') {
    try {
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        oscillator.frequency.value = frequency;
        oscillator.type = type;
        gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration);
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + duration);
    } catch (e) {
        console.log('Audio not supported');
    }
}

function playCorrectSound() {
    playSound(523.25, 0.1);
    setTimeout(() => playSound(659.25, 0.1), 100);
    setTimeout(() => playSound(783.99, 0.2), 200);
}

function playWrongSound() {
    playSound(200, 0.15, 'sawtooth');
    setTimeout(() => playSound(150, 0.2, 'sawtooth'), 150);
}

function playVictorySound() {
    [523.25, 587.33, 659.25, 783.99, 880, 1046.50].forEach((freq, i) => {
        setTimeout(() => playSound(freq, 0.15), i * 80);
    });
}

// Particles
function createParticles() {
    const particlesContainer = document.getElementById('particles');
    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDuration = (Math.random() * 10 + 10) + 's';
        particle.style.animationDelay = Math.random() * 5 + 's';
        particlesContainer.appendChild(particle);
    }
}

// Confetti
function createConfetti() {
    const colors = ['#667eea', '#764ba2', '#f093fb', '#f5576c', '#4facfe', '#00f2fe'];
    for (let i = 0; i < 100; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.animationDelay = Math.random() * 0.5 + 's';
        confetti.style.animationDuration = (Math.random() * 2 + 2) + 's';
        document.body.appendChild(confetti);
        setTimeout(() => confetti.remove(), 3000);
    }
}

// Timer - เริ่มเมื่อเรียก startTimer() เท่านั้น
function startTimer() {
    if (timerInterval) return; // ป้องกันการเริ่ม timer ซ้ำ

    timerInterval = setInterval(() => {
        timerSeconds++;
        const minutes = Math.floor(timerSeconds / 60);
        const seconds = timerSeconds % 60;
        document.getElementById('timer').textContent =
            `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    }, 1000);
}

// Theme Toggle
function toggleTheme() {
    const root = document.documentElement;
    const icon = document.getElementById('theme-icon');
    if (icon.textContent === '🌙') {
        root.style.setProperty('--dark-bg', '#f5f5f5');
        root.style.setProperty('--text-light', '#2d3748');
        icon.textContent = '☀️';
    } else {
        root.style.setProperty('--dark-bg', '#0f0c29');
        root.style.setProperty('--text-light', '#ffffff');
        icon.textContent = '🌙';
    }
}

// Achievement
function showAchievement(icon, title, desc) {
    const toast = document.getElementById('achievement-toast');
    document.getElementById('achievement-icon').textContent = icon;
    document.getElementById('achievement-title').textContent = title;
    document.getElementById('achievement-desc').textContent = desc;
    toast.classList.add('show');
    playSound(880, 0.2);
    setTimeout(() => toast.classList.remove('show'), 3000);
}

function checkAchievements() {
    if (correctAttempts === 5 && totalAttempts === 5 && !achievements.includes('perfect-start')) {
        achievements.push('perfect-start');
        showAchievement('🎯', 'จุดเริ่มต้นที่สมบูรณ์แบบ!', 'ตอบถูก 5 ข้อแรกติดต่อกัน');
    }
    if (mastered === 10 && timerSeconds < 120 && !achievements.includes('speed-demon')) {
        achievements.push('speed-demon');
        showAchievement('⚡', 'ปีศาจความเร็ว!', 'ทำข้อสอบครึ่งหนึ่งภายใน 2 นาที');
    }
}

// Keyboard
document.addEventListener('keydown', (e) => {
    if (!quizStarted) return;

    const key = e.key;
    if (key >= '1' && key <= '4') {
        const index = parseInt(key) - 1;
        const buttons = document.querySelectorAll('.option-btn');
        if (buttons[index] && buttons[index].style.pointerEvents !== 'none') {
            buttons[index].click();
        }
    }
});

// เริ่มทำ Quiz
function startQuiz() {
    quizStarted = true;
    startTimer(); // เริ่มจับเวลาตอนนี้
    loadQuestion();
}

function init() {
    loadFromLocalStorage();
    questionPool = questionsDB.map(q => {
        const savedProgress = localStorage.getItem('questionProgress');
        let streak = 0;
        if (savedProgress) {
            const parsed = JSON.parse(savedProgress);
            const saved = parsed.find(p => p.id === q.id);
            if (saved) streak = saved.streak;
        }
        return { ...q, streak };
    });
    mastered = questionPool.filter(q => q.streak >= 2).length;
    totalAttempts = 0;
    correctAttempts = 0;
    timerSeconds = 0;
    achievements = [];
    quizStarted = false;
    createParticles();
    updateUI();
}

function updateUI() {
    document.getElementById('mastered-val').innerText = mastered;
    document.getElementById('queue-val').innerText = questionPool.filter(q => q.streak < 2).length;
    const accuracy = totalAttempts > 0 ? Math.round((correctAttempts / totalAttempts) * 100) : 0;
    document.getElementById('accuracy-val').innerText = accuracy + '%';
    const progress = (mastered / totalQ) * 100;
    document.getElementById('progress-fill').style.width = progress + '%';
}

function loadQuestion() {
    const pending = questionPool.filter(q => q.streak < 2);
    if (pending.length === 0) {
        clearInterval(timerInterval);
        createConfetti();
        playVictorySound();
        document.getElementById('game-screen').classList.add('hidden');
        document.getElementById('end-screen').classList.remove('hidden');
        const minutes = Math.floor(timerSeconds / 60);
        const seconds = timerSeconds % 60;
        document.getElementById('final-time').textContent =
            `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
        const accuracy = Math.round((correctAttempts / totalAttempts) * 100);
        document.getElementById('final-accuracy').textContent = accuracy + '%';
        document.getElementById('total-attempts').textContent = totalAttempts;
        return;
    }

    const idx = Math.floor(Math.random() * pending.length);
    currentQ = pending[idx];
    document.getElementById('q-id-label').innerText = `ข้อที่ ${currentQ.id}`;
    document.getElementById('streak-label').innerText = `🔥 Combo: ${currentQ.streak}/2`;
    document.getElementById('question-text').innerText = currentQ.q;

    const optDiv = document.getElementById('options-area');
    optDiv.innerHTML = '';
    currentQ.c.forEach((choiceText, index) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.innerHTML = `<div class="shortcut">${index + 1}</div><div class="text">${choiceText}</div>`;
        btn.onclick = () => checkAnswer(index, btn);
        optDiv.appendChild(btn);
    });
}

function checkAnswer(selectedIndex, btn) {
    const allOpts = document.querySelectorAll('.option-btn');
    allOpts.forEach(o => o.style.pointerEvents = 'none');
    totalAttempts++;
    const isCorrect = (selectedIndex === currentQ.a);

    if (isCorrect) {
        correctAttempts++;
        playCorrectSound();
        btn.classList.add('correct-anim');
        currentQ.streak++;

        if (currentQ.streak >= 2) {
            mastered++;
            createConfetti();
            showFeedback("🎉", "ยอดเยี่ยม!", `คุณตอบถูก 2 ครั้งติดต่อกัน ผ่านข้อ ${currentQ.id} แล้ว!`, true, isCorrect);
        } else {
            showFeedback("✅", "ถูกต้อง!", `ต้องตอบถูกอีก 1 ครั้ง เพื่อผ่านข้อ ${currentQ.id}`, true, isCorrect);
        }
    } else {
        playWrongSound();
        btn.classList.add('wrong-anim');
        setTimeout(() => {
            allOpts[currentQ.a].classList.add('correct-anim');
        }, 300);
        currentQ.streak = 0;
        showFeedback("❌", "ผิดแล้ว!", `เฉลย: คำตอบที่ถูกต้องคือ "${currentQ.c[currentQ.a]}"`, false, isCorrect);
    }

    saveToLocalStorage();
    checkAchievements();
}

function showFeedback(icon, title, msg, hasExplanation, isCorrect) {
    const modal = document.getElementById('feedback-modal');
    document.getElementById('fb-icon').innerText = icon;
    document.getElementById('fb-title').innerText = title;
    document.getElementById('fb-title').style.color = icon.includes("❌") ? '#e74c3c' : '#27ae60';
    document.getElementById('fb-msg').innerText = msg;

    const explanationBox = document.getElementById('explanation-box');
    const explanationText = document.getElementById('explanation-text');
    const viewExplanationBtn = document.getElementById('view-explanation-btn');

    // ถ้าตอบผิด แสดงเหตุผลทันที
    if (!isCorrect) {
        if (currentQ.ex) {
            explanationText.textContent = currentQ.ex;
            explanationBox.classList.remove('hidden');
        } else {
            explanationBox.classList.add('hidden');
        }
        viewExplanationBtn.classList.add('hidden');
    }
    // ถ้าตอบถูกและมีเหตุผล แสดงปุ่ม "ดูเหตุผล"
    else {
        explanationBox.classList.add('hidden');
        showingExplanation = false;

        if (currentQ.ex) {
            explanationText.textContent = currentQ.ex;
            viewExplanationBtn.classList.remove('hidden');
        } else {
            viewExplanationBtn.classList.add('hidden');
        }
    }

    setTimeout(() => modal.classList.add('show'), 600);
}

function toggleExplanation() {
    const explanationBox = document.getElementById('explanation-box');
    const btn = document.getElementById('view-explanation-btn');

    showingExplanation = !showingExplanation;

    if (showingExplanation) {
        explanationBox.classList.remove('hidden');
        btn.textContent = '🙈 ซ่อนเหตุผล';
    } else {
        explanationBox.classList.add('hidden');
        btn.textContent = '📖 ดูเหตุผล';
    }
}

function nextQuestion() {
    const modal = document.getElementById('feedback-modal');
    modal.classList.remove('show');
    showingExplanation = false;
    updateUI();
    setTimeout(() => loadQuestion(), 300);
}

// Question Selection
function showQuestionSelection() {
    document.getElementById('game-screen').classList.add('hidden');
    document.getElementById('selection-screen').classList.remove('hidden');
    renderQuestionGrid();
}

function renderQuestionGrid() {
    const grid = document.getElementById('questions-grid');
    grid.innerHTML = '';
    questionPool.forEach(q => {
        const item = document.createElement('div');
        item.className = 'question-item';
        if (q.streak >= 2) {
            item.classList.add('mastered');
        } else if (q.streak === 1) {
            item.classList.add('in-progress');
        } else {
            item.classList.add('not-attempted');
        }
        item.textContent = q.id;
        item.onclick = () => startSpecificQuestion(q.id);
        grid.appendChild(item);
    });
}

function startSpecificQuestion(qId) {
    const question = questionPool.find(q => q.id === qId);
    if (question) {
        currentQ = question;
        if (!quizStarted) {
            quizStarted = true;
            startTimer();
        }
        document.getElementById('selection-screen').classList.add('hidden');
        document.getElementById('game-screen').classList.remove('hidden');
        displayCurrentQuestion();
    }
}

function displayCurrentQuestion() {
    document.getElementById('q-id-label').innerText = `ข้อที่ ${currentQ.id}`;
    document.getElementById('streak-label').innerText = `🔥 Combo: ${currentQ.streak}/2`;
    document.getElementById('question-text').innerText = currentQ.q;
    const optDiv = document.getElementById('options-area');
    optDiv.innerHTML = '';
    currentQ.c.forEach((choiceText, index) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.innerHTML = `<div class="shortcut">${index + 1}</div><div class="text">${choiceText}</div>`;
        btn.onclick = () => checkAnswer(index, btn);
        optDiv.appendChild(btn);
    });
}

function startRandomMode() {
    if (!quizStarted) {
        quizStarted = true;
        startTimer();
    }
    document.getElementById('selection-screen').classList.add('hidden');
    document.getElementById('game-screen').classList.remove('hidden');
    loadQuestion();
}

function backToMenu() {
    document.getElementById('selection-screen').classList.add('hidden');
    document.getElementById('game-screen').classList.remove('hidden');
}

// Admin Mode
let editingQuestionId = null;

function showAdminMode() {
    document.getElementById('selection-screen').classList.add('hidden');
    document.getElementById('admin-screen').classList.remove('hidden');
    renderAdminList();
}

function renderAdminList() {
    const list = document.getElementById('admin-list');
    list.classList.remove('hidden');
    document.getElementById('admin-form').classList.add('hidden');
    list.innerHTML = '';
    questionsDB.forEach(q => {
        const item = document.createElement('div');
        item.className = 'admin-question-item';
        item.innerHTML = `
            <h4>ข้อ ${q.id}</h4>
            <p>${q.q.substring(0, 80)}${q.q.length > 80 ? '...' : ''}</p>
        `;
        item.onclick = () => editQuestion(q.id);
        list.appendChild(item);
    });
}

function editQuestion(qId) {
    editingQuestionId = qId;
    const question = questionsDB.find(q => q.id === qId);
    if (!question) return;

    document.getElementById('admin-list').classList.add('hidden');
    document.getElementById('admin-form').classList.remove('hidden');
    document.getElementById('edit-q-id').textContent = qId;
    document.getElementById('edit-question').value = question.q;

    question.c.forEach((choice, i) => {
        document.getElementById(`choice-${i}`).value = choice;
    });

    document.getElementById(`radio-${question.a}`).checked = true;
    document.getElementById('edit-explanation').value = question.ex || '';
}

function saveQuestion() {
    if (editingQuestionId === null) return;
    const question = questionsDB.find(q => q.id === editingQuestionId);
    if (!question) return;

    question.q = document.getElementById('edit-question').value;
    question.c = [];
    for (let i = 0; i < 4; i++) {
        question.c.push(document.getElementById(`choice-${i}`).value);
    }

    const radios = document.getElementsByName('correct');
    for (let i = 0; i < radios.length; i++) {
        if (radios[i].checked) {
            question.a = parseInt(radios[i].value);
            break;
        }
    }

    question.ex = document.getElementById('edit-explanation').value;

    const poolQuestion = questionPool.find(q => q.id === editingQuestionId);
    if (poolQuestion) {
        poolQuestion.q = question.q;
        poolQuestion.c = [...question.c];
        poolQuestion.a = question.a;
        poolQuestion.ex = question.ex;
    }

    saveToLocalStorage();
    playCorrectSound();
    showAchievement('✅', 'บันทึกสำเร็จ!', `แก้ไขข้อ ${editingQuestionId} เรียบร้อย`);
    cancelEdit();
}

function cancelEdit() {
    editingQuestionId = null;
    document.getElementById('admin-form').classList.add('hidden');
    renderAdminList();
}

function showAddNewQuestion() {
    const newId = Math.max(...questionsDB.map(q => q.id)) + 1;
    const newQuestion = { id: newId, q: '', c: ['', '', '', ''], a: 0, ex: '' };
    questionsDB.push(newQuestion);
    questionPool.push({ ...newQuestion, streak: 0 });
    editQuestion(newId);
}

function backFromAdmin() {
    document.getElementById('admin-screen').classList.add('hidden');
    document.getElementById('selection-screen').classList.remove('hidden');
    renderQuestionGrid();
}

function deleteQuestion() {
    if (editingQuestionId === null) return;

    // ยืนยันการลบ
    if (!confirm(`⚠️ คุณแน่ใจหรือไม่ว่าต้องการลบข้อสอบข้อที่ ${editingQuestionId}?\n\nการลบจะไม่สามารถกู้คืนได้!`)) {
        return;
    }

    // ลบจาก questionsDB
    const questionIndex = questionsDB.findIndex(q => q.id === editingQuestionId);
    if (questionIndex !== -1) {
        questionsDB.splice(questionIndex, 1);
    }

    // ลบจาก questionPool
    const poolIndex = questionPool.findIndex(q => q.id === editingQuestionId);
    if (poolIndex !== -1) {
        questionPool.splice(poolIndex, 1);
    }

    // บันทึก ID ของข้อที่ถูกลบลง localStorage
    const deletedIds = JSON.parse(localStorage.getItem('deletedQuestions') || '[]');
    if (!deletedIds.includes(editingQuestionId)) {
        deletedIds.push(editingQuestionId);
        localStorage.setItem('deletedQuestions', JSON.stringify(deletedIds));
    }

    // บันทึกและแสดงข้อความสำเร็จ
    saveToLocalStorage();
    playWrongSound();
    showAchievement('🗑️', 'ลบสำเร็จ!', `ลบข้อ ${editingQuestionId} ถาวรแล้ว`);

    // อัพเดท UI
    updateUI();
    editingQuestionId = null;
    document.getElementById('admin-form').classList.add('hidden');
    renderAdminList();
}

function resetAllProgress() {
    // ยืนยันการรีเซ็ต
    if (!confirm(`⚠️ คุณแน่ใจหรือไม่ว่าต้องการลบประวัติการทำข้อสอบทั้งหมด?\n\n• จะรีเซ็ตความคืบหน้าของทุกข้อ\n• เวลาจะเริ่มนับใหม่\n• ความแม่นยำจะถูกรีเซ็ต\n\nการกระทำนี้ไม่สามารถย้อนกลับได้!`)) {
        return;
    }

    // ยืนยันอีกครั้ง
    if (!confirm(`🚨 ยืนยันอีกครั้ง!\n\nคุณกำลังจะลบประวัติการทำข้อสอบทั้งหมด\nแน่ใจหรือไม่?`)) {
        return;
    }

    // รีเซ็ตทุกอย่าง
    questionPool.forEach(q => {
        q.streak = 0;
    });

    mastered = 0;
    totalAttempts = 0;
    correctAttempts = 0;
    timerSeconds = 0;
    achievements = [];
    quizStarted = false;

    // ล้าง localStorage
    localStorage.removeItem('questionProgress');

    // รีเซ็ต timer
    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
    }
    document.getElementById('timer').textContent = '00:00';

    // บันทึกและแสดงข้อความ
    saveToLocalStorage();
    playWrongSound();
    showAchievement('🔄', 'รีเซ็ตสำเร็จ!', 'ลบประวัติการทำข้อสอบทั้งหมดแล้ว');

    // อัพเดท UI
    updateUI();

    // กลับไปหน้าแรก
    setTimeout(() => {
        location.reload();
    }, 2000);
}

// LocalStorage
function saveToLocalStorage() {
    localStorage.setItem('customQuestions', JSON.stringify(questionsDB));
    localStorage.setItem('questionProgress', JSON.stringify(questionPool.map(q => ({
        id: q.id,
        streak: q.streak
    }))));
}

function loadFromLocalStorage() {
    const savedQuestions = localStorage.getItem('customQuestions');
    const deletedIds = JSON.parse(localStorage.getItem('deletedQuestions') || '[]');

    if (savedQuestions) {
        const parsed = JSON.parse(savedQuestions);

        // ลบข้อที่ถูกลบออกจาก questionsDB ก่อน
        deletedIds.forEach(deletedId => {
            const index = questionsDB.findIndex(q => q.id === deletedId);
            if (index !== -1) {
                questionsDB.splice(index, 1);
            }
        });

        // อัปเดตข้อที่มีการแก้ไข
        parsed.forEach(saved => {
            const existing = questionsDB.find(q => q.id === saved.id);
            if (existing) {
                existing.q = saved.q;
                existing.c = saved.c;
                existing.a = saved.a;
                existing.ex = saved.ex || '';
            } else if (!deletedIds.includes(saved.id)) {
                // เพิ่มข้อใหม่ที่ไม่ได้ถูกลบ
                questionsDB.push(saved);
            }
        });
    }
}

init();
