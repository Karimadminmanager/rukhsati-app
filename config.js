/* Owner settings. Edit this file, then redeploy. */
window.APP_CONFIG = {
  appName: { en: 'Rukhsati', ar: 'رخصتي' },
  // The school shown under the app name and on the home screen.
  school: { en: 'Al Khebra Driving Academy', ar: 'أكاديمية الخبرة لتعليم قيادة السيارات' },
  // false: everything is free and the Full access tab is hidden (no selling for now).
  // true: free learners get freePerCategory questions per topic; the rest needs an access code.
  paywall: false,
  // Mock exam. Qatar does not officially publish the test format; 40 questions is widely
  // reported, and reported pass marks are 36 or 37. The stricter one is used.
  examQuestions: 40,
  passMark: 37,
  // How many questions per category are free.
  freePerCategory: 4,
  // Where a learner buys an access code (a payment link, a WhatsApp link, your site).
  // Leave empty to show "ask your driving school / seller for a code".
  buyUrl: '',
  // Where learners send feedback (a form link or a WhatsApp link). Leave empty and the
  // feedback screen offers "copy" only: this app has no server, so nothing reaches you by itself.
  feedbackUrl: '',
  // The school's WhatsApp number, with the country code and no "+" or spaces. When set, the
  // feedback screen opens WhatsApp with the learner's feedback already written in.
  feedbackWhatsApp: '97470396840',
  // Price text shown on the upgrade screen, e.g. { en: 'QAR 25 one-time', ar: '25 ريال مرة واحدة' }.
  price: { en: '', ar: '' },
  // Access codes: SHA-256 hashes made by `node tools/make-codes.mjs`. Never put plain codes here.
  codeSalt: 'rukhsati-v1',
  codeHashes: [],
  // Supervisor codes: hashes made by `node tools/make-codes.mjs 5 supervisor`. A supervisor types
  // their code on the learner's phone to add or delete an assessment result.
  supervisorHashes: [],
  // The learner API web app address (…/exec) from server/README.md. When set, learners' details go to
  // your school's Google Sheet, supervisors enter results in the supervisor portal, and the results show
  // in the app. Leave empty for the offline version (supervisor codes on the learner's phone).
  serverUrl: 'https://script.google.com/macros/s/AKfycbz0HaCB4W4KUMObYT_2LrIqtAR4zMManusooZJNVWTpdobnSUAQUCx5Nn2M1XxtNTbb/exec'
};
