import { useState } from 'react';
import Icon from '../components/Icon';
import { Avatar, Badge, Button, Card, CardHead, EmptyRow, IconButton, SELECT, Table, Td, Th, Tr } from '../components/ui';
import UserModal from '../modals/UserModal';
import DeleteUserModal from '../modals/DeleteUserModal';
import { useApp } from '../context/AppContext';
import { useModal } from '../context/ModalContext';
import { useToast } from '../context/ToastContext';
import { ROLE_LABEL } from '../lib/utils';

export default function UsersPage() {
  const { users, session } = useApp();
  const { openModal } = useModal();
  const toast = useToast();
  const [q, setQ] = useState('');
  const [role, setRole] = useState('');
  const [status, setStatus] = useState('');

  // Like the original, the list is redrawn with cleared filters after a change.
  const resetFilters = () => { setQ(''); setRole(''); setStatus(''); };

  const needle = q.toLowerCase();
  const list = users.filter(u =>
    (!needle || u.username.toLowerCase().includes(needle) || u.email.toLowerCase().includes(needle)) &&
    (!role || u.role === role) && (!status || u.status === status));

  const confirmDelete = u => {
    if (u.username === session.username) { toast('You cannot delete the account you are signed in with.', 'error'); return; }
    openModal(<DeleteUserModal user={u} onDone={resetFilters} />, { narrow: true });
  };

  return (
    <Card>
      <CardHead title="All Users" sub={`${users.length} accounts registered`}>
        <Button icon="plus" onClick={() => openModal(<UserModal onDone={resetFilters} />)}>Add User</Button>
      </CardHead>

      <div className="mb-4 flex flex-wrap items-center gap-2.5">
        <div className="relative max-w-[320px] min-w-[190px] flex-1 mobile:max-w-none">
          <span className="absolute top-1/2 left-[11px] -translate-y-1/2 text-txt-3"><Icon name="search" className="size-[15px]" /></span>
          <input
            className="w-full rounded-[11px] border-[1.5px] border-line bg-white py-[9.5px] pr-3 pl-9 text-[13.5px] transition-all duration-180 focus:border-blue focus:shadow-focus focus:outline-none"
            placeholder="Search by username or email..."
            value={q}
            onChange={e => setQ(e.target.value)}
          />
        </div>
        <select className={SELECT} value={role} onChange={e => setRole(e.target.value)}>
          <option value="">All Roles</option>
          <option value="admin">Administrator</option>
          <option value="user">User</option>
        </select>
        <select className={SELECT} value={status} onChange={e => setStatus(e.target.value)}>
          <option value="">All Statuses</option>
          <option value="Active">Active</option>
          <option value="Suspended">Suspended</option>
        </select>
      </div>

      <Table>
        <thead>
          <tr><Th>ID</Th><Th>Username</Th><Th>Email</Th><Th>Role</Th><Th>Status</Th><Th right>Actions</Th></tr>
        </thead>
        <tbody>
          {list.length ? list.map(u => (
            <Tr key={u.id}>
              <Td>#{u.id}</Td>
              <Td>
                <div className="flex items-center gap-2.5 font-semibold">
                  <Avatar size="sm">{u.username[0]}</Avatar>{u.username}
                </div>
              </Td>
              <Td>{u.email}</Td>
              <Td><Badge color={u.role === 'admin' ? 'blue' : 'gray'}>{ROLE_LABEL[u.role]}</Badge></Td>
              <Td><Badge color={u.status === 'Active' ? 'green' : 'orange'}>{u.status}</Badge></Td>
              <Td>
                <div className="flex justify-end gap-1.5">
                  <IconButton small tone="edit" title="Edit user" onClick={() => openModal(<UserModal id={u.id} onDone={resetFilters} />)}>
                    <Icon name="edit" className="size-[15px]" />
                  </IconButton>
                  <IconButton small tone="del" title="Delete user" onClick={() => confirmDelete(u)}>
                    <Icon name="trash" className="size-[15px]" />
                  </IconButton>
                </div>
              </Td>
            </Tr>
          )) : (
            <EmptyRow colSpan={6}>No users match your search.</EmptyRow>
          )}
        </tbody>
      </Table>
    </Card>
  );
}
