import "./App.css";
import ContactDetails from "./Components/ContactDetails";
import { Footer } from "./Components/Footer";
import { Gallary } from "./Components/Gallary";
import { Header } from "./Components/Header";
import { Home } from "./Components/Home";
import { Registration } from "./Components/Registration";
import { Service } from "./Components/Service";
import {BrowserRouter,Router,Route,Routes} from "react-router-dom"


export default function App() {
  return (
    <>
      <Header />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/gallary" element={<Gallary/>}/>
          <Route path="/service" element={<Service/>}/>
          <Route path="/registration" element={<Registration/>}/>
          <Route path="/contactdetails" element={<ContactDetails/>}/>
        </Routes>
 
      </BrowserRouter>
        <br></br>
      <Footer/>


    </>
  );
}
