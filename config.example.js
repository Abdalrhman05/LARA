/* Copy this file to config.js and put your own n8n addresses in it.
   config.js is in .gitignore. Keep it private: whoever has these addresses can ask LARA about your email and calendar.

   base   the start of your production webhook addresses, up to and including /webhook/
   others the path of each Webhook node. End each one with something long and random. */
window.LARA_CONFIG = {
  base: 'https://YOUR-N8N-ADDRESS/webhook/',
  answer: 'lara-answer-CHANGE-ME',    // LARA - Website, node "Website Message"
  ears: 'lara-ears-CHANGE-ME',        // LARA - Website, node "Voice Message"
  approve: 'lara-approve-CHANGE-ME',  // LARA - Website, node "Approval"
  data: 'lara-data-CHANGE-ME',        // LARA - Website Data, node "Page Asks"
  photo: 'lara-photo-CHANGE-ME',      // LARA - Website Data, node "Photo"
};
