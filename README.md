# Sandu Learning Isles: how to open and edit

## The idea
Children move through the site in a few simple steps:

1. **Pick a syllabus**: Local, Cambridge or Edexcel.
2. **Local only: pick a medium**: Sinhala medium or English medium. Cambridge and Edexcel are English only, so they skip this step.
3. **Pick a grade island** on the map. There are 11 islands, one for each grade, and a hot-air balloon flies to the one they tap.
4. **Pick a subject.** Each grade shows the real subjects for that syllabus. In Sinhala medium the subject names are in Sinhala. Everything else on the site is in English.
5. **Pick a place**:

| Place | Content |
|---|---|
| Paper Lighthouse | Past papers |
| Tute Treehouse | Tutes |
| Notes Library | Notes |
| Quick-Note Kites | Short notes |
| Movie Tent | Videos |
| Game Carnival | Learning games |

Under the map there are three shelves for the chosen syllabus: **Lesson Videos**, **Lesson Playlists** and **Learning Games**.

The site remembers each child's syllabus and medium, so next time they land on their own map. They can tap **Change** to switch. Children earn **stars** for opening new things and finishing games, and a flag goes up on each island they visit.

## How to open it
1. Download the whole `lms-website` folder to your computer. Keep the files inside it where they are.
2. Double-click `index.html`. It opens in your browser. No install is needed.
3. The admin panel is `admin.html`. There is also a small "Admin" link at the very bottom of the site.

## Which file do I edit?
You only need three files. Open them in a text editor. Notepad works, and **VS Code** (free) is easier.

| I want to… | Edit this file |
|---|---|
| Add or change papers, tutes, notes, videos, games | `js/content.js` |
| Change subjects for a grade, the site name, footer details, island names | `js/settings.js` |
| Change the co-founder photo or the sentence next to it | Put the new photo in `images/`, then edit `photo` and `about` in `js/settings.js` |
| Change the lesson names for a subject | `js/lessons.js` (then add `lesson: 3` to an item in `js/content.js`, or pick the lesson in the Admin panel) |
| Change colours or fonts | `css/theme.css` |

You don't need to touch `app.js`, `games.js` or `admin.js`.

### Where files go
The `files` folder already has a folder for every syllabus, medium, grade, subject and type:

```
files / Local / Sinhala Medium / Grade 1 … Grade 11 / <Subject> / Past Papers, Tutes, Notes, Short Notes, Videos, Games
files / Local / English Medium / Grade 1 … Grade 11 / …
files / Cambridge / Grade 1 … Grade 11 / <Subject> / …
files / Edexcel   / Grade 1 … Grade 11 / <Subject> / …
```

### Adding a past paper (example)
1. Put the PDF in its folder, for example `files/Local/Sinhala Medium/Grade 5/Scholarship/Past Papers/2025.pdf`.
2. In `js/content.js`, copy one line and change it:
   ```js
   { id: 45, title: "Scholarship exam paper 2025", type: "papers", grade: 5, medium: "si", syllabus: "local", subject: "Scholarship", year: 2025, file: "files/Local/Sinhala Medium/Grade 5/Scholarship/Past Papers/2025.pdf", about: "Paper I and II." },
   ```
   Write `subject` with its **English** name exactly as in `js/settings.js`. Sinhala medium shows the Sinhala name automatically. Cambridge and Edexcel items always use `medium: "en"`.
3. Save the file and refresh the browser.

### Adding or changing a subject
In `js/settings.js`, find the syllabus and the grade group (for example `grades: [6, 9]`). Add a line such as `["Drama & Theatre", "නාට්‍ය හා රංග කලාව"]`. The first name is English. The second is Sinhala and is only needed for the Local syllabus. Then make a matching folder (with the six type folders inside it) under `files`.

### Adding a lesson video or playlist
Use `type: "videos"`.
- One lesson: `video: "https://www.youtube.com/watch?v=..."`, or a video file in a Videos folder (`.mp4`).
- A playlist: `playlist: "https://www.youtube.com/playlist?list=..."`.

When the site is online, YouTube videos play inside the page. In the Admin panel, tick "This is a lesson playlist" for playlists.

### Using the admin panel instead
1. Open `admin.html` and sign in. This is a demo, so any email and password works for now.
2. Use **Add new**, **Edit** or **Delete**. The student site in the same browser shows your changes straight away.
3. Go to **Publish changes**, press **Copy content.js**, and paste it over everything in `js/content.js`.

## Good to know
- The sample items are examples. Their PDF files and video links don't exist yet.
- The admin sign-in is not secure yet. A real login and real uploads need a back end, such as Firebase. That is the next step after the front end.
- To put the site online for free, upload the folder to Netlify, GitHub Pages or Cloudflare Pages.
