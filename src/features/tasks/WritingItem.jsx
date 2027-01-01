import { Badge, Button, Card, Eyebrow, Heading, TextArea, Text, color, font, fontSize, fontWeight, lineHeight, radius } from '../../design-system/index.js';
import { buildWritingFixPrompt } from '../../lib/chatPrompt.js';
import { GuideList } from '../practice/SectionGuide.jsx';
import TaskTimer from './TaskTimer.jsx';
import ItemFilter from './ItemFilter.jsx';
import DraftCard from './DraftCard.jsx';
import Panel from './Panel.jsx';
import FixAnswer from './FixAnswer.jsx';
import { optionName } from './WritingPrompt.jsx';

const countWords = (text) => (text.trim().match(/\S+/g) || []).length;

// Writing item: the question and the response sit side by side in separate
// panels, like the exam (stacked on narrow screens). Below them: a better
// answer (the user's own one fixed, or the CLB 10–12 model), the speed draft
// and the task tips. In exam mode everything below stays hidden until time is up.
export default function WritingItem({ v }) {
  const { item, task, taskState: t, handlers } = v;
  const words = countWords(t.text);
  const saved = t.savedId && v.savedAnswers.find((a) => a.id === t.savedId);
  const upToDate = saved && saved.text === t.text && saved.choice === t.choice && (saved.improved || '') === (t.improved.trim() ? t.improved : '');
  const helpUnlocked = v.isPractice || t.timeLeft === 0;
  const category = task.filter && item[task.filter.key];
  const instruction = item.instruction || task.itemInstruction;
  const saveButton = (
    <Button size="sm" onClick={handlers.saveWritingAnswer} disabled={!words || upToDate}>
      {upToDate ? '✓ Saved' : saved ? 'Update saved answer' : 'Save answer'}
    </Button>
  );

  return (
    <>
      {v.isPractice && task.filter && <ItemFilter filter={task.filter} active={v.itemFilter} onPick={handlers.pickItemFilter} />}
      <TaskTimer v={v} label={`Countdown timer (${task.minutes} min)`} />

      <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start', flexWrap: 'wrap', marginBottom: 16 }}>
        <Panel
          question
          label="Question"
          style={{ flex: '1 1 400px', minWidth: 0 }}
          aside={
            <>
              {category && <Badge tone="primary">{category}</Badge>}
              {v.isPractice && <Button variant="outline" size="sm" onClick={handlers.rerollItem}>🔀 New question</Button>}
            </>
          }
        >
          {item.title && <Heading level="card" style={{ marginBottom: 10 }}>{item.title}</Heading>}
          <p style={{ margin: 0, fontSize: fontSize.lg, lineHeight: lineHeight.loose, color: color.text }}>{item.prompt}</p>

          {instruction && (
            <div style={{ marginTop: 16, paddingTop: 16, borderTop: `1px solid ${color.divider}` }}>
              <div style={{ fontSize: fontSize.lg, fontWeight: fontWeight.bold, color: color.text, lineHeight: lineHeight.normal }}>{instruction}</div>
              {item.points && (
                <ol style={{ margin: '8px 0 0', paddingLeft: 22, display: 'flex', flexDirection: 'column', gap: 6 }}>
                  {item.points.map((p) => (
                    <li key={p} style={{ fontSize: fontSize.lg, color: color.text, lineHeight: lineHeight.normal }}>{p}</li>
                  ))}
                </ol>
              )}
            </div>
          )}

          {item.options && (
            <div role="radiogroup" aria-label="Survey options" style={{ display: 'grid', gap: 10, marginTop: 16 }}>
              {item.options.map((o, i) => (
                <ChoiceCard key={i} letter={'AB'[i]} text={o} selected={t.choice === i} onClick={() => handlers.chooseSurveyOption(i)} />
              ))}
            </div>
          )}
        </Panel>

        <Panel
          label="Your response"
          style={{ flex: '1 1 400px', minWidth: 0 }}
          aside={<WordCount words={words} min={task.wordMin} max={task.wordMax} />}
        >
          <TextArea aria-label="Your response" placeholder="Write your response here…" value={t.text} onChange={handlers.onWritingText} minHeight={340} style={{ fontSize: fontSize.lg }} />
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 12 }}>{saveButton}</div>
        </Panel>
      </div>

      {helpUnlocked && (
        <Panel label="Better answer" style={{ marginBottom: 16 }}>
          <FixAnswer
            original={t.text}
            value={t.improved}
            onChange={handlers.onImprovedChange}
            getPrompt={() => buildWritingFixPrompt({ task, item, text: t.text, choice: t.choice })}
            hint="Opens ChatGPT with this question and your answer, and asks for a corrected level 11–12 version that keeps your ideas."
            pasteLabel="Your fixed answer"
          />
          {t.improved.trim() && <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 12 }}>{saveButton}</div>}

          {item.sample && (
            <div style={{ borderTop: `1px solid ${color.divider}`, marginTop: 18, paddingTop: 18 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap' }}>
                <div style={{ flex: '1 1 260px' }}>
                  <Heading level="section" style={{ marginBottom: 4 }}>Model answer</Heading>
                  <Text size="sm">Written to the CLB 10–12 standard for this exact task. Compare its structure with yours — don't memorise it.</Text>
                </div>
                <Button variant="outline" size="sm" aria-expanded={t.showSample} onClick={handlers.toggleSample}>
                  {t.showSample ? 'Hide model answer' : 'Show model answer'}
                </Button>
              </div>
              {t.showSample && <ModelAnswer item={item} task={task} />}
            </div>
          )}
        </Panel>
      )}

      {v.isPractice && <DraftCard taskId={task.id} />}

      {helpUnlocked && (
        <Card style={{ padding: '18px 22px', marginBottom: 16 }}>
          <Heading level="section" style={{ marginBottom: 12 }}>How to score 11–12 on this task</Heading>
          <GuideList items={task.tips} />
        </Card>
      )}
    </>
  );
}

// Live word count, coloured against the target range.
function WordCount({ words, min, max }) {
  const tone = !words ? 'neutral' : words < min ? 'warning' : words > max ? 'danger' : 'success';
  return <Badge tone={tone} mono>{words} / {min}–{max} words</Badge>;
}

// Survey option as a card: letter badge + the full option text.
function ChoiceCard({ letter, text, selected, onClick }) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      className="ds-focusable"
      onClick={onClick}
      style={{
        display: 'flex',
        alignItems: 'flex-start',
        gap: 12,
        width: '100%',
        padding: '12px 14px',
        textAlign: 'left',
        cursor: 'pointer',
        borderRadius: radius.md,
        border: `1px solid ${selected ? color.primary : color.borderStrong}`,
        background: selected ? color.primarySoft : color.surface,
        color: color.text,
      }}
    >
      <span
        style={{
          flex: 'none',
          width: 26,
          height: 26,
          borderRadius: radius.pill,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: font.mono,
          fontSize: fontSize.sm,
          fontWeight: fontWeight.bold,
          background: selected ? color.primary : color.surfaceMuted,
          color: selected ? color.surface : color.textSecondary,
        }}
      >
        {letter}
      </span>
      <span style={{ fontSize: fontSize.lg, lineHeight: lineHeight.normal, paddingTop: 2 }}>
        <span style={{ fontWeight: fontWeight.bold }}>Option {letter}: </span>{text}
      </span>
    </button>
  );
}

function ModelAnswer({ item, task }) {
  return (
    <div style={{ marginTop: 16 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 12 }}>
        <Badge tone="success" mono>CLB 10–12</Badge>
        <Badge mono>{countWords(item.sample)} words</Badge>
        {item.options && item.sampleChoice != null && <Badge tone="primary">Chose {optionName(item.sampleChoice)}</Badge>}
      </div>
      <div style={{ whiteSpace: 'pre-wrap', fontSize: fontSize.lg, lineHeight: lineHeight.loose, color: color.textBody, background: color.surfaceSubtle, border: `1px solid ${color.border}`, borderRadius: radius.md, padding: '16px 18px', marginBottom: 14 }}>
        {item.sample}
      </div>
      {task.sampleNotes && (
        <>
          <Eyebrow style={{ marginBottom: 8 }}>Why it scores high</Eyebrow>
          <GuideList items={task.sampleNotes} />
        </>
      )}
    </div>
  );
}
