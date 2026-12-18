import { Button, ModalFoot, ModalHead } from '../components/ui';
import { useApp } from '../context/AppContext';
import { useModal } from '../context/ModalContext';
import { useToast } from '../context/ToastContext';

export default function LogoutModal() {
  const { logout } = useApp();
  const { closeModal } = useModal();
  const toast = useToast();

  return (
    <>
      <ModalHead title="Log out" sub="Are you sure you want to end your session?" onClose={closeModal} />
      <ModalFoot>
        <Button variant="outline" onClick={closeModal}>Cancel</Button>
        <Button
          variant="danger"
          icon="logout"
          onClick={() => { closeModal(); logout(); toast('You have been logged out.', 'info'); }}
        >
          Log out
        </Button>
      </ModalFoot>
    </>
  );
}
