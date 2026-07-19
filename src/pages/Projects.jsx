const Projects = () => {
  return (
    <div style={{ padding: '60px 40px', maxWidth: '800px', margin: '0 auto', textAlign: 'left' }}>
      <h2>My Projects</h2>
      <p style={{ marginBottom: '32px' }}>Here are some of the projects I have worked on:</p>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        <div style={{ border: '1px solid var(--border)', padding: '24px', borderRadius: '8px', background: 'var(--bg)', boxShadow: 'var(--shadow)', transition: 'transform 0.2s' }}>
          <h3 style={{ color: 'var(--text-h)', margin: '0 0 12px 0' }}>Website Generator</h3>
          <p>A dynamic tool for generating customized websites quickly. It provides an intuitive interface for users to select components and build responsive layouts.</p>
        </div>
        
        <div style={{ border: '1px solid var(--border)', padding: '24px', borderRadius: '8px', background: 'var(--bg)', boxShadow: 'var(--shadow)', transition: 'transform 0.2s' }}>
          <h3 style={{ color: 'var(--text-h)', margin: '0 0 12px 0' }}>Village Bakery</h3>
          <p>A beautifully designed e-commerce platform for a local bakery, featuring product displays, an order system, and an inviting theme to showcase baked goods.</p>
        </div>
      </div>
    </div>
  );
};

export default Projects;
