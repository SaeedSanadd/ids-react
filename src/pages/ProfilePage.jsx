import { useState } from 'react';
import { Avatar, Badge, Button, Card, CardHead, Detail, DETAIL_GRID, ErrorText, Field, GRID_HALF, inputCls, ModalFoot } from '../components/ui';
import UserModal from '../modals/UserModal';
import { useApp } from '../context/AppContext';
import { useModal } from '../context/ModalContext';
import { useToast } from '../context/ToastContext';
import { cn, isoToLabel, ROLE_LABEL } from '../lib/utils';

const EMPTY_PW = { cur: '', next: '', confirm: '' };

export default function ProfilePage() {
  const { users, setUsers, session } = useApp();
  const { openModal } = useModal();
  const toast = useToast();
  const u = users.find(x => x.username === session.username) || {};

  const [pw, setPw] = useState(EMPTY_PW);
  const [invalid, setInvalid] = useState({});
  const set = key => e => setPw(p => ({ ...p, [key]: e.target.value }));

  const changePassword = e => {
    e.preventDefault();
    const bad = {
      cur: pw.cur !== u.password,
      next: pw.next.length < 5,
      confirm: pw.confirm !== pw.next
    };
    setInvalid(bad);
    if (bad.cur || bad.next || bad.confirm) return;
    setUsers(list => list.map(x => (x.id === u.id ? { ...x, password: pw.next } : x)));
    setPw(EMPTY_PW);
    setInvalid({});
    toast('Password updated successfully.', 'success');
  };

  return (
    <div className={cn(GRID_HALF, 'items-start')}>
      <Card>
        <div className="mb-[18px] flex flex-wrap items-center gap-[22px] border-b border-line pb-[18px]">
          <Avatar size="lg">{u.username ? u.username[0] : '?'}</Avatar>
          <div>
            <h2 className="font-poppins text-[20px] font-bold">{u.username || ''}</h2>
            <div className="mt-[3px] text-[13px] text-txt-2">{u.email || ''}</div>
            <div className="mt-2.5 flex flex-wrap gap-2">
              <Badge color={u.role === 'admin' ? 'blue' : 'gray'}>{ROLE_LABEL[u.role] || ''}</Badge>
              <Badge color={u.status === 'Active' ? 'green' : 'orange'}>{u.status || ''}</Badge>
            </div>
          </div>
        </div>
        <div className={DETAIL_GRID}>
          <Detail label="Full name">{u.username || ''}</Detail>
          <Detail label="Email" mono>{u.email || ''}</Detail>
          <Detail label="Role">{ROLE_LABEL[u.role] || ''}</Detail>
          <Detail label="Account status">{u.status || ''}</Detail>
          <Detail label="Join date">{u.joined ? isoToLabel(u.joined) : '—'}</Detail>
          <Detail label="Last login">{u.lastLogin || '—'}</Detail>
        </div>
        <ModalFoot start>
          <Button icon="edit" onClick={() => openModal(<UserModal id={u.id} self />)}>Edit Profile</Button>
        </ModalFoot>
      </Card>

      <Card>
        <CardHead title="Change Password" sub="Stored locally for this demo" />
        <form noValidate onSubmit={changePassword}>
          <Field label="Current password">
            <input className={inputCls(invalid.cur)} type="password" autoComplete="current-password" value={pw.cur} onChange={set('cur')} />
            <ErrorText show={invalid.cur}>Current password is incorrect.</ErrorText>
          </Field>
          <Field label="New password">
            <input className={inputCls(invalid.next)} type="password" autoComplete="new-password" value={pw.next} onChange={set('next')} />
            <ErrorText show={invalid.next}>Minimum 5 characters.</ErrorText>
          </Field>
          <Field label="Confirm new password">
            <input className={inputCls(invalid.confirm)} type="password" autoComplete="new-password" value={pw.confirm} onChange={set('confirm')} />
            <ErrorText show={invalid.confirm}>Passwords do not match.</ErrorText>
          </Field>
          <Button type="submit" icon="key">Save Changes</Button>
        </form>
      </Card>
    </div>
  );
}
