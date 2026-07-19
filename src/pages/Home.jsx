import Header from '../Header.jsx';
import About from '../About.jsx';
import Skill from '../Skill.jsx';

const Home = () => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100%' }}>
      <Header />
      <About />
      <Skill />
    </div>
  );
};

export default Home;
