import { Button, DescBox, ModalFoot, ModalHead } from '../components/ui';
import { useApp } from '../context/AppContext';
import { useModal } from '../context/ModalContext';
import { useToast } from '../context/ToastContext';

export default function DeleteUserModal({ user, onDone }) {
  const { setUsers } = useApp();
  const { closeModal } = useModal();
  const toast = useToast();

  const remove = () => {
    setUsers(list => list.filter(x => x.id !== user.id));
    closeModal();
    toast(`User "${user.username}" deleted.`, 'success');
    onDone?.();
  };

  return (
    <>
      <ModalHead
        title="Delete user?"
        sub={<>This will permanently remove <strong>{user.username}</strong> ({user.email}).</>}
        onClose={closeModal}
      />
      <DescBox>Deleting a user revokes their access immediately. Existing alert records are kept.</DescBox>
      <ModalFoot>
        <Button variant="ghost" onClick={closeModal}>Cancel</Button>
        <Button variant="danger" icon="trash" onClick={remove}>Delete User</Button>
      </ModalFoot>
    </>
  );
}
