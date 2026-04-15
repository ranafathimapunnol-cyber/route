import { useNavigate } from 'react-router-dom';

export default function Home() {
    const navigate = useNavigate();

    const user = localStorage.getItem('user') || 'User';

    const handleLogout = () => {
        localStorage.removeItem('isAuth');
        localStorage.removeItem('user');
        navigate('/login');
    };

    return (
        <div className="home-container">
            <h1>Welcome 👋</h1>
            <h2>{user}</h2>

            <p>You are successfully logged in 🚀</p>

            <button onClick={handleLogout}>Logout</button>
        </div>
    );
}
