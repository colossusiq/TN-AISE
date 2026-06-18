import express from 'express';
import cors from 'cors';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DB_PATH = path.join(__dirname, 'database.json');

const app = express();
app.use(cors());
app.use(express.json());

const JWT_SECRET = 'school_portal_secret_key_12345';

// Helper to read database
const readDB = () => {
  try {
    const data = fs.readFileSync(DB_PATH, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading database file:', error);
    return { users: [] };
  }
};

// Helper to write database
const writeDB = (data) => {
  try {
    fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), 'utf8');
  } catch (error) {
    console.error('Error writing to database file:', error);
  }
};

// Seed validation helper
const getSeedUserByAadhaar = (aadhaar) => {
  const db = readDB();
  return db.users.find(u => u.aadhaar === aadhaar);
};

const getSeedUserByMobile = (mobile) => {
  const db = readDB();
  return db.users.find(u => u.mobile === mobile);
};

const getSeedUserByEMIS = (emis) => {
  const db = readDB();
  const lowerEmis = (emis || '').toLowerCase();
  return db.users.find(u => 
    (u.emis && u.emis.toLowerCase() === lowerEmis) || 
    (u.id && u.id.toLowerCase() === lowerEmis) || 
    (u.email && u.email.toLowerCase() === lowerEmis)
  );
};

// --- AUTHENTICATION ROUTES ---

// 1. Register
app.post('/api/auth/register', async (req, res) => {
  const { name, role, email, password, aadhaar, mobile, emis, classLevel } = req.body;

  if (!name || !role || !password || !emis) {
    return res.status(400).json({ error: 'Name, Role, Password, and EMIS ID are required' });
  }

  const db = readDB();
  const existingUser = db.users.find(u => u.emis === emis || u.id === emis);
  if (existingUser) {
    return res.status(400).json({ error: 'A user with this EMIS ID already exists' });
  }

  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = {
      id: emis,
      name,
      role,
      password: hashedPassword,
      aadhaar: aadhaar || null,
      mobile: mobile || null,
      emis,
      grade: role === 'student' ? (classLevel || '10-A') : undefined,
      class: role === 'teacher' ? (classLevel || '10-A') : undefined,
      attendance: role === 'student' ? 95.0 : undefined,
      academicSummary: role === 'student' ? { cgpa: '9.0', rank: '1st in Class', completedCredits: '24/24' } : undefined,
      subjectProgress: role === 'student' ? [
        { subject: "Mathematics", progress: 90, grade: "A+", teacher: "Mr. K. Sharma" },
        { subject: "Science", progress: 85, grade: "A", teacher: "Mrs. S. Gupta" },
        { subject: "English", progress: 92, grade: "A+", teacher: "Miss L. D'Souza" }
      ] : undefined,
      weeklyScores: role === 'student' ? [90, 92, 88, 95, 91, 93] : undefined,
      homeworkStatus: role === 'student' ? { pending: 1, completed: 15, overdue: 0 } : undefined,
      examReadiness: role === 'student' ? 92 : undefined,
      studentsCount: role === 'teacher' ? 40 : undefined,
      school: role === 'teacher' ? "St. Xavier's Secondary School" : undefined
    };

    db.users.push(newUser);
    writeDB(db);

    const token = jwt.sign({ id: newUser.id, role: newUser.role, name: newUser.name }, JWT_SECRET, { expiresIn: '24h' });
    res.status(201).json({ token, user: { id: newUser.id, name: newUser.name, role: newUser.role } });
  } catch (error) {
    res.status(500).json({ error: 'Server error during registration' });
  }
});

// 2. Login by EMIS ID
app.post('/api/auth/login-emis', async (req, res) => {
  const { emis, password } = req.body;
  if (!emis || !password) {
    return res.status(400).json({ error: 'EMIS ID and password are required' });
  }

  const user = getSeedUserByEMIS(emis);
  if (!user) {
    return res.status(404).json({ error: 'No user found with this EMIS ID' });
  }

  try {
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ error: 'Invalid password' });
    }

    const token = jwt.sign({ id: user.id, role: user.role, name: user.name }, JWT_SECRET, { expiresIn: '24h' });
    res.json({ token, user: { id: user.id, name: user.name, role: user.role } });
  } catch (err) {
    res.status(500).json({ error: 'Authentication failed' });
  }
});

// 3. Login by Aadhaar (Request OTP)
app.post('/api/auth/login-aadhaar-request', (req, res) => {
  const { aadhaar } = req.body;
  if (!aadhaar || aadhaar.length !== 12) {
    return res.status(400).json({ error: 'Valid 12-digit Aadhaar number required' });
  }

  const user = getSeedUserByAadhaar(aadhaar);
  if (!user) {
    return res.status(404).json({ error: 'No user registered with this Aadhaar number' });
  }

  // Simulate sending SMS. We respond with success and state it succeeded
  res.json({ message: 'OTP sent to registered mobile number ending with ' + user.mobile.slice(-4), challengeId: 'aadhaar_' + Date.now() });
});

// 4. Login by Aadhaar (Verify OTP)
app.post('/api/auth/login-aadhaar-verify', (req, res) => {
  const { aadhaar, otp } = req.body;
  if (!aadhaar || !otp) {
    return res.status(400).json({ error: 'Aadhaar and OTP are required' });
  }

  // Simulate OTP check. Standard verification code is '123456' for ease of testing, or any code is fine
  if (otp !== '123456') {
    return res.status(400).json({ error: 'Invalid OTP. For demo/testing use OTP code: 123456' });
  }

  const user = getSeedUserByAadhaar(aadhaar);
  if (!user) {
    return res.status(404).json({ error: 'Aadhaar registration record lost' });
  }

  const token = jwt.sign({ id: user.id, role: user.role, name: user.name }, JWT_SECRET, { expiresIn: '24h' });
  res.json({ token, user: { id: user.id, name: user.name, role: user.role } });
});

// 5. Login by Mobile (Request OTP)
app.post('/api/auth/login-mobile-request', (req, res) => {
  const { mobile } = req.body;
  if (!mobile || mobile.length < 10) {
    return res.status(400).json({ error: 'Valid mobile number required' });
  }

  const user = getSeedUserByMobile(mobile);
  if (!user) {
    return res.status(404).json({ error: 'No user registered with this mobile number' });
  }

  res.json({ message: 'OTP sent successfully to ' + mobile, challengeId: 'mobile_' + Date.now() });
});

// 6. Login by Mobile (Verify OTP)
app.post('/api/auth/login-mobile-verify', (req, res) => {
  const { mobile, otp } = req.body;
  if (!mobile || !otp) {
    return res.status(400).json({ error: 'Mobile number and OTP are required' });
  }

  if (otp !== '123456') {
    return res.status(400).json({ error: 'Invalid OTP. For demo/testing use OTP code: 123456' });
  }

  const user = getSeedUserByMobile(mobile);
  if (!user) {
    return res.status(404).json({ error: 'Mobile user check failed' });
  }

  const token = jwt.sign({ id: user.id, role: user.role, name: user.name }, JWT_SECRET, { expiresIn: '24h' });
  res.json({ token, user: { id: user.id, name: user.name, role: user.role } });
});

// 7. Login by QR Student Card
app.post('/api/auth/login-qr', (req, res) => {
  const { qrPayload } = req.body;
  if (!qrPayload) {
    return res.status(400).json({ error: 'QR Payload required' });
  }

  // Expecting format student123 or teacher123 or json containing identifier
  let searchId = qrPayload;
  try {
    const parsed = JSON.parse(qrPayload);
    if (parsed.id) searchId = parsed.id;
  } catch (e) {
    // Treat as raw text
  }

  const db = readDB();
  const user = db.users.find(u => u.id === searchId || u.emis === searchId);
  if (!user) {
    return res.status(404).json({ error: 'Invalid Student ID QR code' });
  }

  const token = jwt.sign({ id: user.id, role: user.role, name: user.name }, JWT_SECRET, { expiresIn: '24h' });
  res.json({ token, user: { id: user.id, name: user.name, role: user.role } });
});

// 8. Validate Token / Current Profile
app.get('/api/auth/me', (req, res) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Unauthorized, no token' });
  }

  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    const db = readDB();
    const user = db.users.find(u => u.id === decoded.id);

    if (!user) {
      return res.status(404).json({ error: 'User profile not found' });
    }

    // Don't send back password hash
    const { password, ...safeUser } = user;
    res.json({ user: safeUser });
  } catch (err) {
    res.status(401).json({ error: 'Invalid or expired token' });
  }
});


// --- MOCK AI TOOLS ENDPOINTS ---

// AI Lesson Planner
app.post('/api/ai/lesson-planner', (req, res) => {
  const { topic, subject, grade, duration, focus } = req.body;
  if (!topic || !subject) {
    return res.status(400).json({ error: 'Topic and subject are required' });
  }

  const lessonPlan = `
# AI Generated Lesson Plan
**Subject:** ${subject}  
**Topic:** ${topic}  
**Target Class:** Grade ${grade || '10'}  
**Duration:** ${duration || '45 minutes'}  
**Learning Focus:** ${focus || 'Conceptual Understanding and Application'}

---

## 1. Learning Objectives
By the end of this lesson, students will be able to:
- Explain the core concepts of **${topic}**.
- Identify and solve practical problems related to the topic.
- Critically evaluate real-world examples and formulate hypotheses.

## 2. Materials Needed
- Multi-media slide deck covering ${topic}
- Student worksheets and interactive quiz guides
- Laboratory or virtual simulator materials (if applicable)

## 3. Lesson Outline & Time Allocation

| Phase | Activity Description | Time |
| :--- | :--- | :--- |
| **Introduction & Warm-up** | Hook students with a real-life observation related to ${topic}. Ask diagnostic questions to gauge pre-requisite knowledge. | 10 mins |
| **Core Concept Delivery** | Break down the topic into three digestible modules. Use diagrams and interactive illustrations. | 15 mins |
| **Guided Practice** | Step-by-step problem-solving as a class. Highlight common pitfalls and structural thinking paths. | 10 mins |
| **Independent Practice** | Students complete a quick worksheet to test mastery. AI-guided tutor is available for scaffolding support. | 7 mins |
| **Wrap-up & Assessment** | Exit ticket quiz: 3 MCQ questions. Introduce homework tasks. | 3 mins |

## 4. Differentiated Learning Strategies
- **For struggling students:** Visual summaries and structured step-by-step templates.
- **For advanced students:** Extension prompt researching deeper applications of ${topic}.

## 5. Homework Assignment
Prepare a 1-page summary explaining the implications of ${topic} in a domain of your choosing.
  `;

  res.json({ result: lessonPlan });
});

// AI Question Paper Generator
app.post('/api/ai/question-paper', (req, res) => {
  const { subject, grade, testType, chapterFocus, questionsCount } = req.body;
  const count = parseInt(questionsCount) || 5;

  const sampleQuestions = {
    "Mathematics": [
      { q: "Solve for x in the quadratic equation: x^2 - 5x + 6 = 0.", marks: 3 },
      { q: "Prove that the sum of the angles in a triangle is always 180 degrees.", marks: 5 },
      { q: "A cylinder has a radius of 7cm and a height of 10cm. Find its total surface area.", marks: 4 },
      { q: "Evaluate the limit of (x^2 - 4)/(x - 2) as x approaches 2.", marks: 3 },
      { q: "If the probability of rolling a 6 on a biased die is 0.25, what is the probability of not rolling a 6 in three consecutive rolls?", marks: 5 }
    ],
    "Science": [
      { q: "Describe the differences between animal cells and plant cells, listing at least three unique organelles.", marks: 5 },
      { q: "Explain the law of conservation of energy with a suitable real-life example.", marks: 4 },
      { q: "What is the pH level? Explain why pure water is neutral while lemon juice is acidic.", marks: 3 },
      { q: "State Newton's Second Law of Motion and derive the mathematical equation F = ma.", marks: 5 },
      { q: "Detail the steps of the water cycle, highlighting the roles of condensation and transpiration.", marks: 4 }
    ]
  };

  const selectedList = sampleQuestions[subject] || [
    { q: `Explain the fundamental principles governing ${chapterFocus || 'the chapter'}.`, marks: 5 },
    { q: `Draw a labeled diagram illustrating key processes of ${chapterFocus || 'the topic'}.`, marks: 5 },
    { q: `Formulate a short essay detailing the historical context or scientific discovery of ${chapterFocus || 'the subject'}.`, marks: 10 },
    { q: `Solve or explain the primary problem statement associated with ${chapterFocus || 'the chapter'}.`, marks: 5 },
    { q: `Compare and contrast two major theories or models under ${chapterFocus || 'this topic'}.`, marks: 5 }
  ];

  let paperQuestions = [];
  for (let i = 0; i < count; i++) {
    const templateQ = selectedList[i % selectedList.length];
    paperQuestions.push({
      num: i + 1,
      question: templateQ.q,
      marks: templateQ.marks
    });
  }

  const paper = `
# ${testType || 'Unit Test'} - ${subject}
**Grade:** Grade ${grade || '10'}  
**Focus Area:** ${chapterFocus || 'General Curriculum'}  
**Total Marks:** ${paperQuestions.reduce((acc, q) => acc + q.marks, 0)} Marks  
**Time Allowed:** 45 minutes

---

### INSTRUCTIONS TO CANDIDATES:
1. Answer all questions clearly inside the response sheet.
2. Show all working/steps where applicable.
3. Write your name and EMIS Student ID in the spaces provided on the answer booklet.

---

### SECTION A: DESCRIPTIVE QUESTIONS

${paperQuestions.map(q => `**Question ${q.num}**  
${q.question}  
*[${q.marks} Marks]*

`).join('\n')}

**--- END OF QUESTION PAPER ---**
  `;

  res.json({ result: paper, questions: paperQuestions });
});

// AI Worksheet Generator
app.post('/api/ai/worksheet', (req, res) => {
  const { topic, grade, difficulty } = req.body;

  const worksheet = `
# Student Practice Worksheet
**Topic:** ${topic}  
**Grade:** Grade ${grade || '10'} | **Difficulty:** ${difficulty || 'Medium'}  

---

### Part 1: Quick Concept Review
Briefly write down definitions or key formulas related to **${topic}** in the box below:
\`\`\`
[                                                                         ]
\`\`\`

### Part 2: Practice Problems

1. **Question:** What is the fundamental mechanism behind ${topic}? Explain in 2 sentences.
   *Answer Hint: Focus on primary rules and core properties.*

2. **Question:** Identify and list three common real-world applications of ${topic} in daily life.
   *Answer Hint: Look at home, technology, or nature.*

3. **Question:** Solve: Assuming a standard test environment, calculate the net outcome of a system using ${topic} models.
   *Workings:*
   \\
   \\
   \\
   \\

4. **True or False:**
   - The efficiency of ${topic} systems increases linearly with scale.  **( True / False )**
   - ${topic} has no direct relationship with temperature variables.   **( True / False )**

### Part 3: Self-Evaluation Scale
Rate your confidence with ${topic} after completing this worksheet:
[ ] 🌟 Struggling (Need tutor help)
[ ] 🌟🌟 Basic (Know definitions, need practice on solving)
[ ] 🌟🌟🌟 Proficient (Can explain and solve confidently)
  `;

  res.json({ result: worksheet });
});

// AI Evaluation
app.post('/api/ai/evaluate', (req, res) => {
  const { subject, studentAnswer, rubric } = req.body;

  if (!studentAnswer) {
    return res.status(400).json({ error: 'Student answer content is required for evaluation' });
  }

  // Create standard grades based on word counts / complexity simulated
  const len = studentAnswer.trim().length;
  let score = 75;
  let feedback = "Good effort! The answer demonstrates basic conceptual knowledge.";
  let pointsOfGrowth = ["Could elaborate more with technical definitions", "Provide relevant mathematical formulas if applicable"];

  if (len > 150) {
    score = 92;
    feedback = "Excellent! You provided a highly detailed answer with superb contextual layout, solid examples, and correct terms.";
    pointsOfGrowth = ["Try to summarize the ending conclusion slightly more concisely"];
  } else if (len < 40) {
    score = 45;
    feedback = "Incomplete response. The answer lacks detail and misses core vocabulary.";
    pointsOfGrowth = ["Review basic definitions", "Ensure you explain *how* and *why* instead of just listing keywords"];
  }

  res.json({
    score,
    feedback,
    growth: pointsOfGrowth,
    rubricUsed: rubric || "Standard Concept Understanding Scale"
  });
});

// AI Tutor Chat Bot Simulation
app.post('/api/ai/tutor-chat', (req, res) => {
  const { messages, category } = req.body; // Array of { role: 'user' | 'assistant', content: string }
  
  if (!messages || messages.length === 0) {
    return res.status(400).json({ error: 'Messages are required' });
  }

  const lastUserMsg = messages[messages.length - 1].content.toLowerCase();
  
  // Custom response logic to feel super intelligent
  let reply = "I am your AI study companion. Ask me any question about your subjects or homework!";
  
  if (lastUserMsg.includes('hello') || lastUserMsg.includes('hi')) {
    reply = "Hello! I am your AI Smart Tutor. What subject are we focusing on today? We can dive into Mathematics, Science, or work on your upcoming assignments.";
  } else if (lastUserMsg.includes('math') || lastUserMsg.includes('quadratic') || lastUserMsg.includes('equation')) {
    reply = "Ah, Mathematics! Let's explore quadratic equations. Remember, the general form is ax² + bx + c = 0. We can solve it using factoring, completing the square, or the quadratic formula: x = [-b ± √(b² - 4ac)] / 2a. Would you like me to generate a practice problem for you to solve?";
  } else if (lastUserMsg.includes('science') || lastUserMsg.includes('cell') || lastUserMsg.includes('photosynthesis')) {
    reply = "Biology is fascinating! In photosynthesis, green plants absorb carbon dioxide, water, and light energy to produce glucose and oxygen: 6CO₂ + 6H₂O + light -> C₆H₁₂O₆ + 6O₂. The cell's powerhouse is the mitochondria, but plants also have chloroplasts. What specific area would you like to review?";
  } else if (lastUserMsg.includes('help') || lastUserMsg.includes('explain')) {
    reply = "Of course! Let's break it down together. First, tell me what you think the main idea is. Then, I can guide you through the details step-by-step. Learning is much easier when we go one chunk at a time!";
  } else if (lastUserMsg.includes('quiz') || lastUserMsg.includes('test')) {
    reply = "Excellent. I have created a quick quiz for you: \n\n**Question 1:** Which cell organelle is known as the powerhouse of the cell?\n- A) Nucleus\n- B) Mitochondria\n- C) Ribosome\n- D) Lysosome\n\nType your answer (A, B, C, or D) and let's check it!";
  } else {
    // General response indicating tutor capability
    reply = `That is an interesting topic: "${messages[messages.length - 1].content}". Let's explore that. In academic terms, this connects directly to critical thinking. Let me know if you want a detailed explanation, a practical worksheet, or a quick quiz to verify your understanding!`;
  }

  res.json({ reply });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Express School Portal Server running on port ${PORT}`);
});
