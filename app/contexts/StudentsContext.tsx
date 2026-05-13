'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';

interface Student {
  name: string;
  studentId: string;
  className: string;
  imageUrl: string;
  variant: 'primary' | 'secondary' | 'danger';
}

interface StudentsContextType {
  students: Student[];
  addStudent: (student: Student) => void;
  count: number;
  incrementCount: () => void;
}

const StudentsContext = createContext<StudentsContextType | undefined>(undefined);

export const useStudents = () => {
  const context = useContext(StudentsContext);
  if (!context) {
    throw new Error('useStudents must be used within a StudentsProvider');
  }
  return context;
};

interface StudentsProviderProps {
  children: ReactNode;
}

export const StudentsProvider: React.FC<StudentsProviderProps> = ({ children }) => {
  const [students, setStudents] = useState<Student[]>([
    {
      name: 'Chiamaka Edeh',
      studentId: '12345',
      className: 'Math 101',
      imageUrl: 'https://robohash.org/12345',
      variant: 'primary'
    },
    {
      name: 'Agba Joe',
      studentId: '67890',
      className: 'Science 101',
      imageUrl: 'https://robohash.org/67890',
      variant: 'secondary'
    },
    {
      name: 'James Enoh',
      studentId: '54321',
      className: 'History 101',
      imageUrl: 'https://robohash.org/54321',
      variant: 'danger'
    }
  ]);
  const [count, setCount] = useState<number>(0);

  const addStudent = (student: Student) => {
    setStudents(prev => [...prev, student]);
  };

  const incrementCount = () => {
    setCount(prev => prev + 1);
  };

  return (
    <StudentsContext.Provider value={{ students, addStudent, count, incrementCount }}>
      {children}
    </StudentsContext.Provider>
  );
};