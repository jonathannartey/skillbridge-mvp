// All course and quiz data for the prototype.
// In a production version this would come from a backend API.

const COURSES = [
  {
    id: "data-entry",
    title: "Data Entry Basics",
    description: "Learn to type accurately, use spreadsheets, and enter data without errors.",
    duration: "5 minutes",
    lessons: [
      "Why accurate data entry matters in every business.",
      "Using a spreadsheet: rows, columns, and cells.",
      "Typing tips: posture, speed vs accuracy.",
      "Checking your work: common data entry errors."
    ],
    quiz: [
      {
        question: "What is the most important rule in data entry?",
        options: ["Speed", "Accuracy", "Using a mouse", "Typing with one hand"],
        answer: 1
      },
      {
        question: "In a spreadsheet, what is a 'cell'?",
        options: ["A row", "A column", "The box where a row and column meet", "A file"],
        answer: 2
      },
      {
        question: "Which is a common data entry error?",
        options: ["Double-checking", "Typing the wrong number", "Saving the file", "Using a keyboard"],
        answer: 1
      },
      {
        question: "Why should you double-check your work?",
        options: ["To waste time", "To catch mistakes", "To impress your boss", "To type faster"],
        answer: 1
      },
      {
        question: "What does 'accuracy' mean in data entry?",
        options: ["Entering data quickly", "Entering data correctly", "Entering data at all", "Entering data in a spreadsheet"],
        answer: 1
      }
    ]
  },
  {
    id: "social-media",
    title: "Social Media Management",
    description: "Learn to manage a business page, schedule posts, and reply to customers.",
    duration: "5 minutes",
    lessons: [
      "Why businesses need a social media presence.",
      "Creating a simple content plan.",
      "Writing posts that get engagement.",
      "Handling customer replies professionally."
    ],
    quiz: [
      {
        question: "Why do businesses use social media?",
        options: ["To waste time", "To reach customers", "To play games", "To avoid work"],
        answer: 1
      },
      {
        question: "What is a content plan?",
        options: ["A list of what to post and when", "A type of phone", "A social media platform", "A customer complaint"],
        answer: 0
      },
      {
        question: "How should you reply to a customer complaint?",
        options: ["Ignore it", "Argue back", "Reply politely and offer help", "Delete the comment"],
        answer: 2
      },
      {
        question: "Which post is most likely to get engagement?",
        options: ["A blurry photo with no text", "A clear photo with a helpful caption", "A blank post", "A post in a foreign language"],
        answer: 1
      },
      {
        question: "What does 'engagement' mean on social media?",
        options: ["Likes, comments and shares", "How many followers you have", "How long you spend online", "How many posts you make"],
        answer: 0
      }
    ]
  },
  {
    id: "basic-coding",
    title: "Basic Coding",
    description: "Understand how websites work and write your first simple lines of code.",
    duration: "5 minutes",
    lessons: [
      "What code is and what it does.",
      "HTML: the structure of a web page.",
      "CSS: how a page looks.",
      "Your first line of code."
    ],
    quiz: [
      {
        question: "What does HTML stand for?",
        options: ["HyperText Markup Language", "High Tech Modern Language", "Home Tool Markup Language", "Hyperlink Text Making Language"],
        answer: 0
      },
      {
        question: "What does HTML do?",
        options: ["Styles a page", "Structures a page", "Stores data", "Sends emails"],
        answer: 1
      },
      {
        question: "What does CSS do?",
        options: ["Structures a page", "Styles a page", "Stores data", "Sends emails"],
        answer: 1
      },
      {
        question: "Which of these is a valid HTML tag?",
        options: ["<p>", "{p}", "[p]", "(p)"],
        answer: 0
      },
      {
        question: "What is the first step to building a website?",
        options: ["Buy a domain", "Write the structure (HTML)", "Advertise", "Hire staff"],
        answer: 1
      }
    ]
  },
  {
    id: "pos-operation",
    title: "POS Operation",
    description: "Learn to use a point-of-sale system: process sales, handle cash, and issue receipts.",
    duration: "5 minutes",
    lessons: [
      "What a POS system is and where it is used.",
      "Processing a sale step by step.",
      "Handling cash and giving change.",
      "Issuing receipts and closing the till."
    ],
    quiz: [
      {
        question: "What does POS stand for?",
        options: ["Point of Sale", "Power of Sale", "Place of Sale", "Price of Sale"],
        answer: 0
      },
      {
        question: "What is the first step when processing a sale?",
        options: ["Give change", "Enter the items being bought", "Print the receipt", "Close the till"],
        answer: 1
      },
      {
        question: "Why must you count change carefully?",
        options: ["To avoid giving the wrong amount", "To waste time", "To impress the customer", "To close the till faster"],
        answer: 0
      },
      {
        question: "What should you do at the end of the day?",
        options: ["Leave the till open", "Close the till and count the cash", "Go home without checking", "Delete all sales"],
        answer: 1
      },
      {
        question: "What is a receipt?",
        options: ["A type of cash", "A record of a sale", "A POS machine", "A customer's name"],
        answer: 1
      }
    ]
  }
];

// Sample candidates for the employer dashboard (pre-loaded for demo).
const SAMPLE_CANDIDATES = [
  { name: "Y5", badges: ["Data Entry Basics", "POS Operation"], testRequested: false },
  { name: "Y6", badges: ["Social Media Management", "Basic Coding"], testRequested: false },
  { name: "Y7", badges: ["Data Entry Basics"], testRequested: false }
];

// Expose to other scripts
window.COURSES = COURSES;
window.SAMPLE_CANDIDATES = SAMPLE_CANDIDATES;