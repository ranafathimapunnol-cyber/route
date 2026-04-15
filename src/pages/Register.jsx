import { useNavigate } from 'react-router-dom';

export default function Register() {
    const navigate = useNavigate();

    const handleRegister = () => {
        // fake register
        localStorage.setItem('user', 'registered');
        navigate('/login');
    };

    return (
        <div>
            <h2>Register Page</h2>
            <button onClick={handleRegister}>Register</button>
        </div>
    );
}
