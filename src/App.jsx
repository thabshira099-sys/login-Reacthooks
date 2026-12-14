
import { useState,createContext,useContext } from 'react';
import {Routes, Route,useNavigate,useLocation,Navigate} from 'react-router-dom';
import './App.css';
export const UserContext = createContext();
function Login() {

  // const [username, setUsername] = useState('');
  const {username, setUsername} = useContext(UserContext);
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const navigate = useNavigate();


 function handleLogin(e) {
  e.preventDefault();

  setLoading(true);
  setMessage('');

  // try {
  //   const response = await fetch('http://localhost:3000/users');

  //   const users = await response.json();

  //   const loggedUser = users.find(
  //     (user) =>
  //       user.username === username &&
  //       user.password === password
  //   );

    // if (loggedUser) {
      navigate('/home', {
        state: {username:username}
      });
    // } else {
    //   setMessage('Invalid username or password');
    // }

//   } catch (error) {
//     setMessage('Something went wrong. Check JSON Server.');
//   } finally {
//     setLoading(false);
//   }
// }

}

  return (

    <div className="min-h-screen bg-gray-200 flex justify-center items-center flex-col">

      <h1 className="text-2xl font-bold mb-4">
        Login Page
      </h1>

      <form
        onSubmit={handleLogin}
        className="w-80 p-6 rounded-lg bg-white shadow-md"
      >

        <input
          type="text"
          className="w-full mb-3 p-2 border rounded"
          placeholder="Username"
          value={username}
          onChange={(e) => {setUsername(e.target.value);
          localStorage.setItem('username',e.target.value)
          }}
          
          required
        />

        <input
          type="password"
          className="w-full mb-3 p-2 border rounded"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
        >
          {loading ? 'Logging in...' : 'Login'}
        </button>

        {message && (
          <p className="text-red-500 mt-3 text-center">
            {message}
          </p>
        )}

      </form>

    </div>
  );
}

function Home() {

  const navigate = useNavigate();
  const { username, setUsername } = useContext(UserContext);
  // const location = useLocation();
  // const username = location.state?.username;

  // if (!username) {
  //   return <Navigate to="/" replace />;
  // }

function handleLogout() {
  setUsername('');
  localStorage.removeItem('username');
  navigate('/');
}

  return (

    <div className="min-h-screen bg-gray-200 flex justify-center items-center flex-col">
      <h1 className="text-2xl font-bold mb-4">
        Home Page
      </h1>

      <div className="bg-white p-8 rounded-lg shadow-md text-center">


        <p className="text-gray-600 mb-4">
          Hello {username} 
        </p>

        <button
          onClick={handleLogout}
          className="bg-red-500 text-white px-6 py-2 rounded hover:bg-red-600"
        >
          Logout
        </button>

      </div>

    </div>
  );
}

function App() {
   const [username, setUsername] = useState(
    localStorage.getItem('username')||''
   );  

  return (
          <UserContext.Provider value={{ username, setUsername }}>

    <Routes>

      <Route path="/" element={<Login />} />

      <Route path="/home" element={<Home />} />

    </Routes>
       </UserContext.Provider>

  );
}
export default App;

