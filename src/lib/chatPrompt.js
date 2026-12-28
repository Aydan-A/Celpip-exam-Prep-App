// Builds the coaching prompt the speaking review sends to ChatGPT. The user
// talks it through in their own ChatGPT account (no API, no cost) and pastes
// the final version back into the app.

// Roughly how many words a fluent 11–12 speaker fits into the response time.
function targetWords(sec) {
  return sec >= 90 ? '200–230' : '140–160';
}

export function buildSpeakingChatPrompt({ task, item, transcript, origin }) {
  const question = item.prompt
    ? item.prompt + (item.options ? '\n' + item.options.map((o, i) => `Option ${'AB'[i]}: ${o}`).join('\n') : '')
    : 'This is a picture task. Picture: ' + (origin || '') + item.image + '\n(If you cannot open the picture, ask me to describe it.)';
  const answer = transcript.trim()
    ? `My answer (speech-to-text, so some words may be transcription errors):\n"""\n${transcript.trim()}\n"""`
    : 'I will send my answer in the next message.';

  return `You are my CELPIP Speaking coach. My target is CELPIP level 11–12.

Task: Speaking Task ${task.taskNumber} — ${task.name} (${task.prepSec} s preparation, ${task.responseSec} s speaking).
Question:
${question}

${answer}

Please:
1. Estimate my CELPIP level (1–12) and give one line each on Content/Coherence, Vocabulary, Listenability and Task Fulfillment.
2. List my most important mistakes with the corrected version, and suggest 3–5 higher-level words or phrases I could have used.
3. Then coach me: I will try again and send new attempts; give short feedback each time.
4. When I write "final", give the best final version of my answer: keep my ideas, make it level 11–12, natural spoken English (not written style), about ${targetWords(task.responseSec)} words so it fits in ${task.responseSec} seconds.

Reply in English.`;
}

// chatgpt.com reads ?q= to start a chat with that text. The prompt is also
// copied so it can be pasted if the parameter is ever ignored.
export function chatGptUrl(prompt) {
  return 'https://chatgpt.com/?q=' + encodeURIComponent(prompt);
}
