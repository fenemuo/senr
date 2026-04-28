'use client';

//create a navbar of home, about, list
//list should be when a student is added to a list it should be a number 
import Link from 'next/link';
import { useStudents } from '../contexts/StudentsContext';

const Navbar: React.FC = () => {
    const { count } = useStudents();

    return (
        <nav className="bg-gray-800 p-4">
            <ul className="flex space-x-4">
                <li>
                    <Link href="/" className="text-white hover:text-gray-300">
                        Home
                    </Link> 
                </li>
                <li>
                    <Link href="/about" className="text-white hover:text-gray-300"> 
                        About
                    </Link>
                </li>
                <li>
                    <Link href="/students" className="text-white hover:text-gray-300">
                        Students
                    </Link>
                </li>
                <li className="text-white">
                    count: {count}
                </li>
            </ul>
        </nav>
    );
}

export default Navbar;