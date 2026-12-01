// Shared item bank and scoring constants.
// Loaded by index.html (student questionnaire) and dashboard.html (teacher view).

// Paste the Apps Script web app URL here to collect anonymous results. Leave "" to turn collection off.
var RESULTS_ENDPOINT = "https://script.google.com/macros/s/AKfycbw1t3Z9ntpLJIRVh1eDPv8ik8TBhLHEKCf74nQ-rjwa6RdYtcIy_8dgBBqHWmPtUiKc/exec";

// Each item: a, b = statements; ext = which option is the external choice ("a" or "b"), or null for filler; d = domain.
var ITEMS = [
  { a: "Students today do their best work when instructors give them lots of structure.", b: "Students today do their best work when instructors give them lots of freedom.", ext: null },
  { a: "When I do poorly on an exam, it’s usually because I didn’t prepare the right way.", b: "Some exams are so unpredictable that studying hard barely makes a difference.", ext: "b", d: "school" },
  { a: "Grades often depend more on which professor you get than on how much you learn.", b: "In most courses, the grade you get reflects the work you put in.", ext: "a", d: "school" },
  { a: "A lot of the bad things that happen to students are just bad luck.", b: "Most of my setbacks can be traced back to choices I made.", ext: "a", d: "luck" },
  { a: "Landing a good internship mostly comes down to preparation and persistence.", b: "Landing a good internship is mostly about knowing the right people at the right time.", ext: "b", d: "work" },
  { a: "As a student, there’s not much I can do to change how my campus or community is run.", b: "When students organize and speak up, they can change campus and local decisions.", ext: "a", d: "society" },
  { a: "People tend to like me when I make the effort to be a good friend.", b: "Whether people like you is mostly out of your hands.", ext: "b", d: "people" },
  { a: "I learn best by reading and taking notes.", b: "I learn best by trying things out hands-on.", ext: null },
  { a: "What’s going to happen in my life will happen no matter what I do.", b: "Making a decision and acting on it works better for me than waiting to see how fate plays out.", ext: "a", d: "luck" },
  { a: "Voters, including young voters, have real influence on what governments do.", b: "A small number of powerful people run things, and ordinary people have little say.", ext: "b", d: "society" },
  { a: "Sometimes I can’t figure out how instructors arrive at the grades they give.", b: "There’s a clear connection between how hard I study and the grades I get.", ext: "a", d: "school" },
  { a: "Successful people mostly got there through hard work; luck played a small part.", b: "Becoming successful is largely a matter of getting the right breaks.", ext: "b", d: "work" },
  { a: "Planning ahead usually pays off, because I can make my plans happen.", b: "It isn’t worth planning too far ahead, because so much comes down to luck.", ext: "b", d: "luck" },
  { a: "A good class discussion teaches me more than a good lecture.", b: "A good lecture teaches me more than a good class discussion.", ext: null },
  { a: "Recessions, wars, and global crises are things ordinary people can’t really influence.", b: "When enough people get involved, major crises can be prevented or made less severe.", ext: "a", d: "society" },
  { a: "If someone doesn’t get along with me, I can usually figure out what’s going wrong.", b: "Some people just won’t like you, no matter how you act around them.", ext: "b", d: "people" },
  { a: "In group projects, the grade mostly reflects how well the group organized itself.", b: "In group projects, your grade mostly depends on who you get stuck with.", ext: "b", d: "school" },
  { a: "Day to day, it often feels like things just happen to me.", b: "Day to day, I feel like I’m the one steering where my life goes.", ext: "a", d: "luck" },
  { a: "It’s better to know a little about a lot of things.", b: "It’s better to know a lot about one thing.", ext: null },
  { a: "Becoming a leader, like a club president or team captain, mostly depends on ability and effort.", b: "Becoming a leader mostly depends on who you know and being in the right place.", ext: "b", d: "work" },
  { a: "Unfairness in big institutions gets corrected when people pay attention and push back.", b: "There’s little point in trying to fight unfairness in big institutions.", ext: "b", d: "society" },
  { a: "Finding good friends in college mostly comes down to luck, like who your roommate is or which dorm you land in.", b: "Building a good group of friends in college comes from putting yourself out there.", ext: "a", d: "people" },
  { a: "Students who struggle in a course usually haven’t used the help that’s available to them.", b: "Students who struggle in a course are often dealing with circumstances they can’t control.", ext: "b", d: "school" },
  { a: "I’d rather have a few close friends.", b: "I’d rather have a large circle of acquaintances.", ext: null },
  { a: "Choosing a major often comes down to chance, like a random class you happened to take.", b: "My major and career path will mostly come from choices I deliberately make.", ext: "a", d: "luck" },
  { a: "At most jobs, getting a raise or promotion depends mainly on how well you do the work.", b: "At most jobs, raises and promotions go to whoever the boss happens to like.", ext: "b", d: "work" },
  { a: "Early classes are worth it because they free up the rest of the day.", b: "Later classes are worth it because I can sleep in.", ext: null },
  { a: "Most people don’t realize how much their lives are shaped by forces they can’t control.", b: "People shape their own lives more than they give themselves credit for.", ext: "a", d: "society" },
  { a: "When a friendship falls apart, there’s usually something I could have done differently.", b: "Friendships end for reasons nobody really controls; people just drift apart.", ext: "b", d: "people" }
];

var DOMAINS = [
  { key: "school", label: "School and grades" },
  { key: "work", label: "Work and success" },
  { key: "people", label: "Friends and relationships" },
  { key: "luck", label: "Luck and life direction" },
  { key: "society", label: "Politics and society" }
];

// Twenge, Zhang & Im (2004): US college student means. SD approximated from the reported 0.80 SD shift.
var NORMS = { m1960: 8.70, m2002: 11.96, sd: 4.1 };
var MAX = 23;
