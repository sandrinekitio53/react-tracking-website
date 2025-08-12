
import { Container } from "react-bootstrap";
import { BrowserRouter as Router , Route , Routes } from "react-router-dom";
import Navbar from "./components/navbar";
import  Home1 from "./components/herosection/hs";
import Tackingcard from "./components/trackingcard/tc";
import Features from "./components/features/fs";
import Lay from "./components/layout/lay";
import Footer from './components/footer/foot';
import Us from "./pages/about/aboutus";
import Track from './pages/track/track';
import Services from './pages/services/serv';
import Contact from './pages/contact/cont';


function App() {
  return (
    <Container fluid className="appcontainer">
      <Router>
        <Navbar/>
       <Routes>
          <Route path="/" element={
            <>
            <Home1/>  
             <Tackingcard/> 
             <Features/>
             <Lay/>
            </>
          }/>        
          
          <Route path="/aboutus" element={<Us/>}/>
          <Route path="/services" element = {<Services/>}/>
          <Route path="/track" element={<Track/>}/>
          <Route path="/contact" element={<Contact/>}/>
       </Routes>
        <Footer/>
      </Router>
    </Container>
  );
}

export default App
