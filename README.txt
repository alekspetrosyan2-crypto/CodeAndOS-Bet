CodeAndOS — Static Beta
======================
Open index.html in a modern browser, or upload the entire contents of this
folder to a static Apache hosting directory. Keep the banks/ folder intact.
No Python, Node.js, npm, database, API key or server process is required.

All question banks, translations and practice banks from v26 are included.
Questions are loaded locally from JavaScript packs when a subject is selected.
The original design, themes, language picker, quizzes, profile, XP and
practice editor/terminal are retained.

Beta limitations:
- No authentication, account database, server-side admin or AI provider.
- Guest profile and results are stored in localStorage on this browser/origin.
  They do not sync across devices and can be edited/cleared by the browser user.
  Export progress from My profile; exported JSON is not a shared account.
- The practice editor and terminal are educational simulators, not real
  compilers or a shell connected to an AWS instance.
- Topic icons may load from the existing Devicon CDN when online; fallback
  text icons work without it. See sources.html for attribution.
- v26 accounts and progress are not imported into the Beta.

Ubuntu deployment: copy only the files from this folder into the web server's
document root. Do NOT publish the old full v26 directory (.env, SQLite,
.git, Python source). If a prior Apache reverse proxy is configured, disable
it for the static Beta. Test the site before exposing it publicly.
