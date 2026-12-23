# رخصتي · Rukhsati — Al Khebra Driving Academy

The learner app for the Qatar driving theory test, ready for static hosting (GitHub Pages).
Learners open it on their phone and install it ("Add to Home Screen" / "Install app"); after the first visit it works offline.

**Do not edit these files here.** They are built from `learner-app/` in `Karimadminmanager/akda-kpi-demo`:

```
node learner-app/tools/build-web.mjs <learner API /exec URL> <this folder> [custom domain]
```

Registration and supervisor results go to the school's Apps Script learner API (set in `config.js`).
