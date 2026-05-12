import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.min.js';

import { BrowserRouter, Routes, Route } from "react-router-dom"
import Hero from './components/Hero';
import Signin from './components/Signin';
import Signup from './components/Signup';
import Addproducts from './components/Addproducts';
import Getproducts from './components/Getproducts';
import Mpesapament from './components/Mpesapament';
import Navbar from './components/Navbar';
import Chatbot from './components/Chatbot';
import Favorites from './components/Favorites';
import AdminDashboard from './components/AdminDashboard';



function App() {
  return (
    <BrowserRouter>

      <div className="App">
        {/* navbar goes here  */}
        <Navbar />
        <header className="App-header">
          <h1 className='text-warning'>Welcome to White Folks</h1>
        </header>
        {/* link are here  */}

        {/* nav route goes here  */}
        <nav>
          <Routes>
            <Route path="/" element={<Getproducts />} />
            <Route path="/hero" element={<Hero />} />
            <Route path="/signin" element={<Signin />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/addproducts" element={<Addproducts />} />
            <Route path="/makepayment" element={<Mpesapament />} />
            <Route path="/favorites" element={<Favorites />} />
            <Route path="/admin" element={<AdminDashboard />} />

          </Routes>

        </nav>

        <Chatbot />


      </div>
    </BrowserRouter>
  );
}

export default App;
