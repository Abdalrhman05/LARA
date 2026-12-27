<p align="center">
  <img src="assets/lara.webp" width="100%" alt="The LARA logo: a glowing mesh sphere inside a twisting ribbon of light, between the letters L A R A">
</p>

<h3 align="center">A voice assistant for the web that asks before it acts</h3>

<p align="center">
  You talk to a living logo in Arabic or English.<br>
  LARA reads your inbox, plans your day and prepares emails and meetings.<br>
  Nothing is sent or booked until you press Approve.
</p>

<p align="center" dir="rtl">احكي معها بالعربي أو بالإنجليزي، وما بتبعت ولا بتحجز إشي قبل ما توافق.</p>

<p align="center">
  <a href="https://abdalrhman05.github.io/LARA/"><b>Try the demo</b></a> ·
  <a href="https://abdalrhman-alajouz.netlify.app/lara-film.mp4"><b>Watch the film</b></a> ·
  <a href="docs/setup.md"><b>Run it yourself</b></a> ·
  <a href="https://abdalrhman-alajouz.netlify.app"><b>My portfolio</b></a>
</p>

<p align="center">
  <a href="https://abdalrhman05.github.io/LARA/"><img src="assets/tour.webp" width="100%" alt="The LARA website: the inbox sorted into groups, the day drawn as a ring around the logo, then a typed request that becomes a meeting after a click on Approve"></a>
</p>
<p align="center"><sub>The real page, filmed with made-up data. <a href="https://abdalrhman05.github.io/LARA/">Open it in your browser</a>: it answers in the demo too, without touching anyone's accounts.</sub></p>

<img src="assets/ribbon.svg" width="100%" alt="">

## What she does

| Feature | What you get |
| --- | --- |
| **Briefing** | Your meetings, important emails, tasks and reminders on one card |
| **Inbox** | Sorts new mail into *needs you*, *can wait* and *noise*, and shows who hasn't replied to you |
| **Email** | Writes emails and replies, and shows the exact text before it goes out |
| **Calendar** | Finds free time, books, invites and moves meetings |
| **Study planner** | Turns an exam date into a plan. You untick what you don't want |
| **Photo to events** | Reads a photo of a timetable or an invitation and lists the events in it |
| **Web search** | Answers with links to the pages she used |
| **Memory** | Keeps tasks, contacts, notes and reminders |
| **Job tracker** | Lists your applications from your email, with the latest status |
| **Hey LARA** | Wakes up when you say her name. It is off until you turn it on |

<img src="assets/ribbon.svg" width="100%" alt="">

## She speaks Jordanian Arabic

<p align="center">
  <img src="assets/conversation.svg" width="100%" alt="He asks in Arabic for a meeting with Sara tomorrow at five. LARA checks the calendar and the contacts, shows the draft with Approve and Cancel, and books it after the click">
</p>

The page records what you say and turns it into text in the language you spoke. Mimi, a Lebanese voice from Beirut, says one short recorded line that fits the answer, and the details appear in writing. The logo moves with the real sound of her voice.

<img src="assets/ribbon.svg" width="100%" alt="">

## How it works

<p align="center">
  <img src="assets/how-it-works.svg" width="100%" alt="You speak or type, LARA thinks with Gemini inside n8n and looks things up in Gmail, Calendar, Supabase and the web. A check confirms the tool really ran. The page answers, and anything to send or book waits for Approve">
</p>

**Is it true?** When an answer talks about emails, meetings or tasks, n8n checks that the matching tool really ran. If it didn't, LARA looks again. If it still didn't, she says she can't check it instead of guessing. I added this after an early version made up two emails.

**Your yes.** A draft waits in n8n under a one-time ID, and the page sends back only that ID and your decision. So what you read is exactly what goes out, and it can run only once. After 30 minutes it expires.

<img src="assets/ribbon.svg" width="100%" alt="">

## Built with

| Part | Tools |
| --- | --- |
| Website | One HTML file with plain JavaScript and WebGL 2 shaders. No framework and no build step |
| Workflows | n8n: one workflow for the conversation, one for the data on the page |
| Thinking | Google Gemini |
| Listening | OpenAI speech to text |
| Data | Gmail, Google Calendar, Supabase, n8n data tables, Brave Search |
| Voice | ElevenLabs: 34 recorded lines in each language |

```
website/      the page, the logo and the recorded voice lines
workflows/    the two n8n workflows, ready to import
docs/         setup guide and database
assets/       the pictures in this README
video/        the film
```

## Run it

```bash
git clone https://github.com/Abdalrhman05/LARA
cd LARA/website
python -m http.server 8080 --bind 127.0.0.1
```

Open <http://localhost:8080> in Chrome. It starts as the demo, with made-up data. To connect her to your own accounts, follow the [setup guide](docs/setup.md).

## Good to know

- **The online demo is not connected to anything.** A small pretend n8n inside the page ([`demo.js`](website/demo.js)) answers with made-up data. It doesn't use the microphone, and what you type stays in your browser.
- **The real one runs on your own computer.** There is no login yet, and it can read your email and calendar, so don't put your connected copy online.
- **The addresses in this repository are placeholders.** The real ones live in `website/config.js`, which is never committed.
- **Reminders ring while the page is open**, or the next time you open it.

<img src="assets/ribbon.svg" width="100%" alt="">

<p align="center">
  Built by <a href="https://github.com/Abdalrhman05"><b>Abdalrhman Alajouz</b></a>, AI Automation Engineer<br>
  <sub>Voice by ElevenLabs (<a href="https://elevenlabs.io">elevenlabs.io</a>). The recordings are for non-commercial use.</sub>
</p>
