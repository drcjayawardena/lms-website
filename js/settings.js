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
    email: "sandalijayawardena@icloud.com"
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
    { id: "papers", label: "Past Papers", place: "Paper Lighthouse", colour: "sky"    },
    { id: "tutes",  label: "Tutes",       place: "Tute Treehouse",   colour: "mint"   },
    { id: "notes",  label: "Notes",       place: "Notes Library",    colour: "lilac"  },
    { id: "short",  label: "Short Notes", place: "Quick-Note Kites", colour: "butter" },
    { id: "videos", label: "Videos",      place: "Movie Tent",       colour: "rose"   },
    { id: "games",  label: "Games",       place: "Game Carnival",    colour: "peach"  }
  ],

  /* ---------- Mediums (only the Local syllabus has a Sinhala medium) ---------- */
  mediums: [
    { id: "si", label: "Sinhala medium" },
    { id: "en", label: "English medium" }
  ],

  /* ---------- Syllabuses and their subjects ----------
     For each syllabus:
       mediums   which mediums it has. Local has both; the others are English only.
       bands     groups of grades that share the same subjects.
         grades    first and last grade, e.g. [1, 2]
         level     the name shown under the grade, e.g. "Primary"
         subjects  each subject is  ["Subject name"]  (English only)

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
          ["Sinhala"],
          ["Mathematics"],
          ["Environment"],
          ["English"],
          ["Buddhism"],
          ["Catholicism"],
          ["Christianity"]
        ]},
        { grades: [3, 4], level: "Primary", subjects: [
          ["Sinhala"],
          ["Mathematics"],
          ["Environment"],
          ["English"],
          ["Tamil"],
          ["Buddhism"],
          ["Catholicism"],
          ["Christianity"]
        ]},
        { grades: [5, 5], level: "Primary · Scholarship year", subjects: [
          ["Scholarship"],
          ["Sinhala"],
          ["Mathematics"],
          ["Environment"],
          ["English"],
          ["Tamil"],
          ["Buddhism"],
          ["Catholicism"],
          ["Christianity"]
        ]},
        { grades: [6, 9], level: "Junior Secondary", subjects: [
          ["Sinhala"],
          ["English"],
          ["Mathematics"],
          ["Science"],
          ["History"],
          ["Geography"],
          ["Civic Education"],
          ["Health & Physical Education"],
          ["ICT"],
          ["Practical & Technical Skills"],
          ["Tamil"],
          ["Art"],
          ["Music"],
          ["Dance"],
          ["Buddhism"],
          ["Catholicism"],
          ["Christianity"]
        ]},
        { grades: [10, 11], level: "G.C.E. O/L", subjects: [
          ["Sinhala"],
          ["English"],
          ["Mathematics"],
          ["Science"],
          ["History"],
          ["Buddhism"],
          ["Catholicism"],
          ["Christianity"],
          ["Business & Accounting Studies"],
          ["Geography"],
          ["Civic Education"],
          ["ICT"],
          ["Health & Physical Education"],
          ["Agriculture & Food Technology"],
          ["Tamil"],
          ["Art"],
          ["Music"],
          ["Dance"]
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
