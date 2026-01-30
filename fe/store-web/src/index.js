import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import{
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom"
import Home from './Components/Home';
import Blog from './Blog/Blog';
// import Blogdetail from './componentRLW/Blogdetail';
import Blogdetail from './Blog/Blogdetail';
// import Login from './member/Login';
// import Register from './member/Register';
import Index from './member/Index';
import UserUpdate from './Account/UserUpdate';
import Addproduct from './Account/Addproduct';
import Myproduct from './Account/Myproduct';
import Edit from './Account/Edit';
import ProductDetail from './Account/ProductDetail';
import CartProduct from './Cart/CartProduct';
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  // <Provider store={store}>
  <React.StrictMode>
    <BrowserRouter>
      <App>  
        <Routes>
          <Route index path='/' element={<Home />} />
          {/* <Route path='/login' element={<Login />} />
          <Route path='/register' element={<Register />} /> */}
          <Route path="/login" element={<Index />} />  
          <Route path='/blog/list' element={<Blog />} />
          <Route path='/blog/detail/:id' element={<Blogdetail />} />
          <Route path='/account/update' element={<UserUpdate />} />
          <Route path='/account/addproduct' element={<Addproduct />} />
          <Route path='/account/my-product' element={<Myproduct />} />
          <Route path='/account/edit' element={<Edit />} />
          <Route path='/product/detail/:id' element={<ProductDetail />} />
          <Route path='/cart' element={<CartProduct/>} />
        </Routes>
      </App>
    </BrowserRouter>
  </React.StrictMode>
  // </Provider>
);
reportWebVitals();
