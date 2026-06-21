Create a modern design system for a student productivity web app called “Student OS” matching the existing UI style:
- Visual style: soft gradients + glassmorphism + subtle shadows, primary color purple (#7C3AED) with violet/pink accents
- Layout: desktop web 1440px width, 12-column grid, 24px outer padding, 8pt spacing system
- Typography: Inter (or similar), clear hierarchy: H1 32/36, H2 24/30, H3 18/24, Body 14/20
- Components: Sidebar (icon-only + active state pill), Top search bar, KPI cards, Course cards, Progress bars, Badges, Chips, Buttons (primary/secondary/ghost), List items, Modals, Toasts, Tabs, Empty states
- States: hover, active, disabled, loading skeletons
- Accessibility: contrast-friendly text on gradients, focus outlines for keyboard navigation
Deliver: color tokens, text styles, effect styles, and reusable components with variants.
Update this Dashboard/Home screen while preserving the current layout, purple theme, sidebar, and card style.

Add improvements:
1) KPI cards become clickable with subtle hover state and a small action label (e.g., “View log”, “Open courses”).
2) Add a new section below “Today’s Schedule” titled “Today’s Top 3 Tasks” with three task rows showing:
   - task name, subject tag chip, due time, and checkbox
3) Add a primary CTA button near the top-right of the hero banner: “Start Focus Session” (25 min) and a secondary option “50 min”.
4) Enhance search: show quick suggestions dropdown (Courses, Goals, Library) when clicking search field.
5) Add empty state components (if no schedule, show “No events today → Create study block with AI”).
Keep spacing consistent, use soft shadows, and match existing gradient styling.
Add an “AI Quick Actions” mini-panel on the Dashboard with 3 buttons:
- Generate Study Plan
- Create Quiz from Topic
- Scan Book to Library
Use icon buttons and match the purple gradient card style.
Improve this “My Courses” screen without changing the overall style.

Add:
1) A compact filter + sort row under the page title:
   - Filter chips: All, Math, Physics, CS, Saved
   - Sort dropdown: Recently opened, Progress, Deadline soon
2) Each course card shows “Next lesson” line under the title (example: “Next: Lesson 13 — Limits & Continuity”).
3) Add a 3-dot menu on each course card (top-right) with options: Edit, Add lesson, Add goal from course, Archive.
4) Add a small course stats row inside the card: “Estimated time left: 4h”.
Ensure hover states and consistent alignment.
Enhance the Progress Tracker screen while keeping current cards, chart, and goal checklist style.

Add:
1) Goal metadata: priority chip (High/Medium/Low) and difficulty chip (Easy/Medium/Hard) next to goal title.
2) Add a “Blocked” status option for tasks and show blocked tasks with a warning icon + “Need help?” link.
3) Add a small insight text above the weekly chart (auto-generated insight example: “Best day: Thu • Weekend study is low”).
4) Add buttons on each goal: “Generate plan” (AI) and “Adjust schedule”.
5) Add a compact “Upcoming deadlines” mini-list if space allows.
Maintain the clean glassy UI and purple accents.
Turn this Achievements page into a meaningful gamification screen.

Keep the current badge cards style but add:
1) Locked/unfinished achievements show progress (e.g., “7/10 quizzes”) with a small progress bar.
2) Clicking a badge opens a right-side details panel (or modal) with:
   - Description, requirement, progress, earned date, next tier
3) Add a new section below badges: “Streaks” with 3 cards:
   - Study Streak (days), Task Streak, Quiz Streak
4) Add “Recent Achievements” timeline list (last 5 unlocks).
Use consistent spacing and shadows, keep purple gradient accents.
Improve the Collaboration Hub screen while keeping existing left group list + right chat layout.

Add:
1) Tabs above the chat panel: Chat | Tasks | Notes | Files | Sessions
2) Add “Pinned messages” area under the group header.
3) Add an “AI helper” button in the chat header with options:
   - Summarize chat
   - Extract action items
   - Generate quiz
   - Explain last question
4) Add a “Session Mode” card in Sessions tab:
   - Pomodoro timer, agenda checklist, and end-of-session summary area
5) Ensure online indicators and member count remain visible.
Keep the UI minimal and consistent with purple theme.
Add only: pinned messages + AI summarize/action-items + file upload preview in chat.
Improve the Smart Calendar screen while preserving the purple theme and right-side panels.

Add:
1) View toggle: Month | Week | Day (top-left near title).
2) Week view shows time blocks (7 AM – 11 PM) with draggable events.
3) Color-code events by type:
   - Study block (purple), Deadline (red), Exam (orange), Class (blue)
4) Add conflict detection UI: if event overlaps, show a warning tooltip and suggest next free slot.
5) Make Smart Reminders clickable with actions:
   - “Start session”
   - “Open pending tasks”
   - “Reschedule”
6) Upcoming Deadlines list shows a small countdown label (e.g., “in 18h”).
Keep layout clean and add hover states + drag handles.
Create a new “Library” screen for Student OS matching the existing purple glassmorphism design.

Layout:
- Top: search bar with filters (All, Books, Notes, PDFs, Saved)
- Left panel: “My Library” categories and recently opened
- Main grid: book cards with cover, title, author, tags, and actions (Preview, Save, Add to course)
- Add two CTAs: “Scan Book Cover” and “Upload PDF”
- Include a scan modal UI:
   - upload image, show OCR extracted title/ISBN, confirm, then show results
- Add empty states and loading skeletons.
Use consistent spacing, gradients, and shadows.
Apply a UI polish pass across all frames:
- unify spacing to 8pt grid
- standardize corner radius (12 for cards, 10 for inputs, 14 for buttons)
- consistent shadow levels (sm, md, lg)
- add hover states for clickable cards and buttons
- add focus outlines for inputs and keyboard navigation
- add loading skeleton states for list/card sections
- ensure text contrast meets accessibility (avoid light text on light gradients)
Keep the existing purple theme and overall layout unchanged.
