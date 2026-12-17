import { useEffect } from 'react'
import { Navbar } from './components';
import { Home, About, Career, Project } from './pages';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css'

function ExternalRedirect({ to }: { to: string }) {
  useEffect(() => {
    window.location.replace(to);
  }, [to]);

  return <p>A redirecionar para os resumos leic...</p>;
}

function App() {
  return (
       <>
          <BrowserRouter basename={import.meta.env.BASE_URL}>
               <Navbar />
               <main className="page-container">
                    <Routes>
                         <Route path="/" element={<Home />} />
                         <Route path="/about" element={<About />} />
                         <Route path="/career" element={<Career />} />
                         <Route path="/projects" element={<Project />} />
                         <Route
                              path="/games"
                              element={
                                   <ExternalRedirect to="https://exemplo.com/jogos" />
                              }
                         />
                    </Routes>
               </main>
          </BrowserRouter>
     </>
  );
}

export default App
