# ExamKit

A responsive practice exam built with HTML, CSS and vanilla JavaScript. Choose Mathematics, Science, Geography, History, English or Technology. Each subject has five questions with randomized question and answer order.

## Run

Download the [v1.0.0 ZIP](https://github.com/Akashgormani/Online-exam/archive/refs/tags/v1.0.0.zip), extract it and open `index.html` in a modern browser. No build or external libraries are required. For consistent local history, run `python3 -m http.server 8000 --bind 127.0.0.1` in the extracted directory and visit http://127.0.0.1:8000/.

## Take an exam

1. Pick a subject and choose 15, 30 or 60 seconds per question.
2. Select a choice. Change it before the deadline or press Next question to submit early.
3. When time expires, the current answer is submitted automatically. The clock continues in background tabs. An empty selection counts as unanswered.
4. See your percentage and review every answer immediately after the last question. Each correct answer earns one point. Wrong and unanswered items earn zero.
5. Retry or switch subjects. The last 20 completed scores are stored locally when browser storage is available. Reloading discards an unfinished attempt.

## Customize

Edit `questions.js` to change the bank. Each entry contains a prompt, the correct answer and three distinct distractors. Use trusted plain text and escape HTML special characters. To add a subject, append its name and questions and add matching artwork and color to the arrays in `app.js`.

## Scope

For self-study. Answers, timing and grading run in the browser and can be inspected or modified. There is no central gradebook, authentication or proctoring.
