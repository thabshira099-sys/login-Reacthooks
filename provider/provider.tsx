
import { createContext, useState,type ReactNode } from 'react';
interface userContextType{
  username:string;
  setUsername:(username:string)=>void;
}

const UserContext = createContext<userContextType | null>(null);
interface userProviderProps{
  children:ReactNode;

}

function UserProvider({ children }:userProviderProps) {

  const [username, setUsername] = useState<string>(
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
