import AxiosExample from './components/AxiosExample';
import AxiosPost from './components/AxiosPost';
import './App.css';
import AxiosCrud from './components/AxiosCrud';
import ToDoLocalStorage from './components/ToDoLocalStorage';
import SessionDemo from './components/SessionDemo';
import SessionLoginLogout from './components/SessionLoginLogout';
import CookieDemo from './components/CookieDemo';
import 'bootstrap/dist/css/bootstrap.min.css';
import { UserContext } from './context/UserContext';
import Dashboard from './components/Dashboard';
import DashboardProps from './components/DashboardProps';
import CartProvider from './context/CartContext';
import ProductList from './components/ProductList';
import Cart from './components/Cart';
import UseMemoExample from './components/UseMemoExample';
import LikeButton from './components/LikeButton';


function App() {
const username="sonal";


  return (
    <>
      {/* <h1>Welcome to JS</h1> */}

      {/* <AxiosExample />
      <AxiosPost/> */}
      {/* <AxiosCrud/> */}
      {/* <ToDoLocalStorage/> */}
      {/* <SessionDemo/> */}
      {/* <SessionLoginLogout/> */}
      {/* <CookieDemo/> */}

      {/* <UserContext.Provider value={username}>
        <div>
          <h1>React useContext Example</h1>
        </div>
      </UserContext.Provider> */}

      {/* <DashboardProps username="Sonal"/> */}
      
      {/* <CartProvider>
            <div>
                <h1>Shopping Cart Application</h1>

                <ProductList />

                <Cart />
            </div>
        </CartProvider> */}

        {/* <UseMemoExample/> */}
        
        <LikeButton/>

    </>
  );
}

export default App;