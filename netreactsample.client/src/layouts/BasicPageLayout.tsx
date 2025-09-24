import React from 'react';

const BasicPageLayout: React.FC<{ children: React.ReactNode; heading: string }> = ({ children, heading }) => {
    return (
        <div className="mx-auto max-w-4xl px-4">
            <h1 className="mb-4 text-3xl font-bold underline">{heading}</h1>
            {children}
        </div>
    );
}

export default BasicPageLayout;
