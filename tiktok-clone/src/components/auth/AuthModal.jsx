'use client';
import { useState } from 'react';
import Modal from '../ui/Modal';
import { LoginForm, SignupForm } from './AuthForms';

export default function AuthModal({ isOpen, onClose }) {
  const [view, setView] = useState('login');

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      {view === 'login' ? (
        <LoginForm onSuccess={onClose} onSwitchToSignup={() => setView('signup')} />
      ) : (
        <SignupForm onSuccess={onClose} onSwitchToLogin={() => setView('login')} />
      )}
    </Modal>
  );
}