import { Link, NavLink, useNavigate } from 'react-router-dom';

function Navbar({ user, onLogout }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    navigate('/login');
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark">
      <div className="container-fluid">
        <Link className="navbar-brand" to="/">MusicStream</Link>
        <div className="collapse navbar-collapse show" id="navbarNav">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item"><NavLink className="nav-link px-3" to="/albums">Albums</NavLink></li>
            <li className="nav-item"><NavLink className="nav-link px-3" to="/playlist">Playlist</NavLink></li>
            <li className="nav-item"><NavLink className="nav-link px-3" to="/player">Player</NavLink></li>
            <li className="nav-item"><NavLink className="nav-link px-3" to="/subscription">Subscription</NavLink></li>
          </ul>
          <div className="d-flex">
            {user ? (
              <>
                <span className="navbar-text me-3">Hi, {user.username}</span>
                <button className="btn btn-outline-light btn-sm" onClick={handleLogout}>Logout</button>
              </>
            ) : (
              <>
                <Link className="btn btn-outline-light btn-sm me-2" to="/login">Login</Link>
                <Link className="btn btn-light btn-sm" to="/register">Register</Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
