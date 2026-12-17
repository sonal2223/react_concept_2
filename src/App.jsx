import AxiosExample from './components/AxiosExample';
import AxiosPost from './components/AxiosPost';
import './App.css';
import AxiosCrud from './components/AxiosCrud';
import ToDoLocalStorage from './components/ToDoLocalStorage';
import SessionDemo from './components/SessionDemo';
import SessionLoginLogout from './components/SessionLoginLogout';

function App() {

  return (
    <>
      <h1>Welcome to JS</h1>

      {/* <AxiosExample />
      <AxiosPost/> */}
      {/* <AxiosCrud/> */}
      {/* <ToDoLocalStorage/> */}
      {/* <SessionDemo/> */}
      <SessionLoginLogout/>
    </>
  );
}

export default App;