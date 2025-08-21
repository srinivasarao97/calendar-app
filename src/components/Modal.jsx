import React from "react";

function Modal({ isOpen, onClose, title, children }) {
  if (!isOpen) return null;

  // handler for background click
  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50"
      onClick={handleOverlayClick} // close when clicking overlay
    >
      <div
        className="bg-white rounded-lg shadow-lg w-96 p-4"
        onClick={(e) => e.stopPropagation()} // prevent modal clicks from closing
      >
        {/* Header */}
        <div className="flex justify-between items-center border-b pb-2 mb-2">
          <h2 className="text-lg font-bold">{title}</h2>
          <button
            className="text-gray-500 hover:text-black"
            onClick={onClose}
          >
            ✖
          </button>
        </div>

        {/* Content */}
        <div className="space-y-2">{children}</div>
      </div>
    </div>
  );
}

export default Modal;
