import type { FunctionComponent } from 'react';
import { Link } from 'react-router-dom';
import LogoutLink from "./LogoutLink";
import { useAuthContext } from "../../../context/AuthContext";

const AuthBar: FunctionComponent = () => {
    const authContext = useAuthContext();
    const groupClasses = "mt-2 flex flex-wrap items-center gap-x-1.5 md:ms-auto md:mt-0";
    const buttonClasses = (
        "shadow-2xs inline-flex items-center rounded-lg border border-gray-200 bg-white px-2.5 py-[7px] text-sm font-medium text-gray-800"
        + "hover: bg - gray - 50 disabled: pointer - events - none disabled: opacity - 50 dark: border - neutral - 700 dark: bg - neutral - 800"
        + "dark: text - neutral - 300 dark: hover: bg - neutral - 700"
    );

    if (authContext.loading) {
        return (
            <div className={groupClasses}>
                Loading user...
            </div>
        );
    }

    if ("" != authContext.email) {
        return (
            <div className={groupClasses}>
                <svg className="me-3 size-4 shrink-0 md:me-2" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
                    stroke="currentColor" strokeWidth="2" stroke-linecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" />
                </svg>
                {authContext.email}
                <LogoutLink></LogoutLink>
            </div>
        );
    }

    return (
        <div className={groupClasses}>
            <Link to="/login" className={buttonClasses}>
                Login
            </Link>
        </div>
    );
};

export default AuthBar;
