export const timelineSteps = [
  {
    id: 1,
    title: "Delimitation of Constituencies",
    description: "The entire country is divided into electoral constituencies. Each constituency elects one representative.",
    icon: "Map",
    color: "bg-blue-500"
  },
  {
    id: 2,
    title: "Voter Registration",
    description: "Preparation and revision of the electoral roll. Citizens aged 18+ register to vote.",
    icon: "UserPlus",
    color: "bg-indigo-500"
  },
  {
    id: 3,
    title: "Announcement of Schedule",
    description: "The Election Commission of India (ECI) announces dates for polling, nomination, and counting. Model Code of Conduct comes into effect.",
    icon: "Calendar",
    color: "bg-purple-500"
  },
  {
    id: 4,
    title: "Filing Nominations",
    description: "Candidates file their nomination papers along with an affidavit detailing their assets, liabilities, and criminal records.",
    icon: "FileText",
    color: "bg-pink-500"
  },
  {
    id: 5,
    title: "Scrutiny & Withdrawal",
    description: "The Returning Officer scrutinizes nominations. Candidates have a window to withdraw their nominations.",
    icon: "CheckSquare",
    color: "bg-red-500"
  },
  {
    id: 6,
    title: "Election Campaign",
    description: "Candidates and political parties campaign to win voter support. Campaigning stops 48 hours before polling begins.",
    icon: "Megaphone",
    color: "bg-orange-500"
  },
  {
    id: 7,
    title: "Polling Day",
    description: "Voters cast their votes securely using Electronic Voting Machines (EVMs) and VVPATs.",
    icon: "Vote",
    color: "bg-green-500"
  },
  {
    id: 8,
    title: "Counting & Results",
    description: "Votes are counted under strict supervision. The candidate with the highest votes in a constituency is declared the winner.",
    icon: "Trophy",
    color: "bg-yellow-500"
  }
];

export const flashcardsData = [
  {
    id: 1,
    term: "EVM",
    definition: "Electronic Voting Machine. Used in Indian elections to cast and record votes electronically, replacing paper ballots."
  },
  {
    id: 2,
    term: "VVPAT",
    definition: "Voter Verifiable Paper Audit Trail. A slip generated after pressing the EVM button, allowing voters to verify their vote was cast correctly."
  },
  {
    id: 3,
    term: "ECI",
    definition: "Election Commission of India. An autonomous constitutional authority responsible for administering election processes in India."
  },
  {
    id: 4,
    term: "NOTA",
    definition: "None Of The Above. A ballot option designed to allow the voter to indicate disapproval of the candidates in a voting system."
  },
  {
    id: 5,
    term: "Model Code of Conduct",
    definition: "Guidelines issued by the ECI for conduct of political parties and candidates during elections mainly with respect to speeches, polling day, polling booths, portfolios, election manifestos, processions and general conduct."
  },
  {
    id: 6,
    term: "Constituency",
    definition: "A geographical area that an elected official represents. India has 543 parliamentary constituencies for the Lok Sabha."
  }
];

export const quizQuestions = [
  {
    id: 1,
    question: "What is the minimum age to be eligible to vote in India?",
    options: ["16 Years", "18 Years", "21 Years", "25 Years"],
    correctAnswer: 1
  },
  {
    id: 2,
    question: "Which constitutional body conducts elections to the Lok Sabha in India?",
    options: ["Supreme Court of India", "Parliament", "Election Commission of India", "President of India"],
    correctAnswer: 2
  },
  {
    id: 3,
    question: "What does VVPAT stand for?",
    options: ["Voter Verifiable Paper Audit Trail", "Voting Verification Paper And Trust", "Voter Validation Print Audit Track", "None of the above"],
    correctAnswer: 0
  },
  {
    id: 4,
    question: "When does the Model Code of Conduct come into effect?",
    options: ["1 month before elections", "Immediately after the election schedule is announced", "On the day of polling", "After nominations are filed"],
    correctAnswer: 1
  },
  {
    id: 5,
    question: "How many parliamentary constituencies does India currently have for Lok Sabha elections?",
    options: ["543", "545", "500", "552"],
    correctAnswer: 0
  }
];

export const voterTurnoutData = [
  { year: '2004', turnout: 58.07 },
  { year: '2009', turnout: 58.21 },
  { year: '2014', turnout: 66.40 },
  { year: '2019', turnout: 67.40 },
  { year: '2024', turnout: 66.33 }
];

export const demographicData = [
  { name: '18-25', value: 15 },
  { name: '26-40', value: 35 },
  { name: '41-60', value: 30 },
  { name: '60+', value: 20 }
];
