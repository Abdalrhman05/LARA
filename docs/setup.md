# Run LARA yourself

You need Chrome, Python 3, an n8n account, a Google account, and a free Supabase project. It takes about half an hour.

## 1. The database

1. Create a project in Supabase.
2. Open the SQL editor, paste [`supabase.sql`](supabase.sql) and run it. It makes four tables: `tasks`, `contacts`, `lara_memory` and `assistant_settings`.
3. Change the row in `assistant_settings` to your own working hours and days off.

## 2. Two data tables in n8n

| Data table | Columns |
| --- | --- |
| LARA - Waiting for approval | `token` (string), `kind` (string), `draft` (string) |
| LARA - Reminders | `what` (string), `due` (date), `done` (boolean) |

## 3. The workflows

1. Import [`lara-website.json`](../workflows/lara-website.json) and [`lara-website-data.json`](../workflows/lara-website-data.json) with **Import from file**.
2. Open the nodes marked in red and choose your own connections:
   - Gmail and Google Calendar
   - Supabase, with your project instead of `YOUR_SUPABASE_PROJECT`
   - Google Gemini, OpenAI (only turns speech into text) and Brave Search
3. In the data table nodes, replace `YOUR_APPROVAL_TABLE_ID` and `YOUR_REMINDERS_TABLE_ID` with your two tables.
4. In **LARA - Website Data**, replace `you@example.com` with your own address in "Put Together" and "Find Applications". LARA uses it to know which emails you wrote.
5. The prompts speak about Abdalrhman, Jordan and the time zone `Asia/Amman`. Change them to fit you.
6. Give each of the five Webhook nodes a path that nobody can guess. Replace `CHANGE-ME` with a long random text, for example from `python -c "import uuid; print(uuid.uuid4())"`.
7. Publish both workflows.

## 4. The website

1. In the `website` folder, copy `config.example.js` to `config.js`.
2. Fill in your n8n address and the five paths.
3. Start it:

   ```bash
   cd website
   python -m http.server 8080 --bind 127.0.0.1
   ```

4. Open <http://localhost:8080> in Chrome. Use `localhost`, not `127.0.0.1`: the microphone permission and the browser's memory belong to one address.

Without `config.js` the page runs as the demo: [`demo.js`](../website/demo.js) answers with made-up data and nothing leaves the browser.

## Keep it private

- `config.js` is in `.gitignore`. Never commit it: whoever has those addresses can ask LARA about your email and calendar.
- There is no login yet, so keep your connected copy on `localhost`. Do not host it before you add one. The demo is safe to host, because it has no addresses in it.
- Before you share your own export of a workflow, take out the webhook paths, the project reference and your email address.

## Costs

- One written question is one n8n run. A spoken question is two, because the speech is turned into text first.
- Opening the page is one run. The page keeps the data for 15 minutes, so a reload is free.

## Give her your own voice

The page plays short recorded lines from `website/voice/en` and `website/voice/ar`. The file name is the id of the line, and the words are in `LINES` in `index.html`. Record the same ids in your own voice and replace the files.

For a live voice, the node "Mimi's Voice" in **LARA - Website** is ready but switched off. It needs an ElevenLabs plan that allows library voices through the API.
