# sat-question-game

**Glyphbound**: an SAT practice game where you battle and catch ink creatures by answering realistic digital-SAT questions (Reading & Writing and Math).

Open `index.html` in a browser to play. No build step.

All questions are modeled on one full digital-SAT practice test (2 Reading & Writing modules + 2 Math modules). Each original question has **three new questions** at the same difficulty: one close to the original, one asking the same skill a different way (different context or format: table, graph, word problem, bare equation), and often one from a neighboring skill. Every question is original; nothing is copied from the test.

- `rwp1.js`, `rwp2.js`: Reading & Writing Module 1 (questions 1–14, 15–27), 81 questions
- `rwp3.js`, `rwp4.js`: Reading & Writing Module 2, the harder module (questions 1–14, 15–27), 81 questions
- `rwm.js`, `mathm.js`: three new questions for each question missed on SAT Practice 7 (21 reading and writing, 21 math templates), each keeping the original's skill, difficulty and trap
- `mathp1.js`: Math Module 1, 66 templates (also defines the official math skill names, so it loads first)
- `mathp2.js`: Math Module 2, the harder module, 66 templates
- Math numbers are randomized on every attempt.
- `g3d.js`: the 3D battle arena and 3D glyph models (three.js r128 from cdnjs); falls back to flat sprites without WebGL
- `mon.js`: creatures and moves · `hints.js`, `tips.js`: hints and strategy tips
