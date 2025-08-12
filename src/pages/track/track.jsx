import './track.css'
import tcard from '../../assets/images/Full service support.png'

const track = () => {
    return(
       <div className="tconatiner">
            <div className="thead">
                <h1>track your shippment</h1>
                <p>Enter your number to get real-time updates</p>
                <div className="tbtns">
                    <div className="tbtn1">
                        <input type="text" placeholder='Enter tracking number' />
                        <i class="bi bi-search"></i>
                    </div>
                    <div className="tbtn2">
                        <button className="bi bi-search"> Track</button>
                    </div>
                </div>
            </div>
            <div className="tchoose">
                <h2>why choose our tracking service</h2>
                <p>Experience seamlesss shipment tracking with our state-of-the-system.</p>
                <div className="tboxs">
                    <div className="tbox">
                        <div className="Bi"><i class="bi bi-geo-alt-fill"></i></div>
                        <h5>real-time tracking</h5>
                        <p>Monitor your shippments in real-time with accurate location updates estimated deliver times.</p>
                    </div>
                    <div className="tbox">
                        <div className="Bi"><i class="bi bi-airplane-fill"></i></div>
                        <h5>global coverage</h5>
                        <p>Track shipment worldwide with extensive network of carriers and partners.</p>
                    </div>
                    <div className="tbox">
                        <div className="Bi"><i class="bi bi-box2-fill"></i></div>
                        <h5>detailed updates</h5>
                        <p>Get comprehensives shipment including status , location and delivery updates.</p>
                    </div>
                </div>
            </div>
            <div className="tchoose1">
                <h2>how it works?</h2>
                <p>Track your shippement in three simple steps</p>
                <div className="tboxs">
                    <div className="tbox1">
                        <div className="Bi2">1</div>
                        <h5>enter tracking number</h5>
                        <p>Input youe tracking number in the search box above</p>
                    </div>
                    <div className="tbox1">
                        <div className="Bi2">2</div>
                        <h5>get real-time updates</h5>
                        <p>View detailed shipment and updates</p>
                    </div>
                    <div className="tbox1">
                        <div className="Bi2">3</div>
                        <h5>track delivery progress</h5>
                        <p>Monitor your shipment journey until delivery</p>
                    </div>
                </div>
            </div>
            <div className="tchoose2">
                <div className="ttt">
                    <div className="ttext">
                     <h2>your  trust shipping partner</h2>
                     <p>We provide reliable and efficient shippingsolutions worldwide.Our advacnced tracking systems ensures you always know  where 
                        your shippements is and when it arrives. </p>
                     <div className="ttbox">
                          <div className="ptxt">
                            <i class="bi bi-check-circle-fill"></i> 
                            <p>24/7 shipment tracking </p>
                          </div>
                          <div className="ptxt">
                            <i class="bi bi-check-circle-fill"></i> 
                            <p>Global shipping network</p>
                          </div>
                          <div className="ptxt">
                            <i class="bi bi-check-circle-fill"></i> 
                            <p>Profesional support team </p>
                          </div>
                           <div className="ptxt">
                            <i class="bi bi-check-circle-fill"></i> 
                            <p>Secure and reliable service </p>
                        </div>
                     </div>
                    </div>
                 <img src={tcard} alt="" /> 
                </div>
            </div>
       </div>
    );
};

export default track