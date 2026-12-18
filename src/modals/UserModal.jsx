import { useState } from 'react';
import { Button, ErrorText, Field, FORM_GRID, inputCls, ModalFoot, ModalHead } from '../components/ui';
import { useApp } from '../context/AppContext';
import { useModal } from '../context/ModalContext';
import { useToast } from '../context/ToastContext';
import { EMAIL_RE, todayISO } from '../lib/utils';

/* Add / edit a user. `self` = the profile "Edit Profile" form (no role or status). */
export default function UserModal({ id, self = false, onDone }) {
  const { users, setUsers, setSession } = useApp();
  const { closeModal } = useModal();
  const toast = useToast();
  const u = id ? users.find(x => x.id === id) : null;

  const [form, setForm] = useState({
    username: u ? u.username : '',
    email: u ? u.email : '',
    role: u ? u.role : 'user',
    status: u ? u.status : 'Active',
    password: u ? u.password : ''
  });
  const [invalid, setInvalid] = useState({});
  const set = key => e => setForm(f => ({ ...f, [key]: e.target.value }));

  const submit = e => {
    e.preventDefault();
    const un = form.username.trim(), em = form.email.trim(), pw = form.password;
    const bad = {
      username: un.length < 3 || users.some(x => x.username.toLowerCase() === un.toLowerCase() && x.id !== id),
      email: !EMAIL_RE.test(em) || users.some(x => x.email.toLowerCase() === em.toLowerCase() && x.id !== id),
      password: pw.length < 5
    };
    setInvalid(bad);
    if (bad.username || bad.email || bad.password) return;

    if (u) {
      const changes = { username: un, email: em, password: pw, ...(self ? {} : { role: form.role, status: form.status }) };
      setUsers(list => list.map(x => (x.id === u.id ? { ...x, ...changes } : x)));
      // Keep the signed-in session pointing at the renamed account.
      setSession(s => (s && s.username === u.username ? { ...s, username: un } : s));
      toast(`User "${un}" updated.`, 'success');
    } else {
      setUsers(list => [...list, {
        id: Math.max(0, ...list.map(x => x.id)) + 1,
        username: un, email: em, role: form.role, status: form.status,
        password: pw, joined: todayISO(), lastLogin: '—'
      }]);
      toast(`User "${un}" added.`, 'success');
    }
    closeModal();
    onDone?.();
  };

  // The original styled these selects only with the browser defaults.
  const selectCls = 'native-select';

  return (
    <>
      <ModalHead
        title={u ? 'Edit User' : 'Add New User'}
        sub={u ? <>Update account for <strong>{u.username}</strong></> : 'Create a new account with a role and status.'}
        onClose={closeModal}
      />
      <form noValidate onSubmit={submit}>
        <div className={FORM_GRID}>
          <Field label="Username">
            <input className={inputCls(invalid.username)} value={form.username} onChange={set('username')} placeholder="e.g. john" />
            <ErrorText show={invalid.username}>Username is required (min 3 characters).</ErrorText>
          </Field>
          <Field label="Email">
            <input className={inputCls(invalid.email)} type="email" value={form.email} onChange={set('email')} placeholder="name@company.com" />
            <ErrorText show={invalid.email}>A valid email is required.</ErrorText>
          </Field>
          {!self && (
            <>
              <Field label="Role">
                <select className={selectCls} value={form.role} onChange={set('role')}>
                  <option value="user">User</option>
                  <option value="admin">Administrator</option>
                </select>
              </Field>
              <Field label="Status">
                <select className={selectCls} value={form.status} onChange={set('status')}>
                  <option value="Active">Active</option>
                  <option value="Suspended">Suspended</option>
                </select>
              </Field>
            </>
          )}
          <Field label="Password" full={!self}>
            <input
              className={inputCls(invalid.password)}
              type="text"
              value={form.password}
              onChange={set('password')}
              placeholder={u ? 'Leave unchanged' : 'Set an initial password'}
            />
            <ErrorText show={invalid.password}>Password is required (min 5 characters).</ErrorText>
          </Field>
        </div>
        <ModalFoot>
          <Button variant="ghost" onClick={closeModal}>Cancel</Button>
          <Button type="submit" icon="save">{u ? 'Save Changes' : 'Add User'}</Button>
        </ModalFoot>
      </form>
    </>
  );
}
