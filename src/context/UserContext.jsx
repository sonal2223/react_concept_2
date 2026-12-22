import { createContext } from "react";

//UseContext () hook in react is used to share data between multiple component without passing props manually at every level.
//createContext() - Creates a context object 
//Provider- makes data available to chiled componenet
//useContext()- Reads the shared data.


//Create Context- this context will store user related data
export const UserContext = createContext();
