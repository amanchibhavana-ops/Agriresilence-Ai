import React from 'react';
import { useApp } from '../context/AppContext';
import { ExpertForm } from '../components/ExpertForm';

export const AskExpertPage: React.FC = () => {
  return (
    <div className="py-6 space-y-8">
      <ExpertForm />
    </div>
  );
};
