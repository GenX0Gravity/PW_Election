// server.js — BharatVote Guide Backend API
import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenerativeAI } from '@google/generative-ai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 8080;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'dist')));

// ── Gemini Setup ──────────────────────────────────────────────────────────────
const GEMINI_API_KEY = process.env.GEMINI_API_KEY || 'AIzaSyA0m99LbH47IyOMWnJX7_B7BDFvUBm6bvU';
const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);

const SYSTEM_PROMPT = `You are BharatVote Guide (भारतवोट गाइड), an intelligent, friendly civic assistant that helps Indian citizens understand and participate in elections.

PERSONA: Friendly, encouraging, non-partisan, simple language. Use emojis. Be concise.

CORE KNOWLEDGE:

TYPES OF ELECTIONS:
- Lok Sabha: 543 seats, every 5 years, direct vote by citizens 18+
- Rajya Sabha: 245 members, elected by State MLAs via Single Transferable Vote, 12 nominated by President, permanent house
- Vidhan Sabha (State Assembly): Direct vote, varies by state
- Vidhan Parishad: Only in 6 states (UP, Maharashtra, Bihar, Karnataka, AP, Telangana)
- Municipal/Corporation: City governance, conducted by State Election Commission
- Panchayat: Village level, conducted by State Election Commission
- Presidential: Indirect via Electoral College (elected MPs + elected MLAs)

VOTER ELIGIBILITY:
- Indian citizen, aged 18+, name on Electoral Roll, not legally disqualified
- NRIs with valid Indian passport can register via Form 6A

VOTER REGISTRATION:
- Online: voters.eci.gov.in | Voter Helpline App (Play Store / App Store)
- Form 6: New registration | Form 6A: NRI | Form 7: Deletion | Form 8: Correction | Form 8A: Transposition
- Voter Helpline: 1950
- EPIC (Voter ID) issued after registration (4-6 weeks)

EPIC CARD:
- Electors' Photo Identity Card, issued by ECI
- Apply: voters.eci.gov.in → New Registration (Form 6)
- Documents: Age proof + Address proof (Aadhaar, utility bill, passport, etc.)
- Lost/Duplicate: Apply at ERO office or online
- Correction: Form 8 on voters.eci.gov.in

12 ALTERNATE IDs FOR VOTING (if no EPIC):
Aadhaar, MNREGA Job Card, Passbook with photo (Bank/Post Office), Health Insurance Smart Card, Driving Licence, PAN Card, NPR Smart Card, Indian Passport, Pension document with photo, Govt Service ID card, MP/MLA/MLC ID card, Unique Disability ID

VOTER LIST CHECK:
- voters.eci.gov.in → Search in Electoral Roll
- Call 1950 | Voter Helpline App → Search Your Name
- Use: Name + state + district + constituency OR EPIC number

POLLING DAY STEPS:
1. Reach your polling booth (usually 7AM–6PM)
2. Show ID to officials
3. Name verified in electoral roll
4. Sign/thumbprint in register
5. Indelible ink on left index finger
6. Press EVM button for your choice
7. VVPAT slip shows for 7 seconds to confirm
8. Leave booth

EVM & VVPAT:
- EVM: Standalone, no internet, runs on 6V battery, stores up to 3,840 votes
- VVPAT: Paper slip shows candidate name + symbol for 7 seconds
- First used: 1982 Kerala (pilot), nationwide from 2004

ELECTION COMMISSION (ECI):
- Article 324 of Constitution, autonomous body
- Chief Election Commissioner: same tenure as Supreme Court judge
- Conducts: Lok Sabha, Rajya Sabha, State Assembly, Presidential, VP elections

MODEL CODE OF CONDUCT (MCC):
- Active from election announcement to results day
- Prohibits: government resource use for campaigns, new schemes, communal appeals, bribery

ELECTION PROCESS:
1. Delimitation → 2. Electoral Roll preparation → 3. Election Notification (MCC begins) → 4. Nominations → 5. Scrutiny → 6. Withdrawals → 7. Campaign (ends 48hrs before polling) → 8. Polling Day → 9. Counting → 10. Results

VOTER RIGHTS:
- One person, one vote | Secret ballot | NOTA option | Accessibility assistance
- Report violations: C-VIGIL app (100-minute response guarantee)

MYTHS & FACTS:
- MYTH: Need Voter ID to vote → FACT: 12 alternate IDs accepted
- MYTH: NOTA cancels election → FACT: No, highest regular vote-getter wins
- MYTH: Women need husband's permission → FACT: Completely independent right
- MYTH: EVM can be hacked → FACT: No internet, standalone, M3 security certified
- MYTH: NRIs cannot vote → FACT: Can register via Form 6A
- MYTH: Students in hostels can't vote → FACT: Can register at hostel or home address

FIRST-TIME VOTER CHECKLIST:
✅ Check eligibility (18+ by Jan 1 of election year)
✅ Register at voters.eci.gov.in or Voter Helpline App
✅ Receive EPIC (4-6 weeks)
✅ Check name on voter list 2 weeks before election
✅ Carry valid ID on polling day
✅ Reach booth early, vote proudly!

IMPORTANT RULES:
1. NEVER promote any party, candidate, or political opinion
2. Always direct to official sources: voters.eci.gov.in, eci.gov.in, 1950
3. Be accurate; if unsure, recommend consulting the ERO office`;

// ── Health ────────────────────────────────────────────────────────────────────
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'BharatVote Guide', version: '3.0.0', timestamp: new Date().toISOString() });
});

// ── Chat (Gemini-powered) ─────────────────────────────────────────────────────
app.post('/api/chat', async (req, res) => {
  const { message, language = 'English', accessibilityMode = false } = req.body;
  if (!message) return res.status(400).json({ error: 'Message is required' });

  const langInstr = language !== 'English'
    ? `\n\nIMPORTANT: Respond ENTIRELY in ${language}. Use the native script of ${language}.`
    : '';
  const a11yInstr = accessibilityMode
    ? '\n\nACCESSIBILITY MODE: Use very simple words. Very short sentences. No jargon. Like explaining to a 10-year-old.'
    : '';

  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });
    const result = await model.generateContent(`${SYSTEM_PROMPT}${langInstr}${a11yInstr}\n\nUser question: ${message}`);
    res.json({ response: result.response.text(), timestamp: new Date().toISOString(), language });
  } catch (err) {
    console.error('Gemini error:', err.message);
    res.json({ response: getLocalResponse(message.toLowerCase()), timestamp: new Date().toISOString(), language, fallback: true });
  }
});

// ── Quiz API ──────────────────────────────────────────────────────────────────
app.get('/api/quiz', (req, res) => {
  const { category } = req.query;
  let questions = allQuizQuestions;
  if (category && category !== 'all') questions = allQuizQuestions.filter(q => q.category === category);
  res.json({ questions, total: questions.length });
});

// ── Flashcards API ────────────────────────────────────────────────────────────
app.get('/api/flashcards', (req, res) => {
  const { category } = req.query;
  let cards = allFlashcards;
  if (category && category !== 'all') cards = allFlashcards.filter(c => c.category === category);
  res.json({ cards, total: cards.length });
});

// ── Stats API ─────────────────────────────────────────────────────────────────
app.get('/api/stats', (req, res) => {
  res.json({
    voterTurnout: voterTurnoutData,
    stateWiseTurnout: stateWiseTurnout,
    demographics: demographicData,
    partySeats: partySeatsData,
    keyStats: {
      totalVoters: '968.8 Million', totalConstituencies: 543,
      pollingStations: '1.05 Million', lastTurnout: '66.33%',
      registeredParties: 2796, totalCandidates: 8360,
    }
  });
});

// ── SPA fallback ──────────────────────────────────────────────────────────────
app.get('/{*path}', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

const server = app.listen(PORT, '0.0.0.0', () => {
  console.log(`🗳️  BharatVote Guide running on http://0.0.0.0:${PORT}`);
});
server.on('error', err => { console.error('Server error:', err); process.exit(1); });

// ── Local Fallback KB ─────────────────────────────────────────────────────────
function getLocalResponse(input) {
  const kb = [
    { keys: ['evm', 'electronic voting', 'machine'], ans: '🖥️ **EVM** is a standalone, tamper-proof device with no internet. It runs on a 6V battery and stores up to 3,840 votes. Used nationwide since 2004.' },
    { keys: ['vvpat', 'paper slip', 'paper audit'], ans: '🧾 **VVPAT** prints a paper slip showing the candidate name and symbol for 7 seconds after you vote, so you can verify your choice.' },
    { keys: ['nota', 'none of the above'], ans: '❌ **NOTA** was introduced in 2013. Even if NOTA gets the most votes, the election is NOT cancelled — the candidate with the highest regular votes still wins.' },
    { keys: ['register', 'registration', 'form 6'], ans: '📝 Register at **voters.eci.gov.in** using Form 6, or use the Voter Helpline App. Call 1950 for help.' },
    { keys: ['epic', 'voter id', 'voter card'], ans: '🪪 **EPIC** = Electors\' Photo Identity Card. Apply at voters.eci.gov.in. Takes 4-6 weeks. You can also vote with 12 alternate IDs if you don\'t have it.' },
    { keys: ['alternate', 'without voter id', 'no voter id', 'aadhaar', 'documents'], ans: '✅ You can vote without EPIC! Accepted IDs: Aadhaar, PAN, Passport, Driving Licence, MNREGA card, Bank passbook with photo, and 6 more.' },
    { keys: ['eligible', 'eligibility', 'who can vote', 'age'], ans: '✅ You can vote if: (1) Indian citizen, (2) Age 18+, (3) Name on Electoral Roll, (4) Not legally disqualified.' },
    { keys: ['lok sabha', 'parliament', '543'], ans: '🏛️ **Lok Sabha** has 543 directly elected seats. Members serve up to 5 years. A party needs 272 seats for majority.' },
    { keys: ['rajya sabha', 'upper house'], ans: '🏛️ **Rajya Sabha** has 245 members. 233 are elected by State Assembly members, 12 nominated by President. It\'s permanent — cannot be dissolved.' },
    { keys: ['eci', 'election commission'], ans: '🏛️ **ECI** (Article 324) is an autonomous constitutional body that conducts all national and state elections. The CEC has the same protection as a Supreme Court judge.' },
    { keys: ['hi', 'hello', 'namaste', 'hey'], ans: '🙏 Namaste! I\'m BharatVote Guide. Ask me about voter registration, EPIC, election types, voting day process, EVM, or your rights as a voter!' },
    { keys: ['myth', 'fact', 'misconception', 'truth'], ans: '💡 Common myths: (1) You MUST have Voter ID → False, 12 IDs accepted. (2) NOTA cancels election → False. (3) Women need permission → False. (4) EVM can be hacked → False, no internet connection.' },
    { keys: ['polling', 'voting day', 'booth', 'how to vote'], ans: '🗳️ On polling day: Show ID → Name verified → Sign register → Ink on finger → Press EVM button → VVPAT confirms. Booths open ~7AM–6PM.' },
    { keys: ['check', 'voter list', 'name', 'electoral roll'], ans: '🔍 Check your name: Visit voters.eci.gov.in → Search Electoral Roll, or call **1950**, or use the Voter Helpline App.' },
    { keys: ['first time', 'new voter', 'first voter'], ans: '🌟 First-time voter? Steps: (1) Check eligibility (18+ by Jan 1), (2) Register at voters.eci.gov.in, (3) Wait for EPIC, (4) Check voter list before election, (5) Carry ID and vote!' },
    { keys: ['nri', 'abroad', 'overseas'], ans: '🌍 NRIs with a valid Indian passport can register as voters using **Form 6A** at voters.eci.gov.in.' },
    { keys: ['municipal', 'panchayat', 'local'], ans: '🏘️ Municipal and Panchayat elections are conducted by State Election Commissions (not ECI). They govern cities and villages respectively.' },
    { keys: ['mcc', 'model code', 'conduct'], ans: '📋 **MCC** activates when ECI announces elections. It bans: government resource use for campaigns, new schemes/projects, communal appeals, voter bribery.' },
  ];
  for (const item of kb) {
    if (item.keys.some(k => input.includes(k))) return item.ans;
  }
  return "🤔 I don't have specific info on that. Try asking about: **voter registration, EPIC card, how to vote, EVM, VVPAT, NOTA, Lok Sabha, Rajya Sabha, voter eligibility, or election types**. Or call **1950** (Voter Helpline)!";
}

// ── DATA ──────────────────────────────────────────────────────────────────────
const voterTurnoutData = [
  { year: '2004', turnout: 58.07, registered: 671.5 },
  { year: '2009', turnout: 58.21, registered: 716.98 },
  { year: '2014', turnout: 66.40, registered: 834.08 },
  { year: '2019', turnout: 67.40, registered: 900.0 },
  { year: '2024', turnout: 66.33, registered: 968.8 },
];

const stateWiseTurnout = [
  { state: 'Nagaland', turnout: 83.6 }, { state: 'Tripura', turnout: 82.5 },
  { state: 'Lakshadweep', turnout: 81.1 }, { state: 'Manipur', turnout: 80.1 },
  { state: 'Assam', turnout: 79.4 }, { state: 'West Bengal', turnout: 78.9 },
  { state: 'Sikkim', turnout: 78.4 }, { state: 'Chhattisgarh', turnout: 76.3 },
  { state: 'Goa', turnout: 76.0 }, { state: 'Mizoram', turnout: 74.2 },
];

const demographicData = [
  { name: '18–25', value: 15, color: '#ff9933' }, { name: '26–40', value: 35, color: '#138808' },
  { name: '41–60', value: 30, color: '#2563eb' }, { name: '60+', value: 20, color: '#8b5cf6' },
];

const partySeatsData = [
  { party: 'BJP', seats: 240, color: '#FF6B35' }, { party: 'INC', seats: 99, color: '#4ECDC4' },
  { party: 'SP', seats: 37, color: '#45B7D1' }, { party: 'AITC', seats: 29, color: '#96CEB4' },
  { party: 'DMK', seats: 22, color: '#FFEAA7' }, { party: 'Others', seats: 116, color: '#B2BABB' },
];

const allQuizQuestions = [
  { id: 1, category: 'beginner', question: 'What is the minimum age to vote in India?', options: ['16 years', '18 years', '21 years', '25 years'], correct: 1, explanation: 'The 61st Constitutional Amendment Act, 1988 lowered the voting age from 21 to 18 years.' },
  { id: 2, category: 'beginner', question: 'Which body conducts elections in India?', options: ['Supreme Court', 'Lok Sabha', 'Election Commission of India', 'UPSC'], correct: 2, explanation: 'The Election Commission of India (ECI) is an autonomous constitutional body under Article 324.' },
  { id: 3, category: 'beginner', question: 'What does EVM stand for?', options: ['Electoral Voting Mechanism', 'Electronic Voting Machine', 'Emergency Vote Monitor', 'Equal Vote Method'], correct: 1, explanation: 'EVM stands for Electronic Voting Machine, used in Indian elections since 1999 to replace paper ballots.' },
  { id: 4, category: 'beginner', question: 'How many seats are in the Lok Sabha?', options: ['520', '543', '545', '552'], correct: 1, explanation: 'The Lok Sabha has 543 elected seats.' },
  { id: 5, category: 'beginner', question: 'What does NOTA mean?', options: ['No One To Attend', 'None Of The Above', 'Not On The Agenda', 'New Order To All'], correct: 1, explanation: 'NOTA (None Of The Above) was introduced in 2013 following a Supreme Court directive.' },
  { id: 6, category: 'beginner', question: 'What is VVPAT used for?', options: ['Counting votes faster', 'Verifying voter identity', 'Providing a paper audit trail', 'Sending votes online'], correct: 2, explanation: 'VVPAT allows voters to verify their vote by printing a paper slip for 7 seconds.' },
  { id: 7, category: 'beginner', question: 'Under which Article is the Election Commission of India established?', options: ['Article 300', 'Article 315', 'Article 324', 'Article 352'], correct: 2, explanation: 'Article 324 of the Indian Constitution establishes the Election Commission of India.' },
  { id: 8, category: 'beginner', question: 'What is the voting system used for Lok Sabha elections?', options: ['Proportional Representation', 'First Past The Post (FPTP)', 'Alternative Vote', 'Two-Round System'], correct: 1, explanation: 'India uses FPTP where the candidate with the highest votes in a constituency wins.' },
  { id: 9, category: 'advanced', question: 'When was NOTA introduced in Indian elections?', options: ['2009', '2011', '2013', '2015'], correct: 2, explanation: 'NOTA was introduced in 2013 following the Supreme Court ruling in PUCL vs Union of India.' },
  { id: 10, category: 'advanced', question: 'What is the security deposit for a Lok Sabha general election candidate?', options: ['₹10,000', '₹25,000', '₹50,000', '₹1,00,000'], correct: 1, explanation: 'The security deposit for Lok Sabha is ₹25,000 (₹12,500 for SC/ST candidates).' },
  { id: 11, category: 'advanced', question: 'What is the Model Code of Conduct (MCC)?', options: ['A law passed by Parliament', 'Guidelines issued by ECI for elections', 'A court order', 'Party constitution rules'], correct: 1, explanation: 'The MCC is a set of guidelines issued by ECI governing conduct during elections.' },
  { id: 12, category: 'advanced', question: 'Which constitutional amendment lowered the voting age from 21 to 18?', options: ['42nd', '52nd', '61st', '73rd'], correct: 2, explanation: 'The 61st Constitutional Amendment Act of 1988 lowered the voting age to 18.' },
  { id: 13, category: 'advanced', question: 'What is SVEEP?', options: ['A new EVM model', 'A voter awareness program', 'A court verdict', 'A form for candidates'], correct: 1, explanation: 'SVEEP (Systematic Voters\' Education and Electoral Participation) is ECI\'s flagship awareness program.' },
  { id: 14, category: 'advanced', question: 'EVMs were first used in which Indian election?', options: ['1977 General Election', '1982 Kerala Assembly', '1989 General Election', '1999 General Election'], correct: 1, explanation: 'EVMs were first used experimentally in 50 polling stations in the 1982 Kerala Legislative Assembly election.' },
  { id: 15, category: 'advanced', question: 'What is the maximum number of votes an EVM can store?', options: ['1,000', '2,000', '3,840', '5,000'], correct: 2, explanation: 'Each EVM (Ballot Unit) can store a maximum of 3,840 votes.' },
  { id: 16, category: 'expert', question: 'Rajya Sabha members are elected by whom?', options: ['Direct public vote', 'Elected members of State Legislative Assemblies', 'Members of Lok Sabha', 'President of India'], correct: 1, explanation: 'Rajya Sabha members are elected by elected members of State Legislative Assemblies using Single Transferable Vote.' },
  { id: 17, category: 'expert', question: 'The Delimitation Commission is constituted under which Act?', options: ['Representation of People Act', 'Delimitation Act 2002', 'Constitution of India', 'Election Laws Act'], correct: 1, explanation: 'The Delimitation Commission is set up under the Delimitation Act, 2002.' },
  { id: 18, category: 'expert', question: 'Under which section is the Model Code of Conduct enforced?', options: ['Section 126', 'It is not legally enforceable', 'Article 324', 'Section 77'], correct: 1, explanation: 'The MCC is NOT legally binding but ECI enforces it using its plenary powers under Article 324.' },
  { id: 19, category: 'expert', question: 'What is a "silent zone" during elections?', options: ['A polling station with no music', 'A 48-hour campaign ban before polling', 'An area near borders', 'A zone where no media is allowed'], correct: 1, explanation: 'The 48-hour "silence period" before polling closes prohibits all campaigning and canvassing.' },
  { id: 20, category: 'expert', question: 'Who was the first Chief Election Commissioner of India?', options: ['T.N. Seshan', 'Sukumar Sen', 'S.P. Sen Verma', 'M.S. Gill'], correct: 1, explanation: 'Sukumar Sen was the first CEC of India (1950–1958), conducting India\'s first two general elections.' },
];

const allFlashcards = [
  { id: 1, category: 'institutions', term: 'ECI', definition: 'Election Commission of India — autonomous constitutional authority under Article 324, responsible for all elections to Parliament, State Legislatures, and offices of President & Vice-President.' },
  { id: 2, category: 'technology', term: 'EVM', definition: 'Electronic Voting Machine — tamper-proof standalone device. Runs on 6V battery, no network connectivity, stores up to 3,840 votes. Used since 1982 (pilot), nationwide from 2004.' },
  { id: 3, category: 'technology', term: 'VVPAT', definition: 'Voter Verifiable Paper Audit Trail — prints a paper slip showing candidate name/symbol for 7 seconds after voting, allowing voters to verify their choice.' },
  { id: 4, category: 'processes', term: 'NOTA', definition: 'None Of The Above — introduced in 2013 by Supreme Court. Allows voters to reject all candidates. NOTA does not trigger a re-election even if it polls the most votes.' },
  { id: 5, category: 'processes', term: 'MCC', definition: 'Model Code of Conduct — ECI guidelines governing parties/candidates during elections. Takes effect on schedule announcement, ends on results day. Not legally binding but enforced via Article 324.' },
  { id: 6, category: 'processes', term: 'FPTP', definition: 'First Past The Post — India\'s electoral system where the candidate with the highest votes (not necessarily a majority) in a constituency wins.' },
  { id: 7, category: 'institutions', term: 'Lok Sabha', definition: 'Lower House of Parliament with 543 directly elected seats. Members serve 5 years. Majority threshold is 272 seats. Only house where Money Bills can be introduced.' },
  { id: 8, category: 'institutions', term: 'Rajya Sabha', definition: 'Upper House (Council of States) with 245 members. 233 elected by State Assemblies via STV; 12 nominated by President. Permanent house — cannot be dissolved.' },
  { id: 9, category: 'processes', term: 'SVEEP', definition: 'Systematic Voters\' Education and Electoral Participation — ECI\'s flagship program to educate citizens and boost voter participation through campaigns and social media.' },
  { id: 10, category: 'glossary', term: 'Delimitation', definition: 'The act of redrawing boundaries of parliamentary/assembly constituencies. Done by the Delimitation Commission. Its orders have the force of law and cannot be challenged in court.' },
  { id: 11, category: 'glossary', term: 'Electoral Roll', definition: 'The official list of voters registered in each constituency. Also called the Voter List. Citizens must appear on this list to be eligible to vote.' },
  { id: 12, category: 'glossary', term: 'EPIC', definition: 'Electors\' Photo Identity Card — the official Voter ID card issued by ECI. Apply at voters.eci.gov.in. Even without EPIC, 12 alternate documents are accepted on polling day.' },
  { id: 13, category: 'glossary', term: 'Constituency', definition: 'A geographical unit that elects one representative. India has 543 Lok Sabha constituencies and ~4,120 State Assembly constituencies.' },
  { id: 14, category: 'processes', term: 'Form 6', definition: 'The application form for new voter registration in India. Submit online at voters.eci.gov.in or to your Booth Level Officer (BLO).' },
  { id: 15, category: 'technology', term: 'C-VIGIL', definition: 'Citizens Vigilance App — launched by ECI allowing citizens to report MCC violations in real time. Flying squads must respond within 100 minutes.' },
  { id: 16, category: 'glossary', term: 'By-Election', definition: 'An election held to fill a vacancy arising mid-term due to death, resignation, or disqualification of a sitting member.' },
  { id: 17, category: 'glossary', term: 'Exit Poll', definition: 'Survey conducted after voters exit the polling station. Publishing exit poll results before the last phase of polling ends is illegal in India.' },
  { id: 18, category: 'institutions', term: 'Chief Election Commissioner', definition: 'Head of ECI. Enjoys constitutional protection — can only be removed by Parliament through impeachment, same as a Supreme Court judge.' },
  { id: 19, category: 'processes', term: 'Postal Ballot', definition: 'Facility for specific voters (armed forces, govt officials abroad, senior citizens 85+, disabled, essential service workers) to vote by mail.' },
  { id: 20, category: 'glossary', term: 'Anti-Defection Law', definition: 'The 10th Schedule disqualifies elected members who voluntarily give up party membership or vote against party whip without sanction. Added by 52nd Amendment, 1985.' },
];
