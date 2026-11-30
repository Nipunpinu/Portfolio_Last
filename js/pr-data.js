/**
 * Verified S&AI Open-Source Coursework Contribution Records
 * Official Repository: https://github.com/S-AI-Projects/Python-programming-exercises
 * Contributor Profile: https://github.com/Nipunpinu
 * Source of truth: GitHub PR Inspection (Coursework Submissions)
 */

const PR_CONTRIBUTIONS = [
  {
    prNumber: 107,
    taskId: "R28-T021",
    questionNumber: 43,
    title: "R28-T021: fix Question 43 tuple indexing bug, add explanation and automated checker",
    url: "https://github.com/S-AI-Projects/Python-programming-exercises/pull/107",
    status: "Open",
    branch: "student/e26b07f0634",
    summary: "Addressed Question 43 tuple indexing logic, added explanatory notes on zero-based indexing, and added a verification script.",
    taskDescription: "Completed assigned Task 1 (Fixes #3). Updated Question 43 in the markdown exercises to correct tuple indexing in the published example, added clear explanations for 0-indexed sequence access, and added local check script in work/R28-T021/check.py.",
    technicalRationale: "Clarifies tuple sequence indexing rules for students learning Python data structures, ensuring correct element extraction without index errors.",
    filesAffected: [
      "100+ Python challenging programming exercises for Python 3.md",
      "work/R28-T021/check.py",
      "work/R28-T021/inputs.json",
      "work/R28-T021/evidence.md"
    ]
  },
  {
    prNumber: 108,
    taskId: "R28-T022",
    questionNumber: 44,
    title: "R28-T022: explain exact-match precondition, add boundary cases, and automated checker",
    url: "https://github.com/S-AI-Projects/Python-programming-exercises/pull/108",
    status: "Open",
    branch: "R28-T022",
    summary: "Documented exact-match preconditions for Question 44 and added boundary case checks.",
    taskDescription: "Improved Question 44 explanation (Fixes #25) by describing exact-match string preconditions, preserving published examples, adding smallest-input test cases, and implementing automated validation in work/R28-T022/check.py.",
    technicalRationale: "Explaining boundary conditions helps prevent silent bugs when handling edge-case inputs like empty or single-character strings.",
    filesAffected: [
      "100+ Python challenging programming exercises for Python 3.md",
      "work/R28-T022/check.py",
      "work/R28-T022/inputs.json",
      "work/R28-T022/evidence.md"
    ]
  },
  {
    prNumber: 109,
    taskId: "R28-T023",
    questionNumber: 53,
    title: "R28-T023: compare class-based and functional methods, document object state & checker",
    url: "https://github.com/S-AI-Projects/Python-programming-exercises/pull/109",
    status: "Open",
    branch: "R28-T023",
    summary: "Documented Rectangle class instance attributes and provided a functional alternative for comparison.",
    taskDescription: "Updated Question 53 (Fixes #26) to illustrate how class instance attributes are defined and accessed via self, contrasting this with a simple functional approach for the same calculation.",
    technicalRationale: "Helps learners contrast object-oriented encapsulation with straightforward function calls for simple geometric calculations.",
    filesAffected: [
      "100+ Python challenging programming exercises for Python 3.md",
      "work/R28-T023/check.py",
      "work/R28-T023/inputs.json",
      "work/R28-T023/evidence.md"
    ]
  },
  {
    prNumber: 110,
    taskId: "R28-T024",
    questionNumber: 49,
    title: "R28-T024: explain map iterator invariant and domain bounds for Question 49",
    url: "https://github.com/S-AI-Projects/Python-programming-exercises/pull/110",
    status: "Open",
    branch: "R28-T024",
    summary: "Explained Python 3 map() iterator behavior and why wrapping in list() is required to view values.",
    taskDescription: "Clarified Question 49 (Fixes #27) by documenting that Python 3 map() returns an iterator rather than a list, explaining why printing the map object outputs its reference, and adding domain checks.",
    technicalRationale: "Directly addresses a common point of confusion for beginners transitioning between Python versions regarding lazy iterator evaluation.",
    filesAffected: [
      "100+ Python challenging programming exercises for Python 3.md",
      "work/R28-T024/check.py",
      "work/R28-T024/inputs.json",
      "work/R28-T024/evidence.md"
    ]
  },
  {
    prNumber: 111,
    taskId: "R28-T025",
    questionNumber: 68,
    title: "R28-T025: Enhances Question 68 in 100+ Python challenging programming exercises for Python 3.md.",
    url: "https://github.com/S-AI-Projects/Python-programming-exercises/pull/111",
    status: "Open",
    branch: "R28-T025",
    summary: "Explained generator yield keyword usage and loop execution flow for even numbers.",
    taskDescription: "Enhanced Question 68 (Fixes #28) by explaining how EvenGenerator(n) uses yield to produce numbers up to n, detailing loop termination, and adding an automated validation script.",
    technicalRationale: "Provides a step-by-step walkthrough of generator function execution flow and loop counter behavior.",
    filesAffected: [
      "100+ Python challenging programming exercises for Python 3.md",
      "work/R28-T025/check.py",
      "work/R28-T025/inputs.json",
      "work/R28-T025/evidence.md"
    ]
  },
  {
    prNumber: 112,
    taskId: "R28-T026",
    questionNumber: 6,
    title: "R28-T026: Clarify Question 6 formula and verify its example",
    url: "https://github.com/S-AI-Projects/Python-programming-exercises/pull/112",
    status: "Open",
    branch: "R28-T026",
    summary: "Broke down formula calculation steps for Q = sqrt((2*C*D)/H) with sample inputs.",
    taskDescription: "Clarified Question 6 (Fixes #29) by breaking down the formula calculation steps, explaining square root and rounding behavior, and adding a script that extracts and checks the example from markdown.",
    technicalRationale: "Ensures mathematical operations and rounding steps are clearly understood when converting user input into calculated output.",
    filesAffected: [
      "100+ Python challenging programming exercises for Python 3.md",
      "work/R28-T026/check.py",
      "work/R28-T026/inputs.json",
      "work/R28-T026/evidence.md"
    ]
  },
  {
    prNumber: 114,
    taskId: "R28-T027",
    questionNumber: 42,
    title: "R28-T027: explain tuple slicing with verified derivation",
    url: "https://github.com/S-AI-Projects/Python-programming-exercises/pull/114",
    status: "Open",
    branch: "R28-T027",
    summary: "Explained basic tuple slicing syntax tuple[start:stop] and half-tuple extraction.",
    taskDescription: "Documented Question 42 (Fixes #30) tuple slicing steps to extract the first and second half of a tuple, verified markdown code blocks, and added a local test runner.",
    technicalRationale: "Reinforces slice index boundaries and sequence partitioning rules in Python.",
    filesAffected: [
      "100+ Python challenging programming exercises for Python 3.md",
      "work/R28-T027/check.py",
      "work/R28-T027/inputs.json",
      "work/R28-T027/evidence.md"
    ]
  },
  {
    prNumber: 115,
    taskId: "R28-T028",
    questionNumber: 61,
    title: "R28-T028: Clarify Unicode strings and bytes in Question 61",
    url: "https://github.com/S-AI-Projects/Python-programming-exercises/pull/115",
    status: "Open",
    branch: "R28-T028",
    summary: "Documented the difference between Unicode strings and raw bytes in Python 3.",
    taskDescription: "Updated Question 61 (Fixes #31) by explaining that Python 3 strings are Unicode text by default, distinguishing text str from byte literals, and adding verification tests.",
    technicalRationale: "Provides clear guidance on string types in Python 3 compared to Python 2 conventions.",
    filesAffected: [
      "100+ Python challenging programming exercises for Python 3.md",
      "work/R28-T028/check.py",
      "work/R28-T028/inputs.json",
      "work/R28-T028/evidence.md"
    ]
  },
  {
    prNumber: 116,
    taskId: "R28-T029",
    questionNumber: 66,
    title: "R28-T029: Clarifies recursive Fibonacci behavior and complexity in Question 66",
    url: "https://github.com/S-AI-Projects/Python-programming-exercises/pull/116",
    status: "Open",
    branch: "R28-T029",
    summary: "Documented recursive call branching in the Fibonacci function and counted recursive calls.",
    taskDescription: "Explained Question 66 (Fixes #32) naive recursion for Fibonacci numbers, documenting how repeated function calls occur for the same subproblems without altering the published code.",
    technicalRationale: "Illustrates the recursive branching process and why naive recursion makes repeated function calls.",
    filesAffected: [
      "100+ Python challenging programming exercises for Python 3.md",
      "work/R28-T029/check.py",
      "work/R28-T029/inputs.json",
      "work/R28-T029/evidence.md"
    ]
  },
  {
    prNumber: 117,
    taskId: "R28-T030",
    questionNumber: 62,
    title: "R28-T030: Clarifies Question 62's Python 2 Unicode conversion and provides Python 3 solution",
    url: "https://github.com/S-AI-Projects/Python-programming-exercises/pull/117",
    status: "Open",
    branch: "R28-T030",
    summary: "Updated obsolete Python 2 unicode() explanation with standard Python 3 string behavior.",
    taskDescription: "Clarified Question 62 (Fixes #33) by explaining that unicode() is not a built-in in Python 3 because input() returns a str (Unicode text) directly, adding automated check tests.",
    technicalRationale: "Removes outdated Python 2 built-in references that throw NameError in Python 3 environments.",
    filesAffected: [
      "100+ Python challenging programming exercises for Python 3.md",
      "work/R28-T020/check.py",
      "work/R28-T030/inputs.json",
      "work/R28-T030/evidence.md"
    ]
  }
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { PR_CONTRIBUTIONS };
}
