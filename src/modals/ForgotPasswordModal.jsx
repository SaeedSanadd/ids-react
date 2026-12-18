import { useState } from 'react';
import Icon from '../components/Icon';
import { Button, Field, ModalFoot, ModalHead, WRAP_INPUT } from '../components/ui';
import { useModal } from '../context/ModalContext';
import { useToast } from '../context/ToastContext';
import { EMAIL_RE } from '../lib/utils';

export default function ForgotPasswordModal() {
  const { closeModal } = useModal();
  const toast = useToast();
  const [email, setEmail] = useState('');

  const send = () => {
    if (!EMAIL_RE.test(email.trim())) { toast('Please enter a valid email address.', 'error'); return; }
    closeModal();
    toast('If this email is registered, a reset link has been sent.', 'success');
  };

  return (
    <>
      <ModalHead title="Reset password" sub="Demonstration only — no email is sent." onClose={closeModal} />
      <Field label="Email address">
        <div className="relative flex items-center">
          <span className="pointer-events-none absolute left-3 text-txt-3"><Icon name="mail" className="size-4" /></span>
          <input
            type="email"
            placeholder="you@company.com"
            className={WRAP_INPUT}
            value={email}
            onChange={e => setEmail(e.target.value)}
            autoFocus
          />
        </div>
      </Field>
      <ModalFoot>
        <Button variant="ghost" onClick={closeModal}>Cancel</Button>
        <Button icon="mail" onClick={send}>Send reset link</Button>
      </ModalFoot>
    </>
  );
}
