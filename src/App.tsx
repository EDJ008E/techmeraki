import { BrowserRouter as Router } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Home } from './pages/Home';
import { Events } from './pages/Events';
import { Rules } from './pages/Rules';
import { Gallery } from './pages/Gallery';
import { Contact } from './pages/Contact';

function App() {
  return (
    <Router>
      <div className="min-h-screen">
        <Navbar />
        <div className="flex flex-col">
          <section id="home" className="min-h-screen">
            <Home />
          </section>
          <section id="events" className="min-h-screen">
            <Events />
          </section>
          <section id="rules" className="min-h-screen">
            <Rules />
          </section>
          <section id="gallery" className="min-h-screen">
            <Gallery />
          </section>
          <section id="contact" className="min-h-screen">
            <Contact />
          </section>
        </div>
      </div>
    </Router>
  );
}

export default App;