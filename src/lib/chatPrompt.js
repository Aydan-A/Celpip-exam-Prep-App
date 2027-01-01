// Builds the prompts the app sends to ChatGPT: "fix my answer" (writing and
// speaking) and the speaking coaching chat. The user works in their own
// ChatGPT account (no API, no cost) and pastes the result back into the app.

// Roughly how many words a fluent 11–12 speaker fits into the response time.
function targetWords(sec) {
  return sec >= 90 ? '200–230' : '140–160';
}

function optionLines(item) {
  return item.options ? '\n' + item.options.map((o, i) => `Option ${'AB'[i]}: ${o}`).join('\n') : '';
}

function speakingQuestion(item, origin) {
  return item.prompt
    ? item.prompt + optionLines(item)
    : 'This is a picture task. Picture: ' + (origin || '') + item.image + '\n(If you cannot open the picture, ask me to describe it.)';
}

const FIX_STEPS = `First give ONLY the fixed answer, so I can copy it. Keep my ideas and my position; correct every grammar, spelling and word-choice mistake, and raise the vocabulary, sentence variety and linking to level 11–12.
Then, under the heading "What I fixed", list my most important mistakes as: wrong → right — short reason.

Reply in English.`;

export function buildWritingFixPrompt({ task, item, text, choice }) {
  const instruction = item.instruction || task.itemInstruction;
  const question = [
    item.title,
    item.prompt,
    instruction,
    item.points && item.points.map((p) => `- ${p}`).join('\n'),
    item.options && optionLines(item).trim(),
  ].filter(Boolean).join('\n');

  return `Fix my CELPIP Writing answer and make it better. My target is CELPIP level 11–12.

Task: ${task.name} (${task.wordMin}–${task.wordMax} words).
Question:
${question}

My answer${item.options && choice != null ? ` (I chose Option ${'AB'[choice]})` : ''}:
"""
${text.trim()}
"""

The fixed answer must cover every part of the question and stay within ${task.wordMin}–${task.wordMax} words.
${FIX_STEPS}`;
}

export function buildSpeakingFixPrompt({ task, item, transcript, origin }) {
  return `Fix my CELPIP Speaking answer and make it better. My target is CELPIP level 11–12.

Task: Speaking Task ${task.taskNumber} — ${task.name} (${task.responseSec} s speaking).
Question:
${speakingQuestion(item, origin)}

My answer (speech-to-text, so some words may be transcription errors):
"""
${transcript.trim()}
"""

The fixed answer must sound like natural spoken English and be about ${targetWords(task.responseSec)} words, so it fits in ${task.responseSec} seconds.
${FIX_STEPS}`;
}

export function buildSpeakingChatPrompt({ task, item, transcript, origin }) {
  const answer = transcript.trim()
    ? `My answer (speech-to-text, so some words may be transcription errors):\n"""\n${transcript.trim()}\n"""`
    : 'I will send my answer in the next message.';

  return `You are my CELPIP Speaking coach. My target is CELPIP level 11–12.

Task: Speaking Task ${task.taskNumber} — ${task.name} (${task.prepSec} s preparation, ${task.responseSec} s speaking).
Question:
${speakingQuestion(item, origin)}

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
