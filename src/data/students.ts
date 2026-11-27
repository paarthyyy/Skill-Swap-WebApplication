export type Student = {
  id: string;
  name: string;
  college: string;
  course: string;
  year: string;
  bio: string;
  teaches: string[];
  learns: string[];
  rating: number;
  sessions: number;
  match: number;
  category: Category;
};

export type Category = "Tech" | "Design" | "Music" | "Languages" | "Academics" | "Fitness";
export const categories: Category[] = ["Tech", "Design", "Music", "Languages", "Academics", "Fitness"];

export const me = {
  name: "Aarav Mehta",
  college: "IIT Bombay",
  course: "B.Tech Computer Science, 3rd year",
  bio: "Full-stack tinkerer who loves turning ideas into apps. I can help you ship your first React project, and I'm trying to finally learn guitar and conversational Spanish.",
  teaches: ["React", "Python", "Data Structures", "Git & GitHub"],
  learns: ["Guitar", "Spanish", "UI Design", "Public Speaking"],
  credits: 42,
  earned: 68,
  spent: 26,
  matches: 12,
};

export const students: Student[] = [
  { id: "s1", name: "Priya Sharma", college: "NID Ahmedabad", course: "Communication Design", year: "2nd year", bio: "Designer obsessed with typography and clean interfaces.", teaches: ["UI Design", "Figma", "Illustration"], learns: ["React", "Python"], rating: 4.9, sessions: 34, match: 96, category: "Design" },
  { id: "s2", name: "Diego Fernández", college: "Delhi University", course: "B.A. Spanish", year: "3rd year", bio: "Native Spanish speaker from Madrid on exchange in Delhi.", teaches: ["Spanish", "Salsa"], learns: ["Data Structures", "Git & GitHub"], rating: 4.8, sessions: 21, match: 92, category: "Languages" },
  { id: "s3", name: "Rohan Iyer", college: "BITS Pilani", course: "B.E. Electronics", year: "4th year", bio: "Plays in a college rock band. Patient teacher for absolute beginners.", teaches: ["Guitar", "Music Theory"], learns: ["Python", "Machine Learning"], rating: 4.7, sessions: 18, match: 89, category: "Music" },
  { id: "s4", name: "Ananya Reddy", college: "Christ University", course: "BBA", year: "2nd year", bio: "Debate club captain and TEDx speaker.", teaches: ["Public Speaking", "Debate", "Pitching"], learns: ["React", "Excel"], rating: 5.0, sessions: 40, match: 87, category: "Academics" },
  { id: "s5", name: "Kabir Singh", college: "IIT Delhi", course: "B.Tech Mechanical", year: "3rd year", bio: "Calisthenics coach and early-morning runner.", teaches: ["Calisthenics", "Running"], learns: ["UI Design", "Photography"], rating: 4.6, sessions: 15, match: 74, category: "Fitness" },
  { id: "s6", name: "Meera Nair", college: "St. Xavier's Mumbai", course: "B.Sc Mathematics", year: "3rd year", bio: "Makes calculus feel friendly. Also learning to code.", teaches: ["Calculus", "Statistics", "Linear Algebra"], learns: ["Python", "Git & GitHub"], rating: 4.9, sessions: 29, match: 85, category: "Academics" },
  { id: "s7", name: "Yuki Tanaka", college: "Ashoka University", course: "Liberal Arts", year: "2nd year", bio: "Japanese exchange student who loves anime and film.", teaches: ["Japanese", "Video Editing"], learns: ["Hindi", "Guitar"], rating: 4.8, sessions: 12, match: 71, category: "Languages" },
  { id: "s8", name: "Arjun Patel", college: "VIT Vellore", course: "B.Tech IT", year: "4th year", bio: "Cloud and DevOps nerd. Can explain Docker in 10 minutes.", teaches: ["Docker", "AWS", "Linux"], learns: ["Public Speaking", "Spanish"], rating: 4.7, sessions: 26, match: 82, category: "Tech" },
];

export const transactions = [
  { id: "t1", label: "Taught React basics to Priya Sharma", amount: 5, date: "Nov 26, 2026" },
  { id: "t2", label: "Guitar lesson with Rohan Iyer", amount: -4, date: "Nov 25, 2026" },
  { id: "t3", label: "Taught Python to Meera Nair", amount: 6, date: "Nov 23, 2026" },
  { id: "t4", label: "Spanish session with Diego Fernández", amount: -3, date: "Nov 21, 2026" },
  { id: "t5", label: "Git workshop for 4 students", amount: 12, date: "Nov 18, 2026" },
  { id: "t6", label: "Public speaking session with Ananya Reddy", amount: -4, date: "Nov 15, 2026" },
  { id: "t7", label: "Welcome bonus", amount: 10, date: "Nov 1, 2026" },
];

export const activity = [
  { id: "a1", text: "Priya Sharma accepted your swap request", time: "2h ago", kind: "match" },
  { id: "a2", text: "You earned 5 credits for teaching React", time: "1d ago", kind: "credit" },
  { id: "a3", text: "Rohan Iyer sent you a message", time: "1d ago", kind: "message" },
  { id: "a4", text: "New Spark: Diego Fernández (92% match)", time: "2d ago", kind: "match" },
] as const;

export type Message = { from: "me" | "them"; text: string; time: string };
export const conversations: { id: string; studentId: string; messages: Message[] }[] = [
  { id: "c1", studentId: "s1", messages: [
    { from: "them", text: "Hey Aarav! Thanks for the React session yesterday 🙌", time: "10:02" },
    { from: "me", text: "Anytime! Your component structure is already looking great.", time: "10:05" },
    { from: "them", text: "Want to do a Figma session this weekend in return?", time: "10:06" },
  ] },
  { id: "c2", studentId: "s3", messages: [
    { from: "them", text: "Bring your guitar on Thursday, we'll start with chords.", time: "Yesterday" },
    { from: "me", text: "Perfect, see you at the music room at 5!", time: "Yesterday" },
  ] },
  { id: "c3", studentId: "s2", messages: [
    { from: "them", text: "¡Hola! Ready for our first Spanish session?", time: "Mon" },
  ] },
  { id: "c4", studentId: "s6", messages: [
    { from: "me", text: "I've shared the Python notebook with you.", time: "Sun" },
    { from: "them", text: "Got it, thank you so much!", time: "Sun" },
  ] },
];

export const getStudent = (id: string) => students.find((s) => s.id === id);
