import react from 'react';
import Login from './pages/Login';
import { BrowserRouter, Route, Routes } from 'react-router';
import ChatPage from './pages/ChatPage';
export default function App() {
    return (
        <BrowserRouter>
            <Routes >
                <Route path="/login" element={<Login />} />
                <Route path="/" element={<ChatPage />} />
                <Route path="/chat/:id?" element={<ChatPage />} />


                <Route path="*" element={<h1>page not found</h1>} />
                {/* <Login /> */}
            </Routes>

        </BrowserRouter>
    );
}