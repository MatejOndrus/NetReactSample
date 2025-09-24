import { Link } from 'react-router-dom';
import LoginForm from '../features/auth/components/LoginForm';

const Login = () => {
    return (
        <div className="flex items-center justify-center py-24 sm:py-32 md:py-48">
            <div className="mx-auto w-full max-w-sm">
                <div className="shadow-2xs mt-7 rounded-xl border border-gray-200 bg-white dark:border-neutral-700 dark:bg-neutral-900">
                    <div className="p-4 sm:p-7">

                        <div className="text-center">
                            <h1 className="block text-2xl font-bold text-gray-800 dark:text-white">Login</h1>
                            <p className="mt-2 text-sm text-gray-600 dark:text-neutral-400">
                                Don't have an account yet? <Link to="/register" className="font-medium text-blue-600 decoration-2 hover:underline focus:outline-hidden focus:underline dark:text-blue-500">
                                    Register here
                                </Link>
                            </p>
                        </div>
                        <LoginForm></LoginForm>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
