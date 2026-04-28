//create a component with typescript and tailwind css that is a card with a title, description, and an image. The card should have a shadow and rounded corners.
//there should be interface as the card will accept props of name, student id, class
//the card should have button to add student
import Image from 'next/image';
import Button from './Button';

interface CardProps { 
    key: string
    name: string
    studentId: string
    className: string
    imageUrl: string
    onAddClick?: () => void
}

const Card: React.FC<CardProps> = ({ name, studentId, className, imageUrl, onAddClick }) => {
  return (
    <div className="max-w-sm rounded overflow-hidden shadow-lg flex flex-col">
      <Image className="w-full" src={imageUrl} alt={name} width={100} height={100} />
      <div className="px-6 py-4 flex-1">
        <div className="font-bold text-xl mb-2">{name}</div>
        <p className="text-gray-700 text-base">
          Student ID: {studentId}
        </p>
        <p className="text-gray-700 text-base">
          Class: {className}
        </p>
      </div>
      <div className="px-6 pb-4">
        <Button variant="primary" isLoading={false} onClick={onAddClick}>
          Add Student
        </Button>
      </div>
    </div>
  );
};

export default Card;