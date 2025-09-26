// src/components/ConfirmationModal.jsx
import { Dialog, Transition } from '@headlessui/react';
import { Fragment } from 'react';

function ConfirmationModal({ open, onClose, data }) {
  if (!data) return null;

  return (
    <Transition show={open} as={Fragment}>
      <Dialog
        as="div"
        className="fixed inset-0 z-50 flex items-center justify-center"
        onClose={onClose}
      >
        {/* Overlay */}
        <Transition.Child
          as={Fragment}
          enter="transition-opacity duration-200"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="transition-opacity duration-150"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <Dialog.Overlay className="modal-overlay" />
        </Transition.Child>

        {/* Modal Content */}
        <Transition.Child
          as={Fragment}
          enter="transition-transform duration-200"
          enterFrom="scale-95 opacity-0"
          enterTo="scale-100 opacity-100"
          leave="transition-transform duration-150"
          leaveFrom="scale-100 opacity-100"
          leaveTo="scale-95 opacity-0"
        >
          <div className="modal-container">
            <Dialog.Title className="modal-title">Order Confirmation</Dialog.Title>
            
            <div className="modal-content">
              <p><strong>Name:</strong> {data.name}</p>
              <p><strong>Email:</strong> {data.email}</p>
              <p><strong>Address:</strong> {data.address}</p>
              <p><strong>Phone:</strong> {data.phone}</p>
              <p><strong>Card:</strong> **** **** **** {data.cardNumber?.slice(-4)}</p>
              <p><strong>Expiry:</strong> {data.expiry}</p>
            </div>

            <button
              className="modal-button"
              onClick={onClose}
            >
              Close
            </button>
          </div>
        </Transition.Child>
      </Dialog>
    </Transition>
  );
}

export default ConfirmationModal;
