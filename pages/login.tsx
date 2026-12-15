import { useState,useContext } from 'react';
import type {  SyntheticEvent } from 'react';
import {useNavigate} from 'react-router-dom';
import { UserContext } from '../provider/provider';

function Login() {


  const context = useContext(UserContext);
  if(!context){
    throw new Error("login is must provide inside the useProvider ");
  }
  const {username,setUsername}=context;
  const [password, setPassword] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [message, setMessage] = useState<string>('');
  const navigate = useNavigate();


 function handleLogin(e: SyntheticEvent<HTMLFormElement>):void {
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
