import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div style={{ padding: '120px 20px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', flexGrow: 1 }}>
      <h1 style={{ fontSize: '96px', margin: '0 0 10px 0', color: 'var(--text-h)', lineHeight: '1' }}>404</h1>
      <h2 style={{ fontSize: '32px', margin: '0 0 32px 0', color: 'var(--text)' }}>Page Not Found</h2>
      <Link 
        to="/" 
        style={{ 
          padding: '12px 24px', 
          background: 'var(--accent)', 
          color: '#fff', 
          textDecoration: 'none', 
          borderRadius: '6px', 
          fontWeight: 'bold',
          transition: 'opacity 0.2s'
        }}
      >
        Back to Home
      </Link>
    </div>
  );
};

export default NotFound;
