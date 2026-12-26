import './Navbar.css';

function Navbar() {
    return (
        <nav >
            <div className="logo">
                afterroll.
            </div>

            <div className="nav-links">
                <a href="#about">About</a>
                <a href="#how-it-works">How it works</a>
                <a href="#booth">Start shooting ↗</a>
            </div>
        </nav>
    );
}
export default Navbar;