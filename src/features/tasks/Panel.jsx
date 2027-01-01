import { Card, Eyebrow, color } from '../../design-system/index.js';

// A card with its own header bar. Tasks use one for the question (blue header)
// and a separate one for the answer, so the two never run together.
export default function Panel({ label, aside, question = false, style, children }) {
  return (
    <Card style={{ padding: 0, overflow: 'hidden', ...style }}>
      <div
        style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap',
          minHeight: 46, padding: '8px 22px',
          background: question ? color.primarySoft : color.surfaceSubtle,
          borderBottom: `1px solid ${color.divider}`,
        }}
      >
        <Eyebrow color={question ? color.primary : undefined}>{label}</Eyebrow>
        {aside && <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>{aside}</div>}
      </div>
      <div style={{ padding: '20px 22px 22px' }}>{children}</div>
    </Card>
  );
}
