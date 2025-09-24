import { useForm } from "react-hook-form";
import type { FunctionComponent } from 'react';
import { useNavigate } from "react-router-dom";
import { useAuthContext } from "../../../context/AuthContext.tsx"

const LoginForm: FunctionComponent = () => {
    const navigate = useNavigate();
    const { register, handleSubmit, formState: { errors } } = useForm();
    const authContext = useAuthContext();

    return (
        <div>
            <form onSubmit={handleSubmit(onSubmit)}>
                <div className="grid gap-y-4">
                    <div>
                        <label htmlFor="email" className="mb-2 block text-sm dark:text-white">E-mail: </label>
                        <div className="relative">
                            <input {...register("email")} className="block w-full rounded-lg border border-gray-200 px-4 py-2.5 focus:border-blue-500 focus:ring-blue-500
                                disabled:pointer-events-none disabled:opacity-50 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-400 dark:placeholder-neutral-500 sm:py-3 sm:text-sm
                                dark:focus:ring-neutral-600" required aria-describedby="email-error" />
                            <div className="pointer-events-none absolute inset-y-0 end-0 hidden pe-3">
                                <svg className="size-5 text-red-500" width="16" height="16" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true">
                                    <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zM8 4a.905.905 0 0 0-.9.995l.35 3.507a.552.552 0 0 0 1.1 0l.35-3.507A.905.905 0 0 0 8 4zm.002 6a1 1 0 1 0 0 2 1 1 0 0 0 0-2z" />
                                </svg>
                            </div>
                        </div>
                    </div>

                    <div>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <label htmlFor="password" className="mb-2 block text-sm dark:text-white">Password: </label>
                        </div>

                        <div className="relative">
                            <input {...register("password")} type="password" id="password" className="block w-full rounded-lg border border-gray-200 px-4 py-2.5 focus:border-blue-500 focus:ring-blue-500
                                disabled:pointer-events-none disabled:opacity-50 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-400 dark:placeholder-neutral-500 sm:py-3 sm:text-sm
                                dark:focus:ring-neutral-600" required aria-describedby="password-error"></input>
                            <div className="pointer-events-none absolute inset-y-0 end-0 hidden pe-3">
                                <svg className="size-5 text-red-500" width="16" height="16" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true">
                                    <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zM8 4a.905.905 0 0 0-.9.995l.35 3.507a.552.552 0 0 0 1.1 0l.35-3.507A.905.905 0 0 0 8 4zm.002 6a1 1 0 1 0 0 2 1 1 0 0 0 0-2z" />
                                </svg>
                            </div>
                        </div>
                    </div>
                    <button type="submit" className="inline-flex w-full items-center justify-center gap-x-2 rounded-lg border border-transparent bg-blue-600
                        px-4 py-3 text-sm font-medium text-white hover:bg-blue-700 focus:outline-hidden focus:bg-blue-700 disabled:pointer-events-none disabled:opacity-50"
                    >Log in</button>
                </div>
            </form>
        </div>
    );

    async function onSubmit(data) {
        const response = await fetch("api/auth/login?useCookies=true&useSessionCookies=true", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json",
            },
            body: JSON.stringify(data),
            credentials: "include",
        });

        if (response.ok) {
            await authContext.refresh();
            navigate("/");
        }
    }
};

export default LoginForm;
