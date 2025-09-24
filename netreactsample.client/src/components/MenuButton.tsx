import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const MenuButton: React.FC<{ children: React.ReactNode; to: string }> = ({ children, to }) => {
    const location = useLocation();
    const isActive = location.pathname === to;

    const baseClasses = "p-2 flex items-center text-sm text-gray-800 hover:bg-gray-100 rounded-lg focus:outline-hidden focus:bg-gray-100 dark:text-neutral-200 dark:hover:bg-neutral-700 dark:focus:bg-neutral-700";
    const activeClasses = "bg-gray-100 dark:bg-neutral-700";
    const allClasses = isActive ? `${baseClasses} ${activeClasses}` : baseClasses;

    return (
        <Link to={to} className={allClasses} aria-current={isActive ? 'page' : undefined}> {children} </Link>
    );
};

export default MenuButton;
