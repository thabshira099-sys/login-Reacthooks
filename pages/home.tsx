import { useContext } from 'react';
import {useNavigate} from 'react-router-dom';
import { UserContext } from '../provider/provider';
function Home() {

  const navigate = useNavigate();
  const context = useContext(UserContext);
  if(!context){
    throw new Error("Home must be used inside useprovider")
  }
 const {username,setUsername}=context;

function handleLogout():void {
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
export default Home;
