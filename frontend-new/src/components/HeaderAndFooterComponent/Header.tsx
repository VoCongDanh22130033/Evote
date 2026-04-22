import React from "react";
import { useNavigate } from "react-router-dom";
import "../../assets/css/header-footer.css";
const Header: React.FC = () => {
    const navigate = useNavigate();

    return (
        <nav className="navbar">
            <div className="nav-logo" onClick={() => navigate("/home")} style={{cursor: 'pointer'}}>
                🗳️ E-Voting
            </div>
            <ul className="nav-links">
                <li onClick={() => navigate("/home")}>Home</li>
                <li>Elections</li>
                <li>Results</li>
                <li>About</li>
            </ul>
            <div className="nav-auth">
                <button className="btn-login" onClick={() => navigate("/")}>Login</button>
                <button className="btn-register">Register</button>
            </div>
        </nav>
    );
};

export default Header;