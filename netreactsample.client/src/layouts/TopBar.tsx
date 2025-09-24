import { useState } from 'react';
import { Link } from 'react-router-dom';
import MenuButton from '../components/MenuButton';
import AuthBar from '../features/auth/components/AuthBar';

const TopBar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const handleToggle = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    return (
        <header className="fixed top-0 z-50 flex w-full flex-wrap border-b border-gray-200 bg-white dark:border-neutral-700 dark:bg-neutral-800 md:flex-nowrap md:justify-start">
            <nav className="relative mx-auto w-full max-w-[70rem] px-4 py-2 sm:px-6 md:flex md:items-center md:justify-between md:gap-3 lg:px-8">
                <div className="flex items-center justify-between gap-x-1">
                    <Link to="/" className="flex-none text-xl font-semibold text-black focus:outline-hidden focus:opacity-80 dark:text-white" aria-label="Brand">H&V</Link>

                    {/* Collapse Button */}
                    <button type="button" className="hs-collapse-toggle relative flex size-9 items-center justify-center rounded-lg border
                        border-gray-200 text-sm font-medium text-gray-800 hover:bg-gray-100 focus:outline-hidden focus:bg-gray-100
                        disabled:pointer-events-none disabled:opacity-50 dark:border-neutral-700 dark:text-white md:hidden dark:hover:bg-neutral-700
                        dark:focus:bg-neutral-700"
                        id="hs-header-base-collapse"
                        onClick={handleToggle}
                        aria-expanded={isMenuOpen}
                        aria-controls="hs-header-base"
                        aria-label="Toggle navigation"
                        data-hs-collapse="#hs-header-base"
                    >
                        <svg className={`${isMenuOpen ? 'hidden' : 'block'} size-4`} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
                            stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" x2="21" y1="6" y2="6" /><line x1="3" x2="21" y1="12" y2="12" /><line x1="3" x2="21" y1="18" y2="18" />
                        </svg>
                        <svg className={`${isMenuOpen ? 'block' : 'hidden'} shrink-0 size-4`} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
                            fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18" /><path d="m6 6 12 12" />
                        </svg>
                        <span className="sr-only">Toggle navigation</span>
                    </button>
                    {/* End Collapse Button */}
                </div>

                {/* Collapse */}
                <div id="hs-header-base" className={`${isMenuOpen ? 'block' : 'hidden'} overflow-hidden transition-all duration-300 basis-full grow md:block`} aria-labelledby="hs-header-base-collapse" >
                    <div className="max-h-[75vh] overflow-hidden overflow-y-auto [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-track]:bg-gray-100
                        [&::-webkit-scrollbar-thumb]:bg-gray-300 dark:[&::-webkit-scrollbar-track]:bg-neutral-700 dark:[&::-webkit-scrollbar-thumb]:bg-neutral-500">
                        <div className="flex flex-col gap-0.5 py-2 md:flex-row md:items-center md:gap-1 md:py-0">
                            <div className="grow">
                                <div className="flex flex-col gap-0.5 md:flex-row md:items-center md:gap-1">
                                    <MenuButton to="/" >
                                        <svg className="me-3 block size-4 shrink-0 md:me-2 md:hidden" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
                                            fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" />
                                            <path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                                        </svg>
                                        Home
                                    </MenuButton>
                                    <MenuButton to="/blog" >
                                        <svg className="me-3 block size-4 shrink-0 md:me-2 md:hidden" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
                                            fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2" /><path d="M18 14h-8" /><path d="M15 18h-5" /><path d="M10 6h8v4h-8V6Z" />
                                        </svg>
                                        Blog
                                    </MenuButton>
                                </div>
                            </div>

                            <AuthBar></AuthBar>
                        </div>
                    </div>
                </div>
                {/* End Collapse */}
            </nav>
        </header>
    );
};

export default TopBar;
