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
     game      for games: "balloon-sums" or "word-match"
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

  { id: 26, title: "Second term paper 2024", type: "papers", grade: 8, medium: "en", syllabus: "local", subject: "Mathematics", year: 2024, file: "files/Local/English Medium/Grade 8/Mathematics/Past Papers/term2-2024.pdf", about: "With marking scheme." },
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

  // Grade 6 Mathematics notes, one PDF per lesson
  { id: 51, title: "Whole Numbers notes", type: "notes", grade: 6, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 1, file: "files/Local/English Medium/Grade 6/Mathematics/Notes/01-whole-numbers.pdf", about: "Easy notes for lesson 1. Open or download the PDF." },
  { id: 52, title: "Number Sentences notes", type: "notes", grade: 6, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 2, file: "files/Local/English Medium/Grade 6/Mathematics/Notes/02-number-sentences.pdf", about: "Easy notes for lesson 2. Open or download the PDF." },
  { id: 53, title: "Addition and Subtraction notes", type: "notes", grade: 6, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 3, file: "files/Local/English Medium/Grade 6/Mathematics/Notes/03-addition-and-subtraction.pdf", about: "Easy notes for lesson 3. Open or download the PDF." },
  { id: 54, title: "Multiplication and Division notes", type: "notes", grade: 6, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 4, file: "files/Local/English Medium/Grade 6/Mathematics/Notes/04-multiplication-and-division.pdf", about: "Easy notes for lesson 4. Open or download the PDF." },
  { id: 55, title: "Common Fractions notes", type: "notes", grade: 6, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 5, file: "files/Local/English Medium/Grade 6/Mathematics/Notes/05-common-fractions.pdf", about: "Easy notes for lesson 5. Open or download the PDF." },
  { id: 56, title: "Decimals notes", type: "notes", grade: 6, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 6, file: "files/Local/English Medium/Grade 6/Mathematics/Notes/06-decimals.pdf", about: "Easy notes for lesson 6. Open or download the PDF." },
  { id: 57, title: "Time notes", type: "notes", grade: 6, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 7, file: "files/Local/English Medium/Grade 6/Mathematics/Notes/07-time.pdf", about: "Easy notes for lesson 7. Open or download the PDF." },
  { id: 58, title: "Measurement notes", type: "notes", grade: 6, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 8, file: "files/Local/English Medium/Grade 6/Mathematics/Notes/08-measurement.pdf", about: "Easy notes for lesson 8. Open or download the PDF." },
  { id: 59, title: "Length, Mass and Capacity notes", type: "notes", grade: 6, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 9, file: "files/Local/English Medium/Grade 6/Mathematics/Notes/09-length-mass-capacity.pdf", about: "Easy notes for lesson 9. Open or download the PDF." },
  { id: 60, title: "Temperature notes", type: "notes", grade: 6, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 10, file: "files/Local/English Medium/Grade 6/Mathematics/Notes/10-temperature.pdf", about: "Easy notes for lesson 10. Open or download the PDF." },
  { id: 61, title: "Percentages notes", type: "notes", grade: 6, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 11, file: "files/Local/English Medium/Grade 6/Mathematics/Notes/11-percentages.pdf", about: "Easy notes for lesson 11. Open or download the PDF." },
  { id: 62, title: "Geometry notes", type: "notes", grade: 6, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 12, file: "files/Local/English Medium/Grade 6/Mathematics/Notes/12-geometry.pdf", about: "Easy notes for lesson 12. Open or download the PDF." },
  { id: 63, title: "Two-Dimensional Shapes notes", type: "notes", grade: 6, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 13, file: "files/Local/English Medium/Grade 6/Mathematics/Notes/13-two-dimensional-shapes.pdf", about: "Easy notes for lesson 13. Open or download the PDF." },
  { id: 64, title: "Three-Dimensional Objects notes", type: "notes", grade: 6, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 14, file: "files/Local/English Medium/Grade 6/Mathematics/Notes/14-three-dimensional-objects.pdf", about: "Easy notes for lesson 14. Open or download the PDF." },
  { id: 65, title: "Symmetry notes", type: "notes", grade: 6, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 15, file: "files/Local/English Medium/Grade 6/Mathematics/Notes/15-symmetry.pdf", about: "Easy notes for lesson 15. Open or download the PDF." },
  { id: 66, title: "Transformations notes", type: "notes", grade: 6, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 16, file: "files/Local/English Medium/Grade 6/Mathematics/Notes/16-transformations.pdf", about: "Easy notes for lesson 16. Open or download the PDF." },
  { id: 67, title: "Perimeter, Area and Volume notes", type: "notes", grade: 6, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 17, file: "files/Local/English Medium/Grade 6/Mathematics/Notes/17-perimeter-area-volume.pdf", about: "Easy notes for lesson 17. Open or download the PDF." },
  { id: 68, title: "Data Handling notes", type: "notes", grade: 6, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 18, file: "files/Local/English Medium/Grade 6/Mathematics/Notes/18-data-handling.pdf", about: "Easy notes for lesson 18. Open or download the PDF." },
  { id: 69, title: "Probability notes", type: "notes", grade: 6, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 19, file: "files/Local/English Medium/Grade 6/Mathematics/Notes/19-probability.pdf", about: "Easy notes for lesson 19. Open or download the PDF." },
  { id: 70, title: "Numeric Patterns notes", type: "notes", grade: 6, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 20, file: "files/Local/English Medium/Grade 6/Mathematics/Notes/20-numeric-patterns.pdf", about: "Easy notes for lesson 20. Open or download the PDF." },
  { id: 71, title: "Position and Movement notes", type: "notes", grade: 6, medium: "en", syllabus: "local", subject: "Mathematics", lesson: 21, file: "files/Local/English Medium/Grade 6/Mathematics/Notes/21-position-and-movement.pdf", about: "Easy notes for lesson 21. Open or download the PDF." }
];
