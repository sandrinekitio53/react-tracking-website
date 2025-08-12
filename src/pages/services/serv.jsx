import './serv.css'
import Simg from '../../assets/Simages/SC1.png'
import c4 from '../../assets/Simages/SC1.png'
import c1 from '../../assets/Simages/C1.png'
import c2 from '../../assets/Simages/c2.png'
import c3 from '../../assets/Simages/c3.png'
import p1 from '../../assets/Simages/p1.png';
import p2 from '../../assets/Simages/p2.png';
import p3 from '../../assets/Simages/p3.png';
import p4 from '../../assets/Simages/p4.png';
import p5 from '../../assets/Simages/p5.png';
import p6 from '../../assets/Simages/p6.png';
import p7 from '../../assets/Simages/p7.png';
import p9 from '../../assets/Simages/p9.png';
import p10 from '../../assets/Simages/p10.png';
import p11 from '../../assets/Simages/p11.png';
import p from '../../assets/Simages/p.png';

const services = () =>{
    return(
      <div className="Scontainer">
        <section className="Shome">
            <h1>our services</h1>
            <p>Comprehensive logistic solutions tailored to meet your
                global shipping needs with<br/> precision and realiability.
            </p>
        </section>
        <section className="numb">
            <div className="num1">
                <h1>24/7</h1>
                <p>support available</p>
            </div>
            <div className="num1">
                <h1>150+</h1>
                <p>countries served</p>
            </div>
            <div className="num1">
                <h1>99.9%</h1>
                <p>on-time delivery</p>
            </div>
            <div className="num1">
                <h1>50+</h1>
                <p>happy client</p>
            </div>
        </section>
        <section className="ourS">
            <div className="ourS1">
                <div className="Stext1">
                  <h2>our services</h2>
                  <p>We offer Comprehensive logistic solutions tailored to meet your global shipping needs
                    .Our services are designed to provide realibility,efficiency and peace of mind.
                  </p>
                  <div className="Stexts2">
                    <div className="sbox">
                        <div className="Bi2"><i class="bi bi-globe"></i></div>
                        <div className="stxts">
                            <h3>global network</h3>
                            <p>Extensive network covering over 150 countries with local expertise and global standards.</p>
                        </div>
                    </div>
                    <div className="sbox">
                        <div className="Bi2"><i class="bi bi-graph-up-arrow"></i></div>
                        <div className="stxts">
                            <h3>fast & reliable</h3>
                            <p>Advanced tracking system and efficient processes ensuring timely delivery.</p>
                        </div>
                    </div>
                 </div>
               </div>
                <div className="ourSimg">
                  <img src={Simg} alt="" />
                </div>
             </div>
          </section>
        <section className="OSS">
            <h1>our service offering</h1>
            <p>Choose from our Comprehensive range of shipping solutions</p>
            <div className="OSS1">
                <div className="ossbox">
                  <div className="ossb">
                    <i class="bi bi-airplane-fill"></i>
                    <h3>air frieght</h3>
                    <p>Fast and realiable air freight services for time-sensitive shippement and international delivery.</p>
                    <img src={c1} alt="" />
                  </div>
                  <div className="blog">
                    <div className="ossp">
                        <i class="bi bi-check-circle-fill"></i>
                        <p>Express delivery options</p>
                    </div>
                    <div className="ossp">
                        <i class="bi bi-check-circle-fill"></i>
                        <p>Express delivery options</p>
                    </div>
                    <div className="ossp">
                        <i class="bi bi-check-circle-fill"></i>
                        <p>Express delivery options</p>
                    </div>
                  </div>
                </div>
                <div className="ossbox">
                  <div className="ossb">
                    <i class="bi bi-house-lock-fill"></i>
                    <h3>sea frieght</h3>
                    <p>Cost-effective ocean shipping solutions for large shippements with full container and consoliadted options</p>
                    <img src={c2} alt="" />
                  </div>
                  <div className="blog">
                    <div className="ossp">
                        <i class="bi bi-check-circle-fill"></i>
                        <p>FCL and LCI options</p>
                    </div>
                    <div className="ossp">
                        <i class="bi bi-check-circle-fill"></i>
                        <p>port-to-port service</p>
                    </div>
                    <div className="ossp">
                        <i class="bi bi-check-circle-fill"></i>
                        <p>Customs clearance</p>
                    </div>
                  </div>
                </div>
                <div className="ossbox">
                  <div className="ossb">
                   <i class="bi bi-truck"></i>
                    <h3>ground transport</h3>
                    <p>Effective ground shipping network with extensive coverage and reliable delivery time.</p>
                    <img src={c3} alt="" />
                  </div>
                  <div className="blog">
                    <div className="ossp">
                        <i class="bi bi-check-circle-fill"></i>
                        <p>Door-to-door delivery</p>
                    </div>
                    <div className="ossp">
                        <i class="bi bi-check-circle-fill"></i>
                        <p>Scheduled pickups</p>
                    </div>
                    <div className="ossp">
                        <i class="bi bi-check-circle-fill"></i>
                        <p>Route optimization</p>
                    </div>
                  </div>
                </div>
                <div className="ossbox">
                  <div className="ossb">
                   <i class="bi bi-house-lock-fill"></i>
                    <h3>warrehouse</h3>
                    <p>Secure storage solution with inventory management and distributives services.</p>
                    <img src={c4} alt="" />
                  </div>
                  <div className="blog">
                    <div className="ossp">
                        <i class="bi bi-check-circle-fill"></i>
                        <p>Inventory management</p>
                    </div>
                    <div className="ossp">
                        <i class="bi bi-check-circle-fill"></i>
                        <p>Distributive services</p>
                    </div>
                    <div className="ossp">
                        <i class="bi bi-check-circle-fill"></i>
                        <p>Secure storage</p>
                    </div>
                  </div>
                </div>
            </div>
        </section>

        <section className="partner">
          <div className="partn">
                        <h1>our global partner</h1>
            <p>We collaborate with the world's leading logictics and shipping company
                to provide comprehensive tracking solutions
            </p>
            <div className="part">
                <img src={p1} alt="" />
                <img src={p2} alt="" />
                <img src={p3} alt="" />
                <img src={p4} alt="" />
                <img src={p5} alt="" />
                <img src={p6} alt="" />
                <img src={p} alt="" />
                <img src={p7} alt="" />
                <img src={p9} alt="" />
                <img src={p10} alt="" />
                <img src={p11} alt="" />
            </div>
            <p>Our partnership enables us to provide real-time tracking and shipping across the globe</p>
          </div>
        </section>
        <section className="addservices">
            <h1>additional services</h1>
            <p>Comprehensive logistic to meet all your shipping needs.</p>
            <div className="AS">
              <div className="AS1">
                <i class="bi bi-house-lock-fill"></i>
                <h3>warehouse</h3>
                <p>Secure storage solutions with inventory management and order fullfilment.</p>
              </div>
              <div className="AS1">
                <i class="bi bi-truck"></i>
                <h3>express delivery</h3>
                <p>Fast and reliable express delivery service for time-sensitive shippements.</p>
              </div>
              <div className="AS1">
                <i class="bi bi-house-lock-fill"></i>
                <h3>international shipping</h3>
                <p>Global shiping solutions  with custom clearance and documentation.</p>
              </div>
            </div>
        </section>
        <section className="choose">
          <div className="schoose">
                       <h1>why choose us </h1>
           <p>Experience the difference with our comprehensive shipping solution</p>
           <div className="boxchoose">
              <div className="cho1">
                 <i class="bi bi-shield-shaded"></i>
                <h3>secure shipping</h3>
                <p>Your packages are handled with outmost care and security through out their journey.
                We use advacnced security mesures and insurance options to protect your valuable shipements.
                </p>
              </div>
              <div className="cho1">
                <i class="bi bi-clock-fill"></i>
                <h3>24/7 support</h3>
                <p>Your packages are handled with outmost care and security through out their journey.
                We use advacnced security mesures and insurance options to protect your valuable shipements.
                </p>
              </div>
              <div className="cho1">
               <i class="bi bi-geo-alt-fill"></i>
                <h3>global coverage</h3>
                <p>Your packages are handled with outmost care and security through out their journey.
                We use advacnced security mesures and insurance options to protect your valuable shipements.
                </p>
              </div>
           </div>
           <div className="blochoose1">
              <div className="cho1">
                <i class="bi bi-graph-up-arrow"></i>
                <h3>advacnced analytics</h3>
                <p>Your packages are handled with outmost care and security through out their journey.
                We use advacnced security mesures and insurance options to protect your valuable shipements.
                </p>
              </div>
              <div className="cho1">
                 <i class="bi bi-hand-thumbs-up-fill"></i>
                <h3>custom solution</h3>
                <p>Your packages are handled with outmost care and security through out their journey.
                We use advacnced security mesures and insurance options to protect your valuable shipements.
                </p>
              </div>
              <div className="cho1">
                <i class="bi bi-snow2"></i>
                <h3>industry expertise</h3>
                <p>Your packages are handled with outmost care and security through out their journey.
                We use advacnced security mesures and insurance options to protect your valuable shipements.
                </p>
              </div>
           </div>

          </div>
        </section>
        <section className="sfoot1">
          <div className="sfo">
            <h1>ready to ship?</h1>
            <p>Get started with our comprehensive shipping solutions today</p>
            <button className="track">get started</button>
          </div>
        </section>
      </div>
    );
};

export default services