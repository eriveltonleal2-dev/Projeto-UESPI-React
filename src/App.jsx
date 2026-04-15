import { SobreMim } from './components/SobreMim';
import { Projetos } from './components/Projetos';
import { Contato } from './components/Contato';
import './App.css';

function App() {
  return (
    <div className="App">
      <header>
        <nav>
          <ul className="menu-flex">
            <li><a href="#sobre-mim">Sobre Mim</a></li>
            <li><a href="#meus-projetos">Projetos</a></li>
            <li><a href="#contato">Contato</a></li>
          </ul>
        </nav>
      </header>
      
      <main>
        <SobreMim />
        <Projetos />
        <Contato />
      </main>

      <footer style={{padding: '3rem', textAlign: 'center', color: '#64748b', fontSize: '0.8rem'}}>
        &copy; 2026 Erivelton Casimiro Leal. Construído com React e Vite.
      </footer>
    </div>
  );
}

export default App;