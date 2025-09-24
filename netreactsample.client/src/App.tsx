import { Routes, Route } from 'react-router-dom';
import './App.css';
import TopBar from './layouts/TopBar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Blog from './pages/Blog';
import { AuthProvider } from "./context/AuthProvider";

function App() {
    return (
        <AuthProvider>
            <TopBar></TopBar>
            <main className="pt-20">
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/blog" element={<Blog />} />
                </Routes>
            </main>
        </AuthProvider>
    );     
}

export default App;
