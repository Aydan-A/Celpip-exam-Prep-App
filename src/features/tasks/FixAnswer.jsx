import { useState } from 'react';
import { Button, CopyButton, Eyebrow, TextArea, color, fontSize } from '../../design-system/index.js';
import { chatGptUrl } from '../../lib/chatPrompt.js';
import RedPenView from '../answers/RedPenView.jsx';

const countWords = (text) => (text.trim().match(/\S+/g) || []).length;

// "Give me a better, fixed answer": opens the user's own ChatGPT with the
// question and their answer (the prompt is copied too); they paste the result
// back and the red pen shows what changed. `getPrompt` / `getPracticePrompt`
// build the text on click; the practice button is optional.
export default function FixAnswer({ original, value, onChange, getPrompt, getPracticePrompt, hint, pasteLabel }) {
  const [opened, setOpened] = useState(false);
  const hasAnswer = !!original.trim();

  function open(prompt) {
    navigator.clipboard?.writeText(prompt)?.catch(() => {});
    window.open(chatGptUrl(prompt), '_blank', 'noopener');
    setOpened(true);
  }

  return (
    <div>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <Button onClick={() => open(getPrompt())} disabled={!hasAnswer}>✨ Give me a better, fixed answer</Button>
        {getPracticePrompt && <Button variant="outline" onClick={() => open(getPracticePrompt())}>💬 Practise in ChatGPT</Button>}
      </div>
      <div style={{ fontSize: fontSize.sm, color: color.textSecondary, lineHeight: 1.5, marginTop: 8 }}>
        {!hasAnswer
          ? 'Write your answer first, then this button corrects it.'
          : opened
            ? 'The prompt is also copied. If ChatGPT opens empty, paste it with ⌘V / Ctrl+V.'
            : hint}
      </div>

      {(opened || value) && (
        <div style={{ marginTop: 14 }}>
          <Eyebrow style={{ marginBottom: 6 }}>{pasteLabel}</Eyebrow>
          <TextArea placeholder="Paste the fixed answer from ChatGPT here to see every correction marked…" value={value} onChange={onChange} minHeight={140} />
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, marginTop: 8 }}>
            <div style={{ fontSize: 12, color: color.textMuted }}>{countWords(value)} words</div>
            <CopyButton text={value} />
          </div>
          {hasAnswer && value.trim() && <RedPenView original={original} improved={value} style={{ marginTop: 12 }} />}
        </div>
      )}
    </div>
  );
}
