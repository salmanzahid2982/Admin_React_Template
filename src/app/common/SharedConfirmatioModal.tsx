import React from 'react';
import { Modal, Button } from 'react-bootstrap';

// Define props interface
interface ConfirmationModalProps {
  show: boolean;
  onHide: () => void;
  onConfirm: () => void;
  title?: string;
  message?: string;
  confirmText?: string;
  cancelText?: string;
  buttonColor?: string;
}

const ConfirmationModal: React.FC<ConfirmationModalProps> = ({
  show,
  onHide,
  onConfirm,
  title = "Are you sure?",
  message = "Do you really want to proceed with this action? This action cannot be undone.",
  confirmText = "Confirm",
  cancelText = "Cancel",
  buttonColor,
}) => {
  return (
    <Modal
      show={show}
      centered
      aria-labelledby="confirmation-modal"
      backdrop="static"
      className="confirmation-modal"
    >
      <Modal.Header>
        <Modal.Title
          id="confirmation-modal"
          style={{ color: buttonColor, fontSize: "inherit" }}
          className="fw-bold"
        >
          {title}
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <p className="text-muted">{message}</p>
      </Modal.Body>
      <Modal.Footer>
        <Button
          variant="outline-secondary"
          onClick={onHide}
          className="rounded-pill px-4"
        >
          {cancelText}
        </Button>
        <Button
          variant="danger"
          onClick={onConfirm}
          style={{ backgroundColor: buttonColor }}
          className="rounded-pill px-4"
        >
          {confirmText}
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default ConfirmationModal;
