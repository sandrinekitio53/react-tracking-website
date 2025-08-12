import './tc.css'
import card1 from '../../assets/images/card1.jpg'
import card2 from '../../assets/images/Quality service.png'
import card3 from '../../assets/images/Full service support.png'
import card4 from '../../assets/images/Expert team.jpg'

const trackingcard = () => {
    return(
      <div className="container">
            <div className="cont">
                <div className="boxs">
                  <img src={card1} alt="" /><br/>
                  <i class="bi bi-globe2"></i>
                  <div className="txt">
                       <h3>global network</h3>
                        <p>With over 19years of experience , we connect businesses and individuals
                           across 150+ countries with realiable shipping solutions
                        </p>
                  </div>
                </div>
               <div className="boxs">
                   <img src={card2} alt="" /> <br/>
                   <i class="bi bi-check-circle-fill"></i>
                    <div className="txt">
                       <h4>quality assurance</h4>
                        <p>We prioritize the safe and timely delivery of every shippment ,maintaining the highest standard of service quality.
                        </p>
                    </div>
                </div>
               <div className="boxs">
                   <img src={card3} alt="" /> <br/>
                   <i class="bi bi-box2-fill"></i>
                    <div className="txt">
                       <h4>full service support</h4>
                        <p>With over 19years of experience , we connect businesses and individuals
                           across 150+ countries with realiable shipping solutions
                        </p>
                    </div>
                </div>
               <div className="boxs">
                    <img src={card4} alt="" /> <br/>
                     <i class="bi bi-microsoft-teams"></i>
                    <div className="txt">
                       <h3>expert team</h3>
                        <p>With over 19years of experience , we connect businesses and individuals
                           across 150+ countries with realiable shipping solutions
                        </p>
                    </div>
                </div>
          </div>
          {/*  cont1        */}
          <div className="cont1">
            <h1>our services</h1>
            <p className='p1'>Comprehensive logistic solution for all your shipping needs</p>
            <div className="boxs1">
              <div className="box1">
                <p className="gap"></p>
                <div className="B3">
                  <div className="Bi"><i class="bi bi-airplane-fill"></i></div>
                  <h5>air frieght</h5>
                  <p>Fast and realiable air freight services for time-sensitive shippement and international delivery.</p>
                  <div className="more"><p>learn more</p> <i class="bi bi-arrow-right"></i></div>
                </div>
              </div>
              <div className="box1">
                <p className="gap"></p>
                <div className="B3">
                  <div className="Bi"><i class="bi bi-droplet-fill"></i></div>
                  <h5>sea frieght</h5>
                  <p>Cost-effective ocean shipping solutions for large shippements with full container and consoliadted options</p>
                  <div className="more"><p>learn more</p> <i class="bi bi-arrow-right"></i></div>
                </div>
              </div>
              <div className="box1">
                <p className="gap"></p>
                <div className="B3">
                  <div className="Bi"><i class="bi bi-truck"></i></div>
                  <h5>ground transport</h5>
                  <p>Effective ground shipping network with extensive coverage and reliable delivery time.</p>
                  <div className="more"><p>learn more</p> <i class="bi bi-arrow-right"></i></div>
                </div>
              </div>
              <div className="box1">
                <p className="gap"></p>
                <div className="B3">
                  <div className="Bi"><i class="bi bi-house-lock-fill"></i></div>
                  <h5>air frieght</h5>
                  <p>Secure storage solution with inventory management and distributives services.</p>
                  <div className="more"><p>learn more</p> <i class="bi bi-arrow-right"></i></div>
                </div>
              </div>
            </div>
          </div>
          {/* cont2      */}
          <div className="cont2">
            <h1>why choose us</h1>
            <p className="p1">We provide execptional logistic services with  a focus on qaulity and realibility</p>
            <div className="boxs2">
                <div className="box2">
                  <div className="Bi"><i class="bi bi-globe"></i></div>
                  <h2>global network</h2>
                  <p>Extensive coverage across 150+ countries WorldWide</p>
                </div>
                <div className="box2">
                  <div className="Bi"><i class="bi bi-shield-shaded"></i></div>
                  <h2>secure shipping</h2>
                  <p>Advanced security mesures to protect your shippment </p>
                </div>
                <div className="box2">
                  <div className="Bi"><i class="bi bi-headset"></i></div>
                  <h2>24/7 support</h2>
                  <p>Round-the-clock customer service for your customer</p>
                </div>    
                <div className="box2">
                  <div className="Bi"><i class="bi bi-graph-up-arrow"></i></div>
                  <h3>real-time tracking</h3>
                  <p>Advanced tracking systems to monitor your shippment. </p>
                </div>
            </div>
          </div>
            {/* cont3   */}
          <div className="cont3">
              <h1>how it works</h1>
              <p>Simple steps to ship your packages WorldWide</p>
              <div className="boxs3">
                <div className="box3">
                  <div className="Bi2"><i class="bi bi-person-fill"></i></div>
                  <h3>request quote</h3>
                  <p>Fill out our simple form</p>
                </div>
                <div className="line"></div>
                <div className="box3">
                  <div className="Bi2"><i class="bi bi-journal-bookmark-fill"></i></div>
                  <h3>book shippment </h3>
                  <p>Secure your slot</p>
                </div>
                <div className="line"></div>
                <div className="box3">
                  <div className="Bi2"><i class="bi bi-box2-fill"></i></div>
                  <h3>package pickup</h3>
                  <p>We collect from you</p>
                </div>
                <div className="line"></div>
                <div className="box3">
                  <div className="Bi2"><i class="bi bi-ev-front-fill"></i></div>
                  <h3>Fast delivery</h3>
                  <p>Track to destination</p>
                </div>
              </div>
          </div>
          {/* cont4 */}
          <div className="cont4">
            <h1>our certification & archievements</h1>
            <p>Recognised for excellence in global logistics and shipping</p>
            <div className="boxs4">
              <div className="box4">
                <div className="Bi3"><i class="bi bi-yelp"></i></div>
                <h2>iso 9001:2015</h2>
                <p>quality management system</p>
              </div>
              <div className="box4">
                <div className="Bi3"><i class="bi bi-snow2"></i></div>
                <h2>iata <span id="b4">member</span></h2>
                <p>international air transport association</p>
              </div>
              <div className="box4">
                <div className="Bi3"><i class="bi bi-patch-check-fill"></i></div>
                <h2>c-tpat<span id="b4">certified</span></h2>
                <p>cutom-trained partnership againt terroism</p>
              </div>
              <div className="box4">
                <div className="Bi3"><i class="bi bi-hand-thumbs-up-fill"></i></div>
                <h2>aeo<span id="b4">certified</span></h2>
                <p>authorized economic operator</p>
              </div>
            </div> 
           </div>
      </div>
    );
}

export default trackingcard