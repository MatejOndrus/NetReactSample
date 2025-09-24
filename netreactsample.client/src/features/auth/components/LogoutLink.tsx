import { useAuthContext } from "../../../context/AuthContext.tsx"

function LogoutLink() {
    const authContext = useAuthContext();

    const buttonClasses = (
        "shadow-2xs inline-flex items-center rounded-lg border border-gray-200 bg-white px-2.5 py-[7px] text-sm font-medium text-gray-800"
        + "hover: bg - gray - 50 disabled: pointer - events - none disabled: opacity - 50 dark: border - neutral - 700 dark: bg - neutral - 800"
        + "dark: text - neutral - 300 dark: hover: bg - neutral - 700"
    );

    const handleSubmit = async (e: React.FormEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        await fetch("/api/user/logout", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: ""

        })
            .then(async (data) => {
                if (data.ok) {
                    await authContext.refresh();
                }
            })
            .catch((error) => {
                console.error(error);
            })

    };

    return (
        <a href="#" onClick={handleSubmit} className={buttonClasses}>Logout</a>
    );
}

export default LogoutLink;
