import './index.css';
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import Cookie from 'js-cookie';

const Header = () => {

    const navigate = useNavigate();
    const onClickLogout = () => {
        Cookie.remove('myToken');
        navigate('/login');
    }
    return (
        <nav className="navbar navbar-expand-lg bg-body-tertiary">
            <div className="container-fluid d-flex justify-content-between align-items-center">
                {/* Left: Brand */}
                <Link className='navbar-brand' to="/">JobApp</Link>

                {/* Center: Links */}
                 <ul className="navbar-nav mx-auto flex-row">
                    <li className="nav-item px-2">
                        <Link className='nav-link' to="/">Home</Link>
                    </li>
                    <li className="nav-item px-2">
                        <Link className='nav-link' to="/jobs">Jobs</Link>
                    </li>
                </ul>

                {/* Right: Logout */}
                <div>
                    <button onClick={onClickLogout} className='btn btn-outline-secondary'>Logout</button>
                </div>
            </div>
        </nav>
    )
}

export default Header;