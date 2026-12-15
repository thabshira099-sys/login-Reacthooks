
import { createContext, useState } from 'react';

const UserContext = createContext();

function UserProvider({ children }) {

  const [username, setUsername] = useState(
    localStorage.getItem('username') || ''
  );

  return (
    <UserContext.Provider value={{ username, setUsername }}>
      {children}
    </UserContext.Provider>
  );
}

export { UserContext };

export default UserProvider;
