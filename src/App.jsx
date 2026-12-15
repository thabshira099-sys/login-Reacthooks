import {Routes,Route} from 'react-router-dom';
import Login from '../pages/login';
import Home from '../pages/home';
import Profile from '../pages/profile';
import Header from '../components/Header';
import './App.css';
function App() {

  return (

    

      <Routes>

        <Route path="/" element={<Login />} />

        <Route path="/home" element={<Home />} />

        <Route path="/profile" element={<Profile/>}/>
        <Route path="/header" element={<Header/>}/>
        

      </Routes>



  );
}

export default App;


