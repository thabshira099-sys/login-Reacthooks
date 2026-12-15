import {Routes,Route} from 'react-router-dom';
import Login from '../pages/login';
import Home from '../pages/home';
import './App.css';
function App() {

  return (

    

      <Routes>

        <Route path="/" element={<Login />} />

        <Route path="/home" element={<Home />} />

        
        <Route path="/header" element={<Header/>}/>
        

      </Routes>



  );
}

export default App;


