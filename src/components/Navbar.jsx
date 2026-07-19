import { Link } from 'react-router-dom';

const Navbar = ({ darkMode, setDarkMode }) => {
  return (
    <nav style={{ 
      padding: '20px', 
      borderBottom: '1px solid var(--border)', 
      display: 'flex', 
      gap: '20px', 
      justifyContent: 'center', 
      alignItems: 'center',
      background: 'var(--bg)',
      transition: 'background 0.3s'
    }}>
      <Link to="/" style={{ color: 'var(--text-h)', textDecoration: 'none', fontWeight: 'bold' }}>Home</Link>
      <Link to="/projects" style={{ color: 'var(--text-h)', textDecoration: 'none', fontWeight: 'bold' }}>Projects</Link>
      <Link to="/contact" style={{ color: 'var(--text-h)', textDecoration: 'none', fontWeight: 'bold' }}>Contact</Link>
      
      <button 
        onClick={() => setDarkMode(!darkMode)}
        style={{ 
          marginLeft: 'auto', 
          padding: '8px 16px', 
          background: 'var(--social-bg)', 
          color: 'var(--text-h)', 
          border: '1px solid var(--border)', 
          borderRadius: '4px', 
          cursor: 'pointer',
          fontWeight: 'bold',
          transition: 'all 0.3s'
        }}
        aria-label="Toggle Dark Mode"
      >
        {darkMode ? '☀️ Light' : '🌙 Dark'} Mode
      </button>
    </nav>
  );
};

export default Navbar;
