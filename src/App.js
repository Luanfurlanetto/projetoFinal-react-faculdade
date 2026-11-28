import { Route, Routes } from 'react-router-dom';
import { Home } from './pages/Home';
import { Login } from './pages/Login';
import { NotFound } from './pages/NotFound';
import { DetalhesVaga } from './pages/DetalhesVaga';
import PublicarVaga from "./pages/PublicarVaga"

function App() {
  return (
    <Routes>
       
      <Route path="/home" element={<Home/>}/>
      <Route path="/" element={<Login/>}/>
      <Route path="*" element={<NotFound/>}/>
      <Route path="/vaga/:id" element={<DetalhesVaga/>}/>
      <Route path="/publicar" element={<PublicarVaga/>}/>


    </Routes>
  );
}

export default App;
