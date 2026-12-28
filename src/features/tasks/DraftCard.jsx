import { useState } from 'react';
import { Button, Card, CopyButton, Eyebrow, SegmentedControl, Text, color, fontSize, fontWeight, lineHeight, radius } from '../../design-system/index.js';
import { GuideList } from '../practice/SectionGuide.jsx';
import { DRAFTS } from '../../data/drafts.js';

const TABS = [
  { value: 'model', label: 'Model' },
  { value: 'opening', label: 'Opening' },
  { value: 'body', label: 'Body' },
  { value: 'ending', label: 'Ending' },
];
const OPEN_KEY = 'celpip_draft_open';

function readOpen() {
  try {
    return localStorage.getItem(OPEN_KEY) === '1';
  } catch {
    return false;
  }
}

// Speed draft for one task (practice only): the full frame with [slots], plus
// opening / body / ending phrase banks. Open or closed is remembered per browser.
export default function DraftCard({ taskId }) {
  const draft = DRAFTS[taskId];
  const [open, setOpen] = useState(readOpen);
  const [tab, setTab] = useState('model');
  if (!draft) return null;

  function toggle() {
    setOpen((o) => {
      try {
        localStorage.setItem(OPEN_KEY, o ? '0' : '1');
      } catch {}
      return !o;
    });
  }

  return (
    <Card style={{ padding: '14px 22px', marginBottom: 16 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap' }}>
        <div>
          <Eyebrow>⚡ Speed draft</Eyebrow>
          {!open && <Text size="sm" style={{ marginTop: 2 }}>The frame for this task: model, opening, body and ending.</Text>}
        </div>
        <Button variant="outline" size="sm" aria-expanded={open} onClick={toggle}>
          {open ? 'Hide draft' : 'Show draft'}
        </Button>
      </div>

      {open && (
        <div style={{ marginTop: 14 }}>
          <SegmentedControl options={TABS} value={tab} onChange={setTab} style={{ marginBottom: 14 }} />
          {draft.note && <Text size="sm" style={{ marginBottom: 12 }}>{draft.note}</Text>}
          {tab === 'model' ? (
            <>
              <FrameText text={draft.model} />
              <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 10 }}>
                <CopyButton text={draft.model} label="📋 Copy frame" />
              </div>
            </>
          ) : (
            <GuideList items={draft[tab]} />
          )}
        </div>
      )}
    </Card>
  );
}

// The frame, with each [slot] highlighted so the fixed words and the parts you
// fill in are easy to tell apart.
function FrameText({ text }) {
  return (
    <div style={{ whiteSpace: 'pre-wrap', fontSize: fontSize.md, lineHeight: lineHeight.loose, color: color.textBody, background: color.surfaceSubtle, border: `1px solid ${color.border}`, borderRadius: radius.md, padding: '14px 16px' }}>
      {text.split(/(\[[^\]]+\])/).map((part, i) =>
        part.startsWith('[') ? (
          <span key={i} style={{ color: color.primary, fontWeight: fontWeight.medium, background: color.primarySoft, borderRadius: 4, padding: '0 3px' }}>{part}</span>
        ) : (
          part
        ),
      )}
    </div>
  );
}
