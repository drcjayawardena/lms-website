/* =====================================================================
   SETTINGS  —  site name, footer details, syllabuses, grades, subjects
   ---------------------------------------------------------------------
   Edit the text between the quotes "like this" to change what the site
   shows. Keep the commas and brackets exactly where they are.

   Your learning materials (papers, tutes, videos...) are NOT here.
   They live in  js/content.js

   HOW CHILDREN MOVE THROUGH THE SITE
     1. Pick a syllabus  (Local, Cambridge or Edexcel)
     2. Local only: pick a medium (Sinhala or English)
     3. Pick a grade island on the map
     4. Pick a subject
     5. Pick Past Papers, Tutes, Notes, Short Notes, Videos or Games
   ===================================================================== */

window.LMS_SETTINGS = {

  /* ---------- Site name ---------- */
  siteName: "Sandu Learning Isles",
  tagline: "Pick an island, explore, collect stars!",

  /* ---------- Co-founder and footer details ----------
     photo: the picture file in the images folder.
     about: one or two sentences shown next to the photo.            */
  owner: {
    name: "Sandali Jayawardena",
    role: "Co-founder",
    qualification: "BSc (Hons) IT",
    photo: "images/sandali-jayawardena.jpg",
    about: "Sandali builds and looks after Sandu Learning Isles, so every child can find past papers, notes, videos and games in one friendly place.",
    phone: "0762008384",
    email: "sandalijayawardena@icloud.com",
    whatsapp: "94762008384"   // WhatsApp number with country code, no + or spaces
  },

  /* ---------- Grades = islands on the map ----------
     colour can be: mint, rose, sky, butter, lilac, peach            */
  grades: [
    { grade: 1,  island: "Sprout Isle",        colour: "mint"   },
    { grade: 2,  island: "Butterfly Bay",      colour: "rose"   },
    { grade: 3,  island: "Rainbow Reef",       colour: "sky"    },
    { grade: 4,  island: "Honeycomb Hill",     colour: "butter" },
    { grade: 5,  island: "Scholarship Summit", colour: "lilac"  },
    { grade: 6,  island: "Coconut Cove",       colour: "peach"  },
    { grade: 7,  island: "Lotus Lagoon",       colour: "rose"   },
    { grade: 8,  island: "Kite Cliffs",        colour: "sky"    },
    { grade: 9,  island: "Firefly Forest",     colour: "mint"   },
    { grade: 10, island: "Comet Coast",        colour: "lilac"  },
    { grade: 11, island: "O/L Observatory",    colour: "butter" }
  ],

  /* ---------- Content types = places inside each subject ----------
     id is used in content.js (type: "papers" etc). Don't change ids. */
  types: [
    { id: "papers", label: "Past Papers", si: "පසුගිය ප්‍රශ්න පත්‍ර", place: "Paper Lighthouse", colour: "sky"    },
    { id: "tutes",  label: "Tutes",       si: "නිබන්ධන",            place: "Tute Treehouse",   colour: "mint"   },
    { id: "notes",  label: "Notes",       si: "සටහන්",              place: "Notes Library",    colour: "lilac"  },
    { id: "short",  label: "Short Notes", si: "කෙටි සටහන්",          place: "Quick-Note Kites", colour: "butter" },
    { id: "videos", label: "Videos",      si: "වීඩියෝ",              place: "Movie Tent",       colour: "rose"   },
    { id: "games",  label: "Games",       si: "ක්‍රීඩා",              place: "Game Carnival",    colour: "peach"  },
    // Worksheets are used for Grade 1 (printable activity sheets, one per lesson)
    { id: "worksheets", label: "Worksheets", si: "වැඩ පත්‍රිකා",      place: "Worksheet Garden", colour: "mint"   }
  ],

  /* ---------- Mediums (only the Local syllabus has a Sinhala medium) ----------
     siLabel is shown on the Sinhala medium card.                           */
  mediums: [
    { id: "si", label: "Sinhala medium", siLabel: "සිංහල මාධ්‍යය" },
    { id: "en", label: "English medium" }
  ],

  /* ---------- Syllabuses and their subjects ----------
     For each syllabus:
       mediums   which mediums it has. Local has both; the others are English only.
       bands     groups of grades that share the same subjects.
         grades    first and last grade, e.g. [1, 2]
         level     the name shown under the grade, e.g. "Primary"
         subjects  each subject is  ["English name", "Sinhala name"]
                   The Sinhala name is shown only in Sinhala medium.
                   Everything else on the site is in English.
                   Cambridge and Edexcel only need the English name.

     In content.js, write the subject with its ENGLISH name exactly as
     it is written here, e.g.  subject: "Mathematics"                   */
  syllabuses: [
    {
      id: "local",
      label: "Local",
      long: "Sri Lankan national syllabus",
      colour: "mint",
      mediums: ["si", "en"],
      bands: [
        { grades: [1, 2], level: "Primary", subjects: [
          ["Sinhala", "සිංහල"],
          ["Mathematics", "ගණිතය"],
          ["Environment", "පරිසරය ආශ්‍රිත ක්‍රියාකාරකම්"],
          ["English", "ඉංග්‍රීසි"],
          ["Buddhism", "බුද්ධ ධර්මය"],
          ["Catholicism", "කතෝලික ධර්මය"],
          ["Christianity", "ක්‍රිස්තු ධර්මය"]
        ]},
        { grades: [3, 4], level: "Primary", subjects: [
          ["Sinhala", "සිංහල"],
          ["Mathematics", "ගණිතය"],
          ["Environment", "පරිසරය ආශ්‍රිත ක්‍රියාකාරකම්"],
          ["English", "ඉංග්‍රීසි"],
          ["Tamil", "දෙමළ"],
          ["Buddhism", "බුද්ධ ධර්මය"],
          ["Catholicism", "කතෝලික ධර්මය"],
          ["Christianity", "ක්‍රිස්තු ධර්මය"]
        ]},
        { grades: [5, 5], level: "Primary · Scholarship year", subjects: [
          ["Scholarship", "ශිෂ්‍යත්ව විභාගය"],
          ["Sinhala", "සිංහල"],
          ["Mathematics", "ගණිතය"],
          ["Environment", "පරිසරය ආශ්‍රිත ක්‍රියාකාරකම්"],
          ["English", "ඉංග්‍රීසි"],
          ["Tamil", "දෙමළ"],
          ["Buddhism", "බුද්ධ ධර්මය"],
          ["Catholicism", "කතෝලික ධර්මය"],
          ["Christianity", "ක්‍රිස්තු ධර්මය"]
        ]},
        { grades: [6, 9], level: "Junior Secondary", subjects: [
          ["Sinhala", "සිංහල"],
          ["English", "ඉංග්‍රීසි"],
          ["Mathematics", "ගණිතය"],
          ["Science", "විද්‍යාව"],
          ["History", "ඉතිහාසය"],
          ["Geography", "භූගෝල විද්‍යාව"],
          ["Civic Education", "පුරවැසි අධ්‍යාපනය"],
          ["Health & Physical Education", "සෞඛ්‍ය හා ශාරීරික අධ්‍යාපනය"],
          ["ICT", "තොරතුරු හා සන්නිවේදන තාක්ෂණය"],
          ["Practical & Technical Skills", "ප්‍රායෝගික හා තාක්ෂණික කුසලතා"],
          ["Tamil", "දෙමළ"],
          ["Art", "චිත්‍ර"],
          ["Music", "සංගීතය"],
          ["Dance", "නර්තනය"],
          ["Buddhism", "බුද්ධ ධර්මය"],
          ["Catholicism", "කතෝලික ධර්මය"],
          ["Christianity", "ක්‍රිස්තු ධර්මය"]
        ]},
        { grades: [10, 11], level: "G.C.E. O/L", subjects: [
          ["Sinhala", "සිංහල"],
          ["English", "ඉංග්‍රීසි"],
          ["Mathematics", "ගණිතය"],
          ["Science", "විද්‍යාව"],
          ["History", "ඉතිහාසය"],
          ["Buddhism", "බුද්ධ ධර්මය"],
          ["Catholicism", "කතෝලික ධර්මය"],
          ["Christianity", "ක්‍රිස්තු ධර්මය"],
          ["Business & Accounting Studies", "ව්‍යාපාර හා ගිණුම්කරණ අධ්‍යයනය"],
          ["Geography", "භූගෝල විද්‍යාව"],
          ["Civic Education", "පුරවැසි අධ්‍යාපනය"],
          ["ICT", "තොරතුරු හා සන්නිවේදන තාක්ෂණය"],
          ["Health & Physical Education", "සෞඛ්‍ය හා ශාරීරික අධ්‍යාපනය"],
          ["Agriculture & Food Technology", "කෘෂිකර්මය හා ආහාර තාක්ෂණය"],
          ["Tamil", "දෙමළ"],
          ["Art", "චිත්‍ර"],
          ["Music", "සංගීතය"],
          ["Dance", "නර්තනය"],
          ["Entrepreneurship Studies", "ව්‍යවසායකත්ව අධ්‍යයනය"]
        ]}
      ]
    },
    {
      id: "cambridge",
      label: "Cambridge",
      long: "Cambridge International",
      colour: "lilac",
      mediums: ["en"],
      bands: [
        { grades: [1, 6], level: "Cambridge Primary", subjects: [
          ["English"], ["Mathematics"], ["Science"], ["Global Perspectives"], ["Computing"], ["Art & Design"], ["Music"]
        ]},
        { grades: [7, 9], level: "Cambridge Lower Secondary", subjects: [
          ["English"], ["Mathematics"], ["Science"], ["Global Perspectives"], ["Computing"], ["Art & Design"], ["Music"]
        ]},
        { grades: [10, 11], level: "Cambridge IGCSE", subjects: [
          ["English Language"], ["English Literature"], ["Mathematics"], ["Physics"], ["Chemistry"], ["Biology"],
          ["Computer Science"], ["ICT"], ["Business Studies"], ["Accounting"], ["Economics"], ["Geography"], ["History"]
        ]}
      ]
    },
    {
      id: "edexcel",
      label: "Edexcel",
      long: "Pearson Edexcel",
      colour: "peach",
      mediums: ["en"],
      bands: [
        { grades: [1, 6], level: "Edexcel iPrimary", subjects: [
          ["English"], ["Mathematics"], ["Science"], ["Computing"]
        ]},
        { grades: [7, 9], level: "Edexcel iLowerSecondary", subjects: [
          ["English"], ["Mathematics"], ["Science"], ["Computing"], ["Global Citizenship"]
        ]},
        { grades: [10, 11], level: "International GCSE", subjects: [
          ["English Language"], ["English Literature"], ["Mathematics"], ["Further Pure Mathematics"], ["Physics"], ["Chemistry"],
          ["Biology"], ["Computer Science"], ["ICT"], ["Business"], ["Accounting"], ["Economics"], ["Geography"], ["History"], ["Sinhala"]
        ]}
      ]
    }
  ]
};
