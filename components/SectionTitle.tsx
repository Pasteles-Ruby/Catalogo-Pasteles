
import React from 'react';

interface SectionTitleProps {
  children: React.ReactNode;
}

const SectionTitle: React.FC<SectionTitleProps> = ({ children }) => {
  return (
    <h2 className="text-3xl font-bold text-center text-gray-800 sm:text-4xl">
      {children}
    </h2>
  );
};

export default SectionTitle;
