
import './navbar.css';
import logo from '../assets/images/Background.png';
import logo1 from '../assets/images/UPS Logo.png';
import { Link } from 'react-router-dom';

const navbar = () => {
    return(
       <div className="header">
          <div className="logo">
             <img src={logo} />
             <div className="text">
                 <p>Powered by</p>
                    <div className="p">
                     <img src={logo1}  />
                     <p>& Global partner</p>
                    </div>
              </div>
          </div>
          <nav className="navbar">
            <ul>
                <li><Link to= "/">home</Link></li>
                <li><Link to = "/aboutus">about</Link></li>
                <li><Link to = "/services">our services</Link></li>
                <li><Link to = "/track">track package</Link></li>
                <li><Link to = "/contact">contact</Link></li>
            </ul>
          </nav>
       </div>
    );
}

export default navbar