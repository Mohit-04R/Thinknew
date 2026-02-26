import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import { BrowserRouter } from "react-router-dom";
import Css from './assets/css/mobile.css';
import './assets/css/aboutstyle.css';
import './assets/css/contactstyle.css';
import './assets/css/blogstyle.css';
import './assets/css/servicestyle.css';


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <BrowserRouter>
    <App />
   </BrowserRouter>
);

