import './App.css';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import Layout from "./Components/Shared/Layout"
import Register from './Components/Connection/Register';
import Login from './Components/Connection/Login';
import HomePage from './Components/Home/HomePage';
import AllProducts from './Components/Products/AllProducts'
import SingleBlog from './Components/Products/SingleProd';
import Crud from './Components/Crud/Crud';




function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path='/register' element={<Register />} />
          <Route path='/login' element={<Login />} />
          <Route path='/allproducts' element={<AllProducts url="all.jpg" text="כל המוצרים" />} />
          <Route path='/Men' element={<AllProducts category="Men" url="gever.webp" text="מתנה לגבר" />} />
          <Route path='/Women' element={<AllProducts category="Women" url="isha2.webp" text="מתנה לאישה" />} />
          <Route path='/Babies' element={<AllProducts category="Babies" url="tinok.webp" text="תינוקות" />} />
          <Route path='/Home' element={<AllProducts category="Home" url="labait2.webp" text="מתנות לבית" />} />
          <Route path='/products/:id' element={<SingleBlog />} />
          <Route path='/crud' element={<Crud />} />
        </Route>
      </Routes>
    </Router>
  );
}
export default App;