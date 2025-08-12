
import './hs.css';
// import global_bg from '../../assets/images/Global.png';


const herosection = () => {
    return(
        <div className="container">
            <div className="head">
               {/* <img src={global_bg} alt="" /> */}
                <div className="text1">
                    <h1>global shipping & <span>logistic solutions</span></h1>
                   <br />
                   <p>Comprehensive shipping and logistic services.We handle everything from small 
                    packages to large frieth, ensuring delivery world-wide.
                    </p>
                </div>
                <div className="btns">
                   <button className="track"> track packages</button>
                   <button className="get"> get a quote</button>
                </div>
            </div>
            <div className="text2">
                <p><span>⭐</span> Special Offer:20% off on international shipping! | Fast & Reliable WorldWide Delivery |
                    Track your packages in real-time | 24/7 Customer Support</p>
            </div>
            <div className="trackdetails">
                <div className="box">
                    <h3>150+</h3>
                    <p>countries served</p>
                </div>
                <div className="box">
                    <h3>19+</h3>
                    <p>years experienced</p>
                </div>
                <div className="box">
                    <h3>1M+</h3>
                    <p> packages delivered</p>
                </div>
                <div className="box">
                    <h3>98%</h3>
                    <p>customer satisfaction</p>
                </div>
            </div>
        </div>
        
    );
}

export default herosection