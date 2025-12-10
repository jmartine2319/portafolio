
import { Link, Outlet } from 'react-router-dom';
import './App.css'
import Encabezado from './components/encabezado/Encabezado';

function App() {
  //const [count, setCount] = useState(0)

  return (
    <div>
      <Encabezado />
      <Outlet />
    </div>
  )
}

export default App
