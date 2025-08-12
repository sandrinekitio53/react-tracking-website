import './foot.css'
import l1 from '../../assets/images/UPS Logo.png'
import l2 from '../../assets/images/Background.png'

const footer = () => {
    return(
      <div className="cont7">
        <div className="cons">
            <div className="f1">
               <div className="log">
                <img src={l2}alt="" />
                <div className="txf">
                    <h5>Powered by</h5>
                    <p><img src={l1} alt="" /> & Global Partner</p>
                </div>
              </div>
              <p>Your trusted partner in global logistic and transportation services.
                Delivering excellence in shipping solutions since 2020. </p>
                <div className="ficons">
                    <i class="bi bi-facebook"></i>
                    <i class="bi bi-twitter"></i>
                    <i class="bi bi-instagram"></i>
                    <i class="bi bi-linkedin"></i>
                </div>
             </div>
             <div className="f2">
                <h2>quick link</h2>
                <div className="links">
                    <p>home</p>
                    <p>about us </p>
                    <p>services</p>
                    <p> track package</p>
                    <p>contact</p>
                </div>
             </div>
             <div className="f3">
                <h2>our  services</h2>
                <div className="os">
                    <i class="bi bi-airplane-fill"></i>
                    <p>air frieght</p>
                </div>
                <div className="os">
                    <i class="bi bi-droplet-fill"></i>
                    <p>sea frieght</p>
                </div>
                <div className="os">
                   <i class="bi bi-truck"></i>
                    <p>ground transport</p>
                </div>
                <div className="os">
                    <i class="bi bi-house-lock-fill"></i>
                    <p>warehousing</p>
                </div>
             </div>
             <div className="f4">
                <h2>contact us</h2>
                <div className="os">
                    <i class="bi bi-envelope-fill"></i>
                    <p>globaltrack@gmail.com</p>
                </div>
                <p></p>
                <p></p>
                <p></p>
             </div>
        </div>
        <div className="lis"></div>
        <div className="copy">
            <div className="p7">
                <p>@Globag Track.All rights reserved.</p>
            </div>
            <div className="terms">
                <p>privacy</p>
                <p>terms</p>
                <p>FAQS</p>
            </div>
        </div>
        <div className="s">
            <div className="setting">
            <i class="bi bi-gear-fill"></i>
        </div>
        </div>
      </div>
    );
};

export default footer