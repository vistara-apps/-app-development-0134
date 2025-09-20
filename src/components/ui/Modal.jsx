import React from 'react';
import { X } from 'lucide-react';
import Button from './Button';

const Modal = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex items-center justify-center min-h-screen px-lg py-lg">
        <div className="fixed inset-0 bg-black bg-opacity-50" onClick={onClose}></div>
        
        <div className="relative bg-surface rounded-xl shadow-modal max-w-lg w-full mx-auto p-xl animate-slide-up">
          <div className="flex items-center justify-between mb-lg">
            <h2 className="text-xl font-semibold text-text-primary">{title}</h2>
            <Button
              variant="outline"
              size="sm"
              onClick={onClose}
              className="w-8 h-8 p-0 rounded-full"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
          
          {children}
        </div>
      </div>
    </div>
  );
};

export default Modal;