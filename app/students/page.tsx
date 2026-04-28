"use client"
//the students page should show a list of students and a button to add a new student
// create an object list for students lists to be displayed on the students page
// use the Card component created in the previous step to display the students list

import Card from '../components/Card';
import Button from '../components/Button';
import ErrorBoundary from '../components/error';
import { useStudents } from '../contexts/StudentsContext';

export default function Students() {
    const { students, addStudent, incrementCount } = useStudents();

    const handleAddStudent = () => {
        const newStudent = {
            name: 'New Student',
            studentId: Math.random().toString(36).substr(2, 9),
            className: 'New Class',
            imageUrl: 'https://robohash.org/new',
            variant: 'primary' as const
        };
        addStudent(newStudent);
    };

    const handleIncrementCount = () => {
        incrementCount();
    };

    return (
        <ErrorBoundary>
            <div className="container mx-auto px-4 py-8">
                <h1 className="text-3xl font-bold mb-4">Students</h1>
                <Button variant="primary" isLoading={false} onClick={handleAddStudent}>
                    Add Student
                </Button>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
                    {students.map((student) => (
                        <Card
                            key={student.studentId}
                            name={student.name}
                            studentId={student.studentId}
                            className={student.className}
                            imageUrl={student.imageUrl}
                            onAddClick={handleIncrementCount}
                        />
                    ))}
                </div>
            </div>
        </ErrorBoundary>
    )
}