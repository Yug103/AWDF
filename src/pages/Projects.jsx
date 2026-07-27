import React, { useState, useEffect } from 'react';
import Spinner from '../components/Spinner';
import ErrorMessage from '../components/ErrorMessage';
import RepoCard from '../components/RepoCard';

const username = "octocat"; // Variable setup for GitHub Username

const Projects = () => {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");

  const fetchRepos = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`https://api.github.com/users/${username}/repos`);
      if (!response.ok) {
        throw new Error(`API Error: ${response.status} ${response.statusText}`);
      }
      const data = await response.json();
      setRepos(data);
    } catch (err) {
      setError(err.message || "Failed to fetch repositories.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRepos();
  }, []);

  const filteredRepos = repos.filter(repo =>
    repo.name?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: '60px 40px', maxWidth: '800px', margin: '0 auto', textAlign: 'left' }}>
      <h2>My Projects</h2>
      <p style={{ marginBottom: '32px' }}>Here are some of my GitHub repositories:</p>
      
      {loading ? (
        <Spinner />
      ) : error ? (
        <ErrorMessage message={error} onRetry={fetchRepos} />
      ) : (
        <>
          <div style={{ marginBottom: '24px' }}>
            <input
              type="text"
              placeholder="Search repositories..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{
                width: '100%',
                padding: '12px 16px',
                borderRadius: '8px',
                border: '1px solid var(--border)',
                background: 'var(--code-bg)',
                color: 'var(--text-h)',
                fontSize: '16px',
                boxSizing: 'border-box',
                fontFamily: 'inherit',
                outline: 'none',
                transition: 'border-color 0.2s'
              }}
            />
          </div>
          
          {filteredRepos.length > 0 ? (
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', 
              gap: '24px' 
            }}>
              {filteredRepos.map(repo => (
                <RepoCard key={repo.id} repo={repo} />
              ))}
            </div>
          ) : (
            <div style={{
              textAlign: 'center',
              padding: '40px',
              border: '1px dashed var(--border)',
              borderRadius: '8px',
              background: 'var(--bg)'
            }}>
              <p style={{ margin: 0, color: 'var(--text-h)' }}>No repositories found.</p>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Projects;
