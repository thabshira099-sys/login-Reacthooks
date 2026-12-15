import { useState,useContext } from 'react';
import {useNavigate} from 'react-router-dom';
import { UserContext } from '../provider/provider';

function Login() {


  const {username, setUsername} = useContext(UserContext);
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const navigate = useNavigate();


 function handleLogin(e) {
  e.preventDefault();

  setLoading(true);
  setMessage('');

 
      navigate('/home', {
        state: {username:username}
      });
   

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
export default Login;
