import { useRef } from 'react';
import { MOCK_OPTION_LETTERS } from '../../data/index.js';
import { clbBandInfo } from '../../lib/clb.js';
import VocabSticky from '../vocab/VocabSticky.jsx';
import ExamBar from '../exam/ExamBar.jsx';
import { Alert, BackLink, Badge, Button, Card, Eyebrow, Heading, Mono, PageHeader, Select, color, fontSize, fontWeight, layout, radius, tone } from '../../design-system/index.js';

// Listening / Reading video mock: the whole test lives on this one page. The
// YouTube video plays it; the answer sheet below has a tab per part (or all
// parts at once). Switching tabs keeps the video and every answer. In practice
// each part can be checked on its own; in full-exam mode the test is fixed and
// the whole sheet is checked once, which unlocks Continue.
// Auto-scoring needs the item's answer key (data/videoMocks.js,
// data/readingVideoMocks.js).
export default function VideoMockScreen({ v }) {
  const sec = v.mockSection;
  const item = v.mockItem;
  const isReading = sec.id === 'reading';
  const { answers, part } = v.mock;
  const key = v.mockKey;
  const parts = v.mockGrades;
  const sheetRef = useRef(null);
  // Reading notes belong to this test: a part tab shows that part's notes, All
  // parts shows every note of the test, tagged with its part.
  const testNotes = v.vocab.filter((w) => w.itemId === item.id);
  const notes = part == null ? testNotes : testNotes.filter((w) => w.taskId === sec.tasks[part].id);
  const partTag = (w) => {
    const i = sec.tasks.findIndex((t) => t.id === w.taskId);
    return i < 0 ? 'Whole test' : `Part ${i + 1}`;
  };

  const shown = part == null ? parts : [parts[part]];
  const sum = (list, field) => list.reduce((n, p) => n + p[field], 0);
  const allChecked = parts.every((p) => p.checked);
  const shownChecked = shown.every((p) => p.checked);
  const isLastPart = part === parts.length - 1;

  function showPart(next) {
    v.setMockPart(next);
    sheetRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  // Unanswered questions count as wrong, so confirm before scoring a partly
  // filled sheet. An empty sheet can't be checked in practice.
  function check(target) {
    const list = target == null ? parts : [parts[target]];
    const answered = sum(list, 'answered');
    const total = sum(list, 'count');
    if (answered < total && !window.confirm(`You answered ${answered} of ${total} questions. Unanswered ones count as wrong. Check anyway?`)) return;
    v.checkVideoMock(target);
  }

  return (
    <>
      {v.isFull ? <ExamBar v={v} /> : <BackLink onClick={v.goTaskList}>{sec.name}</BackLink>}
      <PageHeader
        title={`${sec.name} · ${item.label}`}
        subtitle={
          isReading
            ? 'All parts are on this page. Pause the video to read each passage, and switch parts on the answer sheet — your answers stay.'
            : 'All parts are on this page. Play the video and switch parts on the answer sheet as you go — your answers stay.'
        }
        style={{ marginTop: 8, marginBottom: 18 }}
        actions={!v.isFull && (
          <>
            <Select aria-label="Choose a test" value={v.mock.index} onChange={(e) => v.startVideoMock(Number(e.target.value), part)}>
              {v.videoMocks.map((m, i) => (
                <option key={m.id} value={i}>{m.label}{m.answers ? '' : ' — no key yet'}</option>
              ))}
            </Select>
            <Button variant="outline" size="sm" onClick={() => v.startVideoMock(null, part)} style={{ padding: '10px 14px' }}>🔀 Random test</Button>
          </>
        )}
      />

      <div style={{ background: color.media, borderRadius: radius.lg, overflow: 'hidden', marginBottom: 18 }}>
        <iframe
          key={item.youtube}
          src={`https://www.youtube.com/embed/${item.youtube}?rel=0`}
          title={item.label}
          style={{ width: '100%', aspectRatio: '16 / 9', display: 'block', border: 'none' }}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>

      <div ref={sheetRef} style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-start', gap: 20, scrollMarginTop: layout.navHeight + (v.isFull ? 96 : 12) }}>
        <Card style={{ flex: '3 1 420px', minWidth: 0, padding: '20px 22px', marginBottom: 18 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, marginBottom: 12 }}>
            <Heading level="section">Answer sheet</Heading>
            <Mono size="sm" color={color.textMuted} style={{ fontWeight: 400 }}>{sum(parts, 'answered')} / {sum(parts, 'count')} answered</Mono>
          </div>

          <div role="tablist" aria-label="Parts" style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <PartTab label="All parts" active={part == null} onClick={() => v.setMockPart(null)} />
            {parts.map((p, i) => (
              <PartTab
                key={p.name}
                label={`Part ${i + 1}`}
                detail={p.checked ? `✓ ${p.correct}/${p.count}` : `${p.answered}/${p.count}`}
                done={p.checked}
                active={part === i}
                onClick={() => v.setMockPart(i)}
              />
            ))}
          </div>

          {shown.map((p) => (
            <div key={p.name}>
              <Eyebrow color={color.primary} style={{ margin: '18px 0 8px' }}>{p.name}</Eyebrow>
              <PartSheet p={p} offset={sec.numberPerPart ? p.first - 1 : 0} answers={answers} answerKey={key} onPick={v.setMockAnswer} />
            </div>
          ))}

          {!key && (
            <Alert tone="warning" style={{ padding: '9px 13px', borderRadius: radius.md, marginTop: 20 }}>
              ⚠ The answer key for this test hasn't been added yet, so it can't be auto-scored. Pick a test with a key, or add one in src/data/.
            </Alert>
          )}

          {key && shownChecked && (
            <ScoreBadge label={part == null ? 'Whole test' : `Part ${part + 1}`} correct={sum(shown, 'correct')} total={sum(shown, 'count')} clbFromPercent={v.clbFromPercent} style={{ marginTop: 20 }} />
          )}
          {key && part != null && allChecked && (
            <ScoreBadge label="Whole test" correct={sum(parts, 'correct')} total={sum(parts, 'count')} clbFromPercent={v.clbFromPercent} style={{ marginTop: 10 }} />
          )}

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', flexWrap: 'wrap', gap: 10, marginTop: 20 }}>
            {part != null && part > 0 && (
              <Button variant="outline" onClick={() => showPart(part - 1)} style={{ marginRight: 'auto' }}>← Part {part}</Button>
            )}
            {!v.isFull && shownChecked && (
              <Button variant="outline" onClick={() => v.retakeVideoMock(part)}>↺ Retake {part == null ? 'this test' : `Part ${part + 1}`}</Button>
            )}
            {!v.isFull && part != null && !shownChecked && (
              <Button variant="outline" onClick={() => check(part)} disabled={!key || !parts[part].answered}>Check Part {part + 1}</Button>
            )}
            {(part == null || isLastPart) && !allChecked && (
              <Button onClick={() => check(null)} disabled={!key || (!v.isFull && !sum(parts, 'answered'))}>Check whole test</Button>
            )}
            {part != null && !isLastPart && <Button onClick={() => showPart(part + 1)}>Next: Part {part + 2} →</Button>}
            {v.isFull && allChecked && <Button onClick={v.continueExam}>{v.continueBtnLabel}</Button>}
          </div>
        </Card>
        {isReading && (
          <VocabSticky
            key={`${item.id}-${part}`}
            title={part == null ? 'Test notes' : `Part ${part + 1} notes`}
            vocab={notes}
            labelOf={part == null ? partTag : undefined}
            onAdd={v.addVocab}
            onDelete={v.deleteVocab}
            style={{ top: layout.navHeight + (v.isFull ? 96 : 16), marginBottom: 18 }}
          />
        )}
      </div>
    </>
  );
}

function PartTab({ label, detail, active, done, onClick }) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      className="ds-focusable"
      onClick={onClick}
      style={{
        display: 'flex', alignItems: 'baseline', gap: 7, padding: '8px 13px', borderRadius: radius.pill, cursor: 'pointer',
        fontSize: fontSize.sm, fontWeight: fontWeight.bold,
        border: `1px solid ${active ? color.primary : color.borderStrong}`,
        background: active ? color.primary : color.surface,
        color: active ? color.textOnInverse : color.text,
      }}
    >
      {label}
      {detail && <Mono size={11.5} color={active ? color.textOnInverse : done ? color.success : color.textSecondary}>{detail}</Mono>}
    </button>
  );
}

// One part's questions: a row of letters each, marked once the part is checked.
// `offset` is taken off the number shown, so a part can count from 1.
function PartSheet({ p, offset, answers, answerKey, onPick }) {
  const letters = p.options || MOCK_OPTION_LETTERS;
  return (
    <div style={{ display: 'grid', gridTemplateColumns: `repeat(auto-fill, minmax(${letters.length > 4 ? 212 : 180}px, 1fr))`, gap: 8 }}>
      {Array.from({ length: p.count }, (_, i) => p.first + i).map((n) => {
        const picked = answers[n];
        const correctLetter = answerKey ? answerKey[n - 1] : null;
        const isRight = p.checked && picked === correctLetter;
        const isWrong = p.checked && !isRight;
        return (
          <div key={n} style={{ display: 'flex', alignItems: 'center', gap: 6, border: '1px solid ' + (isRight ? color.success : isWrong ? color.danger : color.border), borderRadius: radius.md, padding: '7px 9px', background: isRight ? tone.success.bg : isWrong ? tone.danger.bg : color.surfaceSubtle }}>
            <Mono size={12} color={color.textSecondary} style={{ width: 20 }}>{n - offset}.</Mono>
            {letters.map((L) => (
              <button
                key={L}
                type="button"
                className="ds-focusable"
                disabled={p.checked}
                onClick={() => onPick(n, L)}
                aria-label={`${p.name}, question ${n - offset}, answer ${L}`}
                aria-pressed={picked === L}
                style={{
                  width: 26, height: 26, borderRadius: radius.sm, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0,
                  fontSize: 12, fontWeight: 700, cursor: p.checked ? 'default' : 'pointer', userSelect: 'none',
                  background: picked === L ? color.primary : color.surface,
                  color: picked === L ? color.textOnInverse : color.textSecondary,
                  border: '1px solid ' + (picked === L ? color.primary : color.borderStrong),
                }}
              >
                {L}
              </button>
            ))}
            {isWrong && <Mono size={11.5} color={color.success}>→{correctLetter}</Mono>}
          </div>
        );
      })}
    </div>
  );
}

function ScoreBadge({ label, correct, total, clbFromPercent, style }) {
  const clb = clbFromPercent(Math.round((correct / total) * 100));
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap', ...style }}>
      <Mono size={15}>{label}: {correct} / {total} correct</Mono>
      <Badge tone={clbBandInfo(clb)} mono size="md" style={{ padding: '5px 12px' }}>CLB {clb}</Badge>
    </div>
  );
}
