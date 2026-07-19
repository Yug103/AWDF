import { useState } from 'react';

const Contact = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [showTips, setShowTips] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you, ${name}! Your message has been sent successfully.`);
    // Reset form fields
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <div style={{ padding: '60px 20px', textAlign: 'left', maxWidth: '500px', margin: '0 auto' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '24px' }}>Contact Me</h2>
      
      <div style={{ marginBottom: '24px', textAlign: 'center' }}>
        <button 
          type="button"
          onClick={() => setShowTips(!showTips)}
          style={{ 
            padding: '8px 16px', 
            background: 'var(--accent-bg)', 
            color: 'var(--accent)', 
            border: '1px solid var(--accent-border)', 
            borderRadius: '4px', 
            cursor: 'pointer',
            fontWeight: '600',
            transition: 'all 0.2s'
          }}
        >
          {showTips ? 'Hide Tips' : 'Show Tips'}
        </button>
        {showTips && (
          <div style={{ marginTop: '12px', padding: '16px', background: 'var(--social-bg)', border: '1px solid var(--border)', borderRadius: '6px' }}>
            <p>💡 Tip: For faster responses, please include specific details about your query or project.</p>
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <div>
          <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-h)', fontWeight: '500' }}>Name</label>
          <input 
            type="text" 
            value={name} 
            onChange={(e) => setName(e.target.value)} 
            style={{ width: '100%', padding: '12px', boxSizing: 'border-box', border: '1px solid var(--border)', background: 'var(--code-bg)', color: 'var(--text-h)', borderRadius: '6px', fontSize: '16px' }}
            placeholder="Your Name"
            required 
          />
        </div>
        <div>
          <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-h)', fontWeight: '500' }}>Email</label>
          <input 
            type="email" 
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
            style={{ width: '100%', padding: '12px', boxSizing: 'border-box', border: '1px solid var(--border)', background: 'var(--code-bg)', color: 'var(--text-h)', borderRadius: '6px', fontSize: '16px' }}
            placeholder="you@example.com"
            required 
          />
        </div>
        <div>
          <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-h)', fontWeight: '500' }}>Message</label>
          <textarea 
            value={message} 
            onChange={(e) => setMessage(e.target.value)} 
            style={{ width: '100%', padding: '12px', boxSizing: 'border-box', height: '120px', border: '1px solid var(--border)', background: 'var(--code-bg)', color: 'var(--text-h)', borderRadius: '6px', fontSize: '16px', resize: 'vertical' }}
            placeholder="How can I help you?"
            required 
          ></textarea>
          <div style={{ marginTop: '8px', fontSize: '14px', color: 'var(--text)', textAlign: 'right' }}>
            Characters: <span style={{ fontWeight: '500', color: 'var(--text-h)' }}>{message.length}</span>
          </div>
        </div>
        
        <button type="submit" style={{ padding: '14px', background: 'var(--accent)', color: '#fff', border: 'none', borderRadius: '6px', fontSize: '16px', fontWeight: 'bold', cursor: 'pointer', marginTop: '8px' }}>
          Send Message
        </button>

        <div style={{ marginTop: '32px', padding: '24px', border: '1px dashed var(--border)', borderRadius: '8px', background: 'var(--social-bg)' }}>
          <h4 style={{ margin: '0 0 16px 0', color: 'var(--text-h)' }}>Live Preview:</h4>
          <p style={{ marginBottom: '8px' }}><strong>Name:</strong> {name}</p>
          <p style={{ marginBottom: '8px' }}><strong>Email:</strong> {email}</p>
          <p style={{ margin: '0' }}><strong>Message:</strong> {message}</p>
        </div>
      </form>
    </div>
  );
};

export default Contact;
