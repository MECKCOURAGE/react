import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import './index.css';
import App from './App';
import configureProductsStore from '../hooks-store/product-store';
// import  ProductsContext  from '../context/product-context';

// const store = configureStore({
//   reducer: {
//     shop: productReducer,
//   },
// });

configureProductsStore();
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  // <ProductsContext>
      <BrowserRouter>
        <App />
      </BrowserRouter>
  // </ProductsContext>
);
