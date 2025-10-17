import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteUser } from "../../../api/users";
import { Modal, Button } from "react-bootstrap";

type DeleteConfirmModalProps = {
  isOpen: boolean;
  onClose: () => void;
  userId: number | null;
};

export const DeleteConfirmModal = ({
  isOpen,
  onClose,
  userId,
}: DeleteConfirmModalProps) => {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: deleteUser,
    onSuccess: (deletedId) => {
      queryClient.setQueryData(["users"], (old: any[] = []) =>
        old.filter((u) => u.id !== deletedId)
      );
      onClose();
    },
  });

  const handleDelete = () => {
    if (userId !== null) {
      mutation.mutate(userId);
    }
  };

  return (
    <Modal show={isOpen} onHide={onClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>Confirm Delete</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <p>Are you sure you want to delete this user?</p>
      </Modal.Body>

      <Modal.Footer>
        <Button variant="light" onClick={onClose}>
          Cancel
        </Button>
        <Button
          variant="danger"
          onClick={handleDelete}
          disabled={mutation.isPending}
        >
          {mutation.isPending ? "Deleting..." : "Delete"}
        </Button>
      </Modal.Footer>
    </Modal>
  );
};
