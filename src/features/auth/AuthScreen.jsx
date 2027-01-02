import { Alert, Button, Card, Field, Heading, Logo, SegmentedControl, Text, TextInput, color, fontSize } from '../../design-system/index.js';

// authMode: signin | signup | forgot (send a reset link) | newPassword (after opening the link)
const SUBMIT_LABEL = { signin: 'Sign in', signup: 'Create account', forgot: 'Send reset link', newPassword: 'Save new password' };

const linkStyle = { background: 'none', border: 'none', padding: 0, cursor: 'pointer', color: color.primary, fontSize: fontSize.sm, fontWeight: 600 };

export default function AuthScreen({ v }) {
  const mode = v.authMode;
  return (
    <div style={{ minHeight: '100vh', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
      <Card elevated style={{ width: '100%', maxWidth: 400, padding: '40px clamp(20px, 6vw, 36px)', borderRadius: 14 }}>
        <div style={{ marginBottom: 6 }}>
          <Logo size={36} nameSize={19} />
        </div>
        <Text style={{ margin: '0 0 28px' }}>Structured practice for all four CELPIP test components.</Text>

        {(mode === 'signin' || mode === 'signup') && (
          <SegmentedControl
            value={mode}
            onChange={v.setAuthMode}
            options={[{ value: 'signin', label: 'Sign in' }, { value: 'signup', label: 'Create account' }]}
            style={{ marginBottom: 22 }}
          />
        )}
        {mode === 'forgot' && (
          <div style={{ marginBottom: 18 }}>
            <Heading level="card" style={{ margin: '0 0 6px' }}>Reset your password</Heading>
            <Text style={{ margin: 0 }}>Enter your email and we'll send you a link to set a new password.</Text>
          </div>
        )}
        {mode === 'newPassword' && (
          <div style={{ marginBottom: 18 }}>
            <Heading level="card" style={{ margin: '0 0 6px' }}>Set a new password</Heading>
            <Text style={{ margin: 0 }}>Choose a password with at least 6 characters.</Text>
          </div>
        )}

        <form onSubmit={(e) => { e.preventDefault(); v.submitAuth(); }} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {mode === 'signup' && (
            <Field label="Your name">
              <TextInput type="text" autoComplete="name" placeholder="First and last name" value={v.authName} onChange={v.onAuthNameChange} />
            </Field>
          )}
          {mode !== 'newPassword' && (
            <Field label="Email">
              <TextInput type="email" autoComplete="email" placeholder="you@example.com" value={v.authEmail} onChange={v.onAuthEmailChange} />
            </Field>
          )}
          {mode !== 'forgot' && (
            <Field label={mode === 'newPassword' ? 'New password' : 'Password'}>
              <TextInput
                type="password"
                autoComplete={mode === 'signin' ? 'current-password' : 'new-password'}
                placeholder="••••••••"
                value={v.authPassword}
                onChange={v.onAuthPasswordChange}
              />
            </Field>
          )}
          {mode === 'signin' && (
            <div style={{ marginTop: -6, textAlign: 'right' }}>
              <button type="button" style={linkStyle} onClick={() => v.setAuthMode('forgot')}>Forgot password?</button>
            </div>
          )}
          {v.authError && <Alert tone="danger">{v.authError}</Alert>}
          {v.authInfo && <Alert tone="success">{v.authInfo}</Alert>}
          <Button type="submit" block disabled={v.authBusy} style={{ marginTop: 6, padding: '12px 0', fontSize: 14 }}>
            {v.authBusy ? 'Please wait…' : SUBMIT_LABEL[mode]}
          </Button>
        </form>
        {(mode === 'signin' || mode === 'signup') && (
          <div style={{ marginTop: 18, paddingTop: 18, borderTop: `1px solid ${color.divider}`, textAlign: 'center' }}>
            <Button variant="outline" block onClick={v.enterGuest} disabled={v.authBusy}>Continue as guest</Button>
            <Text size="sm" style={{ marginTop: 8 }}>No account needed. Your answers stay in this browser only.</Text>
          </div>
        )}
        {mode === 'forgot' && (
          <div style={{ marginTop: 18,textAlign: 'center' }}>
            <button type="button" style={linkStyle} onClick={() => v.setAuthMode('signin')}>Back to sign in</button>
          </div>
        )}
      </Card>
    </div>
  );
}

// Shown while the saved session and the user's data are loading.
export function LoadingScreen() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', color: color.textMuted, fontSize: fontSize.md }}>
      Loading your data…
    </div>
  );
}
