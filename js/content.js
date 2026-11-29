/* =====================================================================
   CONTENT  —  every paper, tute, note, video and game on the site
   ---------------------------------------------------------------------
   HOW TO ADD SOMETHING NEW
   1. Copy one { ... }, block below (including the comma after it).
   2. Paste it at the end of the list, before the final  ];
   3. Change the values.

   FIELDS
     id        a unique number (just use the next number)
     title     what children see
     type      papers | tutes | notes | short | videos | games
     grade     1 to 11
     syllabus  local | cambridge | edexcel
     medium    si (Sinhala) | en (English)
               Cambridge and Edexcel are always "en"
     subject   the ENGLISH subject name, written exactly as in settings.js
               e.g. "Mathematics" (Sinhala medium shows the Sinhala name)
     year      optional, for past papers
     term      Local past papers only: 1, 2 or 3 (First, Second, Third Term)
     lesson    optional lesson number from lessons.js (not for past papers)
     file      for PDFs: put the PDF in its folder inside  files/
               files / Syllabus / Medium (Local only) / Grade / Subject / Type
               e.g. "files/Local/Sinhala Medium/Grade 5/Scholarship/Past Papers/2024.pdf"
                    "files/Cambridge/Grade 7/Science/Notes/cells.pdf"
     video     for ONE lesson video: a YouTube link
               ("https://www.youtube.com/watch?v=abc123") or a video file
               path ("files/Cambridge/Grade 3/Science/Videos/plants.mp4")
     playlist  for a LESSON PLAYLIST: a YouTube playlist link
               ("https://www.youtube.com/playlist?list=PL...")
               Leave "" empty to show it as "coming soon".
     game      for games: "balloon-sums", "word-match" or "maths-quest"
               (maths-quest uses the grade's questions in js/maths-quiz.js)
     level     for balloon-sums: 1 (easy) to 4 (hard)
     about     one short sentence

   TIP: the Admin panel (admin.html) can build this whole file for you.
   Add or edit items there, then press "Copy content.js" and paste it
   over this file.

   All items below are SAMPLE entries so you can see how the site works.
   The PDF files and video links are not real yet. Replace them with
   your own.
   ===================================================================== */

window.LMS_CONTENT = [
  { id: 1,  title: "Counting 1 to 20 worksheet", type: "tutes", grade: 1, medium: "en", syllabus: "local", subject: "Mathematics", file: "files/Local/English Medium/Grade 1/Mathematics/Tutes/counting-1-20.pdf", about: "Count the pictures and colour the right number." },
  { id: 2,  title: "අකුරු හඳුනා ගනිමු", type: "notes", grade: 1, medium: "si", syllabus: "local", subject: "Sinhala", file: "files/Local/Sinhala Medium/Grade 1/Sinhala/Notes/akuru.pdf", about: "Sinhala letters with pictures to trace." },
  { id: 3,  title: "Balloon Sums: up to 10", type: "games", grade: 1, medium: "en", syllabus: "local", subject: "Mathematics", game: "balloon-sums", level: 1, about: "Pop the balloon with the right answer." },
  { id: 4,  title: "Opposites word match", type: "games", grade: 1, medium: "si", syllabus: "local", subject: "English", game: "word-match", about: "Find the pairs of opposite words." },
  { id: 5,  title: "Phonics song: letter sounds", type: "videos", grade: 1, medium: "en", syllabus: "cambridge", subject: "English", video: "", about: "Sing along to every letter sound." },

  { id: 6,  title: "Adding within 20", type: "tutes", grade: 2, medium: "en", syllabus: "cambridge", subject: "Mathematics", file: "files/Cambridge/Grade 2/Mathematics/Tutes/adding-20.pdf", about: "Number lines and picture sums." },
  { id: 7,  title: "පරිසරය: අපේ ගෙවත්ත", type: "notes", grade: 2, medium: "si", syllabus: "local", subject: "Environment", file: "files/Local/Sinhala Medium/Grade 2/Environment/Notes/gewaththa.pdf", about: "Plants and animals in our garden." },
  { id: 8,  title: "Balloon Sums: up to 20", type: "games", grade: 2, medium: "en", syllabus: "local", subject: "Mathematics", game: "balloon-sums", level: 2, about: "Faster balloons, bigger numbers." },

  { id: 9,  title: "Term test paper 2024", type: "papers", grade: 3, medium: "si", syllabus: "local", subject: "Mathematics", year: 2024, file: "files/Local/Sinhala Medium/Grade 3/Mathematics/Past Papers/term-2024-si.pdf", about: "Third term test, Western Province." },
  { id: 10, title: "Shapes all around us", type: "short", grade: 3, medium: "en", syllabus: "edexcel", subject: "Mathematics", file: "files/Edexcel/Grade 3/Mathematics/Short Notes/shapes.pdf", about: "One page of 2D and 3D shapes." },
  { id: 11, title: "How plants drink water", type: "videos", grade: 3, medium: "en", syllabus: "cambridge", subject: "Science", video: "", about: "A short experiment with celery and colour." },

  { id: 12, title: "Times tables 2 to 5", type: "short", grade: 4, medium: "en", syllabus: "local", subject: "Mathematics", file: "files/Local/English Medium/Grade 4/Mathematics/Short Notes/tables.pdf", about: "Pin it on the wall and practise daily." },
  { id: 13, title: "Balloon Sums: add and take away", type: "games", grade: 4, medium: "en", syllabus: "local", subject: "Mathematics", game: "balloon-sums", level: 3, about: "Plus and minus up to 50." },
  { id: 14, title: "සිංහල රචනා ලියමු", type: "tutes", grade: 4, medium: "si", syllabus: "local", subject: "Sinhala", file: "files/Local/Sinhala Medium/Grade 4/Sinhala/Tutes/rachana.pdf", about: "Short essay practice with examples." },

  { id: 15, title: "Scholarship exam paper 2024", type: "papers", grade: 5, medium: "si", syllabus: "local", subject: "Scholarship", year: 2024, file: "files/Local/Sinhala Medium/Grade 5/Scholarship/Past Papers/scholarship-2024-si.pdf", about: "Grade 5 scholarship, paper I and II." },
  { id: 16, title: "Scholarship exam paper 2024", type: "papers", grade: 5, medium: "en", syllabus: "local", subject: "Scholarship", year: 2024, file: "files/Local/English Medium/Grade 5/Scholarship/Past Papers/scholarship-2024-en.pdf", about: "Grade 5 scholarship, English medium." },
  { id: 17, title: "Scholarship exam paper 2023", type: "papers", grade: 5, medium: "si", syllabus: "local", subject: "Scholarship", year: 2023, file: "files/Local/Sinhala Medium/Grade 5/Scholarship/Past Papers/scholarship-2023-si.pdf", about: "Grade 5 scholarship, paper I and II." },
  { id: 18, title: "Scholarship model paper set 1", type: "tutes", grade: 5, medium: "si", syllabus: "local", subject: "Scholarship", file: "files/Local/Sinhala Medium/Grade 5/Scholarship/Tutes/model-1.pdf", about: "Timed practice, 60 questions." },
  { id: 19, title: "Fractions made easy", type: "notes", grade: 5, medium: "en", syllabus: "cambridge", subject: "Mathematics", file: "files/Cambridge/Grade 5/Mathematics/Notes/fractions.pdf", about: "Pizza pictures explain every step." },
  { id: 20, title: "Times tables challenge", type: "games", grade: 5, medium: "en", syllabus: "local", subject: "Mathematics", game: "balloon-sums", level: 4, about: "Multiply fast and pop the balloon." },

  { id: 22, title: "Checkpoint practice paper", type: "papers", grade: 6, medium: "en", syllabus: "cambridge", subject: "Science", year: 2023, file: "files/Cambridge/Grade 6/Science/Past Papers/checkpoint-sci.pdf", about: "Lower secondary science practice." },
  { id: 23, title: "ඉතිහාසය: අනුරාධපුර යුගය", type: "short", grade: 6, medium: "si", syllabus: "local", subject: "History", file: "files/Local/Sinhala Medium/Grade 6/History/Short Notes/anuradhapura.pdf", about: "Key kings and places on one page." },

  { id: 24, title: "Algebra first steps", type: "videos", grade: 7, medium: "en", syllabus: "edexcel", subject: "Mathematics", video: "", about: "Letters that stand for numbers." },
  { id: 25, title: "විද්‍යාව: සෛලය", type: "notes", grade: 7, medium: "si", syllabus: "local", subject: "Science", file: "files/Local/Sinhala Medium/Grade 7/Science/Notes/cell.pdf", about: "Plant and animal cells compared." },

  { id: 26, title: "Second term paper 2024", type: "papers", grade: 8, medium: "en", syllabus: "local", subject: "Mathematics", year: 2024, term: 2, file: "files/Local/English Medium/Grade 8/Mathematics/Past Papers/term2-2024.pdf", about: "With marking scheme." },
  { id: 27, title: "Forces and motion", type: "tutes", grade: 8, medium: "en", syllabus: "edexcel", subject: "Science", file: "files/Edexcel/Grade 8/Science/Tutes/forces.pdf", about: "Worked examples and practice." },

  { id: 28, title: "Chemical reactions", type: "short", grade: 9, medium: "en", syllabus: "cambridge", subject: "Science", file: "files/Cambridge/Grade 9/Science/Short Notes/reactions.pdf", about: "Reaction types in one table." },
  { id: 29, title: "ගණිතය: වීජ ගණිතය", type: "tutes", grade: 9, medium: "si", syllabus: "local", subject: "Mathematics", file: "files/Local/Sinhala Medium/Grade 9/Mathematics/Tutes/algebra-si.pdf", about: "Algebra practice with answers." },

  { id: 30, title: "IGCSE Maths specimen paper", type: "papers", grade: 10, medium: "en", syllabus: "edexcel", subject: "Mathematics", year: 2023, file: "files/Edexcel/Grade 10/Mathematics/Past Papers/igcse-maths.pdf", about: "Paper 1H with mark scheme." },
  { id: 31, title: "Electricity explained", type: "videos", grade: 10, medium: "en", syllabus: "cambridge", subject: "Physics", video: "", about: "Current, voltage and resistance." },
  { id: 32, title: "ඉතිහාසය: කෙටි සටහන්", type: "short", grade: 10, medium: "si", syllabus: "local", subject: "History", file: "files/Local/Sinhala Medium/Grade 10/History/Short Notes/history-short.pdf", about: "Lesson summaries for revision." },

  { id: 33, title: "G.C.E. O/L Mathematics 2024", type: "papers", grade: 11, medium: "si", syllabus: "local", subject: "Mathematics", year: 2024, file: "files/Local/Sinhala Medium/Grade 11/Mathematics/Past Papers/ol-maths-2024-si.pdf", about: "Paper I and II." },
  { id: 34, title: "G.C.E. O/L Science 2024", type: "papers", grade: 11, medium: "en", syllabus: "local", subject: "Science", year: 2024, file: "files/Local/English Medium/Grade 11/Science/Past Papers/ol-science-2024-en.pdf", about: "English medium, with answers." },
  { id: 35, title: "IGCSE Biology past paper", type: "papers", grade: 11, medium: "en", syllabus: "cambridge", subject: "Biology", year: 2023, file: "files/Cambridge/Grade 11/Biology/Past Papers/igcse-bio.pdf", about: "Paper 4, extended." },
  { id: 36, title: "O/L Maths formula sheet", type: "short", grade: 11, medium: "en", syllabus: "local", subject: "Mathematics", file: "files/Local/English Medium/Grade 11/Mathematics/Short Notes/formulas.pdf", about: "Every formula you need on one page." },

  { id: 37, title: "Stage 1 number bonds", type: "tutes", grade: 1, medium: "en", syllabus: "cambridge", subject: "Mathematics", file: "files/Cambridge/Grade 1/Mathematics/Tutes/cambridge-number-bonds.pdf", about: "Make 10 in different ways." },
  { id: 38, title: "Balloon Sums: up to 10", type: "games", grade: 1, medium: "en", syllabus: "cambridge", subject: "Mathematics", game: "balloon-sums", level: 1, about: "Pop the balloon with the right answer." },
  { id: 39, title: "Living and non-living things", type: "notes", grade: 2, medium: "en", syllabus: "edexcel", subject: "Science", file: "files/Edexcel/Grade 2/Science/Notes/living-things.pdf", about: "Sort pictures into two groups." },
  { id: 40, title: "Times tables challenge", type: "games", grade: 4, medium: "en", syllabus: "edexcel", subject: "Mathematics", game: "balloon-sums", level: 4, about: "Multiply fast and pop the balloon." },
  { id: 41, title: "Global Perspectives: our community", type: "tutes", grade: 5, medium: "en", syllabus: "cambridge", subject: "Global Perspectives", file: "files/Cambridge/Grade 5/Global Perspectives/Tutes/gp-community.pdf", about: "Research task with a planning sheet." },
  { id: 42, title: "පරිසරය: ශාක හා සතුන්", type: "short", grade: 5, medium: "si", syllabus: "local", subject: "Environment", file: "files/Local/Sinhala Medium/Grade 5/Environment/Short Notes/plants-animals-si.pdf", about: "Quick revision for the scholarship exam." },
  { id: 43, title: "Grade 5 scholarship practice", type: "games", grade: 5, medium: "si", syllabus: "local", subject: "Scholarship", game: "balloon-sums", level: 3, about: "Quick sums to warm up for the exam." },
  { id: 44, title: "Checkpoint English practice", type: "papers", grade: 9, medium: "en", syllabus: "cambridge", subject: "English", year: 2024, file: "files/Cambridge/Grade 9/English/Past Papers/checkpoint-english.pdf", about: "Reading and writing papers." },

  { id: 45, title: "Fractions: full lesson playlist", type: "videos", grade: 5, medium: "en", syllabus: "cambridge", subject: "Mathematics", playlist: "", about: "Six short lessons, from halves to equivalent fractions." },
  { id: 46, title: "ශිෂ්‍යත්ව ගණිතය: පාඩම් මාලාව", type: "videos", grade: 5, medium: "si", syllabus: "local", subject: "Scholarship", playlist: "", about: "Lesson-by-lesson maths for the scholarship exam." },
  { id: 47, title: "O/L Science: revision playlist", type: "videos", grade: 11, medium: "en", syllabus: "local", subject: "Science", playlist: "", about: "Every unit revised in short videos." },
  { id: 48, title: "Number bonds to 10", type: "videos", grade: 1, medium: "si", syllabus: "local", subject: "Mathematics", video: "", about: "Count and make ten with beads." },
  { id: 49, title: "IGCSE Algebra: full playlist", type: "videos", grade: 10, medium: "en", syllabus: "edexcel", subject: "Mathematics", playlist: "", about: "Expanding, factorising and solving equations." },
  { id: 50, title: "Word match: opposites", type: "games", grade: 2, medium: "en", syllabus: "edexcel", subject: "English", game: "word-match", about: "Match each word with its opposite." },

  // Maths Quest games, one per grade, questions in js/maths-quiz.js
  { id: 406, title: "Maths Quest: Grade 6", type: "games", grade: 6, medium: "en", syllabus: "local", subject: "Mathematics", game: "maths-quest", about: "Quiz questions from every Grade 6 Maths lesson. Pick a lesson or play them all." },
  { id: 407, title: "Maths Quest: Grade 7", type: "games", grade: 7, medium: "en", syllabus: "local", subject: "Mathematics", game: "maths-quest", about: "Quiz questions from every Grade 7 Maths lesson. Pick a lesson or play them all." },
  { id: 408, title: "Maths Quest: Grade 8", type: "games", grade: 8, medium: "en", syllabus: "local", subject: "Mathematics", game: "maths-quest", about: "Quiz questions from every Grade 8 Maths lesson. Pick a lesson or play them all." },
  { id: 409, title: "Maths Quest: Grade 9", type: "games", grade: 9, medium: "en", syllabus: "local", subject: "Mathematics", game: "maths-quest", about: "Quiz questions from every Grade 9 Maths lesson. Pick a lesson or play them all." },

  // Grade 6 Mathematics short notes, one PDF per lesson
  { id: 51, title: "Short note", type: "short", grade: 6, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 1, file: "files/Local/English Medium/Grade 6/Mathematics/Short Notes/01-whole-numbers.pdf", about: "Lesson 1: Whole Numbers. PDF to open or download." },
  { id: 52, title: "Short note", type: "short", grade: 6, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 2, file: "files/Local/English Medium/Grade 6/Mathematics/Short Notes/02-number-sentences.pdf", about: "Lesson 2: Number Sentences. PDF to open or download." },
  { id: 53, title: "Short note", type: "short", grade: 6, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 3, file: "files/Local/English Medium/Grade 6/Mathematics/Short Notes/03-addition-and-subtraction.pdf", about: "Lesson 3: Addition and Subtraction. PDF to open or download." },
  { id: 54, title: "Short note", type: "short", grade: 6, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 4, file: "files/Local/English Medium/Grade 6/Mathematics/Short Notes/04-multiplication-and-division.pdf", about: "Lesson 4: Multiplication and Division. PDF to open or download." },
  { id: 55, title: "Short note", type: "short", grade: 6, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 5, file: "files/Local/English Medium/Grade 6/Mathematics/Short Notes/05-common-fractions.pdf", about: "Lesson 5: Common Fractions. PDF to open or download." },
  { id: 56, title: "Short note", type: "short", grade: 6, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 6, file: "files/Local/English Medium/Grade 6/Mathematics/Short Notes/06-decimals.pdf", about: "Lesson 6: Decimals. PDF to open or download." },
  { id: 57, title: "Short note", type: "short", grade: 6, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 7, file: "files/Local/English Medium/Grade 6/Mathematics/Short Notes/07-time.pdf", about: "Lesson 7: Time. PDF to open or download." },
  { id: 58, title: "Short note", type: "short", grade: 6, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 8, file: "files/Local/English Medium/Grade 6/Mathematics/Short Notes/08-measurement.pdf", about: "Lesson 8: Measurement. PDF to open or download." },
  { id: 59, title: "Short note", type: "short", grade: 6, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 9, file: "files/Local/English Medium/Grade 6/Mathematics/Short Notes/09-length-mass-capacity.pdf", about: "Lesson 9: Length, Mass and Capacity. PDF to open or download." },
  { id: 60, title: "Short note", type: "short", grade: 6, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 10, file: "files/Local/English Medium/Grade 6/Mathematics/Short Notes/10-temperature.pdf", about: "Lesson 10: Temperature. PDF to open or download." },
  { id: 61, title: "Short note", type: "short", grade: 6, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 11, file: "files/Local/English Medium/Grade 6/Mathematics/Short Notes/11-percentages.pdf", about: "Lesson 11: Percentages. PDF to open or download." },
  { id: 62, title: "Short note", type: "short", grade: 6, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 12, file: "files/Local/English Medium/Grade 6/Mathematics/Short Notes/12-geometry.pdf", about: "Lesson 12: Geometry. PDF to open or download." },
  { id: 63, title: "Short note", type: "short", grade: 6, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 13, file: "files/Local/English Medium/Grade 6/Mathematics/Short Notes/13-two-dimensional-shapes.pdf", about: "Lesson 13: Two-Dimensional Shapes. PDF to open or download." },
  { id: 64, title: "Short note", type: "short", grade: 6, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 14, file: "files/Local/English Medium/Grade 6/Mathematics/Short Notes/14-three-dimensional-objects.pdf", about: "Lesson 14: Three-Dimensional Objects. PDF to open or download." },
  { id: 65, title: "Short note", type: "short", grade: 6, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 15, file: "files/Local/English Medium/Grade 6/Mathematics/Short Notes/15-symmetry.pdf", about: "Lesson 15: Symmetry. PDF to open or download." },
  { id: 66, title: "Short note", type: "short", grade: 6, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 16, file: "files/Local/English Medium/Grade 6/Mathematics/Short Notes/16-transformations.pdf", about: "Lesson 16: Transformations. PDF to open or download." },
  { id: 67, title: "Short note", type: "short", grade: 6, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 17, file: "files/Local/English Medium/Grade 6/Mathematics/Short Notes/17-perimeter-area-volume.pdf", about: "Lesson 17: Perimeter, Area and Volume. PDF to open or download." },
  { id: 68, title: "Short note", type: "short", grade: 6, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 18, file: "files/Local/English Medium/Grade 6/Mathematics/Short Notes/18-data-handling.pdf", about: "Lesson 18: Data Handling. PDF to open or download." },
  { id: 69, title: "Short note", type: "short", grade: 6, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 19, file: "files/Local/English Medium/Grade 6/Mathematics/Short Notes/19-probability.pdf", about: "Lesson 19: Probability. PDF to open or download." },
  { id: 70, title: "Short note", type: "short", grade: 6, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 20, file: "files/Local/English Medium/Grade 6/Mathematics/Short Notes/20-numeric-patterns.pdf", about: "Lesson 20: Numeric Patterns. PDF to open or download." },
  { id: 71, title: "Short note", type: "short", grade: 6, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 21, file: "files/Local/English Medium/Grade 6/Mathematics/Short Notes/21-position-and-movement.pdf", about: "Lesson 21: Position and Movement. PDF to open or download." },

  // Grade 7 Mathematics short notes, one PDF per lesson
  { id: 101, title: "Short note", type: "short", grade: 7, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 1, file: "files/Local/English Medium/Grade 7/Mathematics/Short Notes/01-bilateral-symmetry.pdf", about: "Lesson 1: Bilateral Symmetry. PDF to open or download." },
  { id: 102, title: "Short note", type: "short", grade: 7, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 2, file: "files/Local/English Medium/Grade 7/Mathematics/Short Notes/02-sets.pdf", about: "Lesson 2: Sets. PDF to open or download." },
  { id: 103, title: "Short note", type: "short", grade: 7, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 3, file: "files/Local/English Medium/Grade 7/Mathematics/Short Notes/03-operations-on-whole-numbers.pdf", about: "Lesson 3: Operations on Whole Numbers. PDF to open or download." },
  { id: 104, title: "Short note", type: "short", grade: 7, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 4, file: "files/Local/English Medium/Grade 7/Mathematics/Short Notes/04-factors-and-multiples.pdf", about: "Lesson 4: Factors and Multiples. PDF to open or download." },
  { id: 105, title: "Short note", type: "short", grade: 7, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 5, file: "files/Local/English Medium/Grade 7/Mathematics/Short Notes/05-indices.pdf", about: "Lesson 5: Indices. PDF to open or download." },
  { id: 106, title: "Short note", type: "short", grade: 7, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 6, file: "files/Local/English Medium/Grade 7/Mathematics/Short Notes/06-time.pdf", about: "Lesson 6: Time. PDF to open or download." },
  { id: 107, title: "Short note", type: "short", grade: 7, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 7, file: "files/Local/English Medium/Grade 7/Mathematics/Short Notes/07-parallel-straight-lines.pdf", about: "Lesson 7: Parallel Straight Lines. PDF to open or download." },
  { id: 108, title: "Short note", type: "short", grade: 7, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 8, file: "files/Local/English Medium/Grade 7/Mathematics/Short Notes/08-directed-numbers.pdf", about: "Lesson 8: Directed Numbers. PDF to open or download." },
  { id: 109, title: "Short note", type: "short", grade: 7, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 9, file: "files/Local/English Medium/Grade 7/Mathematics/Short Notes/09-angles.pdf", about: "Lesson 9: Angles. PDF to open or download." },
  { id: 110, title: "Short note", type: "short", grade: 7, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 10, file: "files/Local/English Medium/Grade 7/Mathematics/Short Notes/10-fractions.pdf", about: "Lesson 10: Fractions. PDF to open or download." },
  { id: 111, title: "Short note", type: "short", grade: 7, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 11, file: "files/Local/English Medium/Grade 7/Mathematics/Short Notes/11-decimals.pdf", about: "Lesson 11: Decimals. PDF to open or download." },
  { id: 112, title: "Short note", type: "short", grade: 7, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 12, file: "files/Local/English Medium/Grade 7/Mathematics/Short Notes/12-algebraic-expressions.pdf", about: "Lesson 12: Algebraic Expressions. PDF to open or download." },
  { id: 113, title: "Short note", type: "short", grade: 7, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 13, file: "files/Local/English Medium/Grade 7/Mathematics/Short Notes/13-mass.pdf", about: "Lesson 13: Mass. PDF to open or download." },
  { id: 114, title: "Short note", type: "short", grade: 7, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 14, file: "files/Local/English Medium/Grade 7/Mathematics/Short Notes/14-rectilinear-plane-figures.pdf", about: "Lesson 14: Rectilinear Plane Figures. PDF to open or download." },
  { id: 115, title: "Short note", type: "short", grade: 7, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 15, file: "files/Local/English Medium/Grade 7/Mathematics/Short Notes/15-equations-and-formulae.pdf", about: "Lesson 15: Equations and Formulae. PDF to open or download." },
  { id: 116, title: "Short note", type: "short", grade: 7, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 16, file: "files/Local/English Medium/Grade 7/Mathematics/Short Notes/16-length.pdf", about: "Lesson 16: Length. PDF to open or download." },
  { id: 117, title: "Short note", type: "short", grade: 7, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 17, file: "files/Local/English Medium/Grade 7/Mathematics/Short Notes/17-area.pdf", about: "Lesson 17: Area. PDF to open or download." },
  { id: 118, title: "Short note", type: "short", grade: 7, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 18, file: "files/Local/English Medium/Grade 7/Mathematics/Short Notes/18-circles.pdf", about: "Lesson 18: Circles. PDF to open or download." },
  { id: 119, title: "Short note", type: "short", grade: 7, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 19, file: "files/Local/English Medium/Grade 7/Mathematics/Short Notes/19-volume.pdf", about: "Lesson 19: Volume. PDF to open or download." },
  { id: 120, title: "Short note", type: "short", grade: 7, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 20, file: "files/Local/English Medium/Grade 7/Mathematics/Short Notes/20-liquid-measurements.pdf", about: "Lesson 20: Liquid Measurements. PDF to open or download." },
  { id: 121, title: "Short note", type: "short", grade: 7, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 21, file: "files/Local/English Medium/Grade 7/Mathematics/Short Notes/21-ratios.pdf", about: "Lesson 21: Ratios. PDF to open or download." },
  { id: 122, title: "Short note", type: "short", grade: 7, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 22, file: "files/Local/English Medium/Grade 7/Mathematics/Short Notes/22-percentages.pdf", about: "Lesson 22: Percentages. PDF to open or download." },
  { id: 123, title: "Short note", type: "short", grade: 7, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 23, file: "files/Local/English Medium/Grade 7/Mathematics/Short Notes/23-cartesian-plane.pdf", about: "Lesson 23: Cartesian Plane. PDF to open or download." },
  { id: 124, title: "Short note", type: "short", grade: 7, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 24, file: "files/Local/English Medium/Grade 7/Mathematics/Short Notes/24-construction-of-plane-figures.pdf", about: "Lesson 24: Construction of Plane Figures. PDF to open or download." },
  { id: 125, title: "Short note", type: "short", grade: 7, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 25, file: "files/Local/English Medium/Grade 7/Mathematics/Short Notes/25-solids.pdf", about: "Lesson 25: Solids. PDF to open or download." },
  { id: 126, title: "Short note", type: "short", grade: 7, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 26, file: "files/Local/English Medium/Grade 7/Mathematics/Short Notes/26-data-representation-and-interpretation.pdf", about: "Lesson 26: Data Representation and Interpretation. PDF to open or download." },
  { id: 127, title: "Short note", type: "short", grade: 7, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 27, file: "files/Local/English Medium/Grade 7/Mathematics/Short Notes/27-scale-diagrams.pdf", about: "Lesson 27: Scale Diagrams. PDF to open or download." },
  { id: 128, title: "Short note", type: "short", grade: 7, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 28, file: "files/Local/English Medium/Grade 7/Mathematics/Short Notes/28-tessellation.pdf", about: "Lesson 28: Tessellation. PDF to open or download." },
  { id: 129, title: "Short note", type: "short", grade: 7, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 29, file: "files/Local/English Medium/Grade 7/Mathematics/Short Notes/29-likelihood-of-an-event.pdf", about: "Lesson 29: Likelihood of an Event. PDF to open or download." },

  // Grade 8 Mathematics short notes, one PDF per lesson
  { id: 201, title: "Short note", type: "short", grade: 8, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 1, file: "files/Local/English Medium/Grade 8/Mathematics/Short Notes/01-number-patterns.pdf", about: "Lesson 1: Number Patterns. PDF to open or download." },
  { id: 202, title: "Short note", type: "short", grade: 8, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 2, file: "files/Local/English Medium/Grade 8/Mathematics/Short Notes/02-perimeter.pdf", about: "Lesson 2: Perimeter. PDF to open or download." },
  { id: 203, title: "Short note", type: "short", grade: 8, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 3, file: "files/Local/English Medium/Grade 8/Mathematics/Short Notes/03-angles.pdf", about: "Lesson 3: Angles. PDF to open or download." },
  { id: 204, title: "Short note", type: "short", grade: 8, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 4, file: "files/Local/English Medium/Grade 8/Mathematics/Short Notes/04-directed-numbers.pdf", about: "Lesson 4: Directed Numbers. PDF to open or download." },
  { id: 205, title: "Short note", type: "short", grade: 8, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 5, file: "files/Local/English Medium/Grade 8/Mathematics/Short Notes/05-algebraic-expressions.pdf", about: "Lesson 5: Algebraic Expressions. PDF to open or download." },
  { id: 206, title: "Short note", type: "short", grade: 8, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 6, file: "files/Local/English Medium/Grade 8/Mathematics/Short Notes/06-solids.pdf", about: "Lesson 6: Solids. PDF to open or download." },
  { id: 207, title: "Short note", type: "short", grade: 8, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 7, file: "files/Local/English Medium/Grade 8/Mathematics/Short Notes/07-factors.pdf", about: "Lesson 7: Factors. PDF to open or download." },
  { id: 208, title: "Short note", type: "short", grade: 8, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 8, file: "files/Local/English Medium/Grade 8/Mathematics/Short Notes/08-square-root.pdf", about: "Lesson 8: Square Root. PDF to open or download." },
  { id: 209, title: "Short note", type: "short", grade: 8, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 9, file: "files/Local/English Medium/Grade 8/Mathematics/Short Notes/09-mass.pdf", about: "Lesson 9: Mass. PDF to open or download." },
  { id: 210, title: "Short note", type: "short", grade: 8, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 10, file: "files/Local/English Medium/Grade 8/Mathematics/Short Notes/10-indices.pdf", about: "Lesson 10: Indices. PDF to open or download." },
  { id: 211, title: "Short note", type: "short", grade: 8, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 11, file: "files/Local/English Medium/Grade 8/Mathematics/Short Notes/11-symmetry.pdf", about: "Lesson 11: Symmetry. PDF to open or download." },
  { id: 212, title: "Short note", type: "short", grade: 8, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 12, file: "files/Local/English Medium/Grade 8/Mathematics/Short Notes/12-triangles-and-quadrilaterals.pdf", about: "Lesson 12: Triangles and Quadrilaterals. PDF to open or download." },
  { id: 213, title: "Short note", type: "short", grade: 8, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 13, file: "files/Local/English Medium/Grade 8/Mathematics/Short Notes/13-fractions-i.pdf", about: "Lesson 13: Fractions I. PDF to open or download." },
  { id: 214, title: "Short note", type: "short", grade: 8, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 14, file: "files/Local/English Medium/Grade 8/Mathematics/Short Notes/14-fractions-ii.pdf", about: "Lesson 14: Fractions II. PDF to open or download." },
  { id: 215, title: "Short note", type: "short", grade: 8, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 15, file: "files/Local/English Medium/Grade 8/Mathematics/Short Notes/15-decimal-numbers.pdf", about: "Lesson 15: Decimal Numbers. PDF to open or download." },
  { id: 216, title: "Short note", type: "short", grade: 8, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 16, file: "files/Local/English Medium/Grade 8/Mathematics/Short Notes/16-ratios.pdf", about: "Lesson 16: Ratios. PDF to open or download." },
  { id: 217, title: "Short note", type: "short", grade: 8, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 17, file: "files/Local/English Medium/Grade 8/Mathematics/Short Notes/17-equations.pdf", about: "Lesson 17: Equations. PDF to open or download." },
  { id: 218, title: "Short note", type: "short", grade: 8, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 18, file: "files/Local/English Medium/Grade 8/Mathematics/Short Notes/18-percentages.pdf", about: "Lesson 18: Percentages. PDF to open or download." },
  { id: 219, title: "Short note", type: "short", grade: 8, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 19, file: "files/Local/English Medium/Grade 8/Mathematics/Short Notes/19-sets.pdf", about: "Lesson 19: Sets. PDF to open or download." },
  { id: 220, title: "Short note", type: "short", grade: 8, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 20, file: "files/Local/English Medium/Grade 8/Mathematics/Short Notes/20-area.pdf", about: "Lesson 20: Area. PDF to open or download." },
  { id: 221, title: "Short note", type: "short", grade: 8, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 21, file: "files/Local/English Medium/Grade 8/Mathematics/Short Notes/21-time.pdf", about: "Lesson 21: Time. PDF to open or download." },
  { id: 222, title: "Short note", type: "short", grade: 8, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 22, file: "files/Local/English Medium/Grade 8/Mathematics/Short Notes/22-volume-and-capacity.pdf", about: "Lesson 22: Volume and Capacity. PDF to open or download." },
  { id: 223, title: "Short note", type: "short", grade: 8, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 23, file: "files/Local/English Medium/Grade 8/Mathematics/Short Notes/23-circles.pdf", about: "Lesson 23: Circles. PDF to open or download." },
  { id: 224, title: "Short note", type: "short", grade: 8, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 24, file: "files/Local/English Medium/Grade 8/Mathematics/Short Notes/24-location-of-a-place.pdf", about: "Lesson 24: Location of a Place. PDF to open or download." },
  { id: 225, title: "Short note", type: "short", grade: 8, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 25, file: "files/Local/English Medium/Grade 8/Mathematics/Short Notes/25-number-line-and-cartesian-plane.pdf", about: "Lesson 25: Number Line and Cartesian Plane. PDF to open or download." },
  { id: 226, title: "Short note", type: "short", grade: 8, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 26, file: "files/Local/English Medium/Grade 8/Mathematics/Short Notes/26-construction-of-triangles.pdf", about: "Lesson 26: Construction of Triangles. PDF to open or download." },
  { id: 227, title: "Short note", type: "short", grade: 8, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 27, file: "files/Local/English Medium/Grade 8/Mathematics/Short Notes/27-data-representation-and-interpretation.pdf", about: "Lesson 27: Data Representation and Interpretation. PDF to open or download." },
  { id: 228, title: "Short note", type: "short", grade: 8, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 28, file: "files/Local/English Medium/Grade 8/Mathematics/Short Notes/28-scale-diagrams.pdf", about: "Lesson 28: Scale Diagrams. PDF to open or download." },
  { id: 229, title: "Short note", type: "short", grade: 8, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 29, file: "files/Local/English Medium/Grade 8/Mathematics/Short Notes/29-probability.pdf", about: "Lesson 29: Probability. PDF to open or download." },
  { id: 230, title: "Short note", type: "short", grade: 8, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 30, file: "files/Local/English Medium/Grade 8/Mathematics/Short Notes/30-tessellation.pdf", about: "Lesson 30: Tessellation. PDF to open or download." },

  // Grade 9 Mathematics short notes, one PDF per lesson
  { id: 301, title: "Short note", type: "short", grade: 9, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 1, file: "files/Local/English Medium/Grade 9/Mathematics/Short Notes/01-real-numbers.pdf", about: "Lesson 1: Real Numbers. PDF to open or download." },
  { id: 302, title: "Short note", type: "short", grade: 9, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 2, file: "files/Local/English Medium/Grade 9/Mathematics/Short Notes/02-indices.pdf", about: "Lesson 2: Indices. PDF to open or download." },
  { id: 303, title: "Short note", type: "short", grade: 9, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 3, file: "files/Local/English Medium/Grade 9/Mathematics/Short Notes/03-number-patterns.pdf", about: "Lesson 3: Number Patterns. PDF to open or download." },
  { id: 304, title: "Short note", type: "short", grade: 9, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 4, file: "files/Local/English Medium/Grade 9/Mathematics/Short Notes/04-algebraic-expressions.pdf", about: "Lesson 4: Algebraic Expressions. PDF to open or download." },
  { id: 305, title: "Short note", type: "short", grade: 9, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 5, file: "files/Local/English Medium/Grade 9/Mathematics/Short Notes/05-factorisation.pdf", about: "Lesson 5: Factorisation. PDF to open or download." },
  { id: 306, title: "Short note", type: "short", grade: 9, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 6, file: "files/Local/English Medium/Grade 9/Mathematics/Short Notes/06-equations.pdf", about: "Lesson 6: Equations. PDF to open or download." },
  { id: 307, title: "Short note", type: "short", grade: 9, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 7, file: "files/Local/English Medium/Grade 9/Mathematics/Short Notes/07-inequalities.pdf", about: "Lesson 7: Inequalities. PDF to open or download." },
  { id: 308, title: "Short note", type: "short", grade: 9, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 8, file: "files/Local/English Medium/Grade 9/Mathematics/Short Notes/08-fractions.pdf", about: "Lesson 8: Fractions. PDF to open or download." },
  { id: 309, title: "Short note", type: "short", grade: 9, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 9, file: "files/Local/English Medium/Grade 9/Mathematics/Short Notes/09-ratios.pdf", about: "Lesson 9: Ratios. PDF to open or download." },
  { id: 310, title: "Short note", type: "short", grade: 9, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 10, file: "files/Local/English Medium/Grade 9/Mathematics/Short Notes/10-percentages.pdf", about: "Lesson 10: Percentages. PDF to open or download." },
  { id: 311, title: "Short note", type: "short", grade: 9, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 11, file: "files/Local/English Medium/Grade 9/Mathematics/Short Notes/11-sets.pdf", about: "Lesson 11: Sets. PDF to open or download." },
  { id: 312, title: "Short note", type: "short", grade: 9, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 12, file: "files/Local/English Medium/Grade 9/Mathematics/Short Notes/12-angles.pdf", about: "Lesson 12: Angles. PDF to open or download." },
  { id: 313, title: "Short note", type: "short", grade: 9, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 13, file: "files/Local/English Medium/Grade 9/Mathematics/Short Notes/13-triangles.pdf", about: "Lesson 13: Triangles. PDF to open or download." },
  { id: 314, title: "Short note", type: "short", grade: 9, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 14, file: "files/Local/English Medium/Grade 9/Mathematics/Short Notes/14-quadrilaterals.pdf", about: "Lesson 14: Quadrilaterals. PDF to open or download." },
  { id: 315, title: "Short note", type: "short", grade: 9, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 15, file: "files/Local/English Medium/Grade 9/Mathematics/Short Notes/15-circles.pdf", about: "Lesson 15: Circles. PDF to open or download." },
  { id: 316, title: "Short note", type: "short", grade: 9, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 16, file: "files/Local/English Medium/Grade 9/Mathematics/Short Notes/16-geometrical-constructions.pdf", about: "Lesson 16: Geometrical Constructions. PDF to open or download." },
  { id: 317, title: "Short note", type: "short", grade: 9, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 17, file: "files/Local/English Medium/Grade 9/Mathematics/Short Notes/17-pythagoras-theorem.pdf", about: "Lesson 17: Pythagoras' Theorem. PDF to open or download." },
  { id: 318, title: "Short note", type: "short", grade: 9, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 18, file: "files/Local/English Medium/Grade 9/Mathematics/Short Notes/18-perimeter.pdf", about: "Lesson 18: Perimeter. PDF to open or download." },
  { id: 319, title: "Short note", type: "short", grade: 9, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 19, file: "files/Local/English Medium/Grade 9/Mathematics/Short Notes/19-area.pdf", about: "Lesson 19: Area. PDF to open or download." },
  { id: 320, title: "Short note", type: "short", grade: 9, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 20, file: "files/Local/English Medium/Grade 9/Mathematics/Short Notes/20-volume.pdf", about: "Lesson 20: Volume. PDF to open or download." },
  { id: 321, title: "Short note", type: "short", grade: 9, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 21, file: "files/Local/English Medium/Grade 9/Mathematics/Short Notes/21-surface-area.pdf", about: "Lesson 21: Surface Area. PDF to open or download." },
  { id: 322, title: "Short note", type: "short", grade: 9, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 22, file: "files/Local/English Medium/Grade 9/Mathematics/Short Notes/22-scale-drawings.pdf", about: "Lesson 22: Scale Drawings. PDF to open or download." },
  { id: 323, title: "Short note", type: "short", grade: 9, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 23, file: "files/Local/English Medium/Grade 9/Mathematics/Short Notes/23-coordinate-geometry.pdf", about: "Lesson 23: Coordinate Geometry. PDF to open or download." },
  { id: 324, title: "Short note", type: "short", grade: 9, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 24, file: "files/Local/English Medium/Grade 9/Mathematics/Short Notes/24-statistics.pdf", about: "Lesson 24: Statistics. PDF to open or download." },
  { id: 325, title: "Short note", type: "short", grade: 9, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 25, file: "files/Local/English Medium/Grade 9/Mathematics/Short Notes/25-data-representation.pdf", about: "Lesson 25: Data Representation. PDF to open or download." },
  { id: 326, title: "Short note", type: "short", grade: 9, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 26, file: "files/Local/English Medium/Grade 9/Mathematics/Short Notes/26-probability.pdf", about: "Lesson 26: Probability. PDF to open or download." }
];
