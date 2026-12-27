// Course settings shared by index.html, exams.html and exams/server.py (which reads the JSON part below).
window.HUB = {
  key: 'alg',                       // localStorage prefix and progress-file name
  name: 'Algebra',
  mark: '∈',
  course: 'Algebraic Structures in Computer Science',
  eyebrow: 'University of Bucharest · 2026–2027 · Dumitru I. Stamate',
  teacher: 'Dumitru I. Stamate',
  lede: 'All the course and seminar notes from group 151 in one place, each handwritten page typed out and explained in plain words. Then drill the exercise types, take the quizzes and write practice tests with model solutions.',
  port: 8644,
  examInfo: '<p>From Stamate&#39;s <a href="https://cursuri.fmi.unibuc.ro/api/uploads/ab8ee8ec-e292-4484-80d6-c34e6a9b820c.pdf" target="_blank" rel="noopener">2026–2027 syllabus</a>: written exam out of 10 (1 point is free), plus 0–2 points from the seminar; the sum is capped at 10 and rounded, and you need a final 5.</p><p>Course order in the syllabus: … rings, ideals and factor rings (7), fields (8), <b>groups (9), permutation groups (10)</b>, semigroups and monoids (11). The class notes here stop at fields, so groups and permutations should come next. All five papers from earlier years have both.</p>',
  search: ['injective', 'equivalence class', 'partition', 'Bezout', 'congruence', 'Z_n', 'polynomial'],
  credit: 'Notes taken in class by Daniel Rusu (group 151) and shared in his <a href="https://github.com/DanielRusu25/Collage-Classes" target="_blank" rel="noopener">Collage-Classes</a> repository; the tutoring notes come from <a href="https://151fmi.com/teachers/stamate" target="_blank" rel="noopener">151fmi.com</a>. The notes are not verified for correctness: where they contain a mistake, the explanation says so.'
};
