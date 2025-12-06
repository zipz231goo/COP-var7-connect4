import React from "react";
import ReactDOM from "react-dom";

interface ModalProps {
  children: React.ReactNode;
  onClose: () => void;
}

export default function Modal({ children, onClose }: ModalProps) {
  const modalRoot = document.getElementById("modal-root");
  if (!modalRoot) return null;

  return ReactDOM.createPortal(
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex justify-center items-center z-50">
      
      <div className="bg-white/20 backdrop-blur-xl shadow-2xl rounded-2xl p-8 border border-white/30 min-h-[220px] pt-[75px] relative w-md">
        {children}

        <button
          onClick={onClose}
          className="absolute top-2 right-2 text-white bg-red-600 px-2 py-1 rounded hover:bg-red-700"
        >
          Закрити
        </button>
      </div>

    </div>,
    modalRoot
  );
}
