import "./about.css";
import Aimg from "../../assets/Aimages/Container(1).png";
import pro1A from "../../assets/Aimages/John Smith.png";
import pro2A from "../../assets/Aimages/Sarah Johnson(1).png";
import pro3A from "../../assets/Aimages/Michael Chen.png";

const aboutus = () => {
  return (
    <div className="Acontainer">
      <section className="Ahome">
        <h1>our story</h1>
        <p>
          From humble beginning to global logistics leaders we've been
          revolutioning the <br />
          shipping industry since 2004
        </p>
      </section>
      <section className="ourA">
        <div className="ourA1">
          <div className="Atext1">
            <h2>our journey</h2>
            <p>
              Founded in 2004 ,Global Track began with a simple mission: to make
              shippinf and tracking accessible to everyone.What started as a
              small tracking service has grown into a comprehensive logistics
              platform serving customer worldwide
            </p>
            <div className="Atexts2">
              <div className="abox">
                <div className="Bi2">
                  <i class="bi bi-globe"></i>
                </div>
                <div className="atxts">
                  <h3>global expansion</h3>
                  <p>
                    From our first servicein New York.We've expanded to serve
                    over 150 countries with local expertise and global
                    standards.
                  </p>
                </div>
              </div>
              <div className="abox">
                <div className="Bi2">
                  <i class="bi bi-graph-up-arrow"></i>
                </div>
                <div className="atxts">
                  <h3>innovation</h3>
                  <p>
                    We've continously invested in technology to rpovide
                    real-time tracking and seamlesss shipping experience.
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="ASimg">
            <img src={Aimg} alt="" />
          </div>
        </div>
      </section>
      <div className="Achoose">
        <h1>Our values</h1>
        <p>The principle that guides everything that we do.</p>
        <div className="tboxs">
          <div className="abox1">
            <i class="bi bi-shield-shaded"></i>
            <h5>reliabilty</h5>
            <p>
              We've committted to delivering on our ptomises with consistent,
              dependable services.
            </p>
          </div>
          <div className="abox1">
            <i class="bi bi-hand-thumbs-up-fill"></i>
            <h5>trust</h5>
            <p>
              Building lasting relationships through transparency and honest
              communication
            </p>
          </div>
          <div className="abox1">
            <i class="bi bi-headset"></i>
            <h5>customer focus</h5>
            <p>
              Your satisfaction is our priority with dedicated support and
              personalised solutions
            </p>
          </div>
        </div>
      </div>
      <div className="Achoose1">
        <h1>Our archievements</h1>
        <p>Recognisaton for our commitment to excellence</p>
        <section className="numb">
          <div className="num1">
            <h1>150+</h1>
            <p>countries served</p>
          </div>
          <div className="num1">
            <h1>50+</h1>
            <p>happy client</p>
          </div>
          <div className="num1">
            <h1>99.9%</h1>
            <p>on-time delivery</p>
          </div>
          <div className="num1">
            <h1>24/7</h1>
            <p>support available</p>
          </div>
        </section>
        <div className="tboxs">
          <div className="abox2">
            <div className="Bi2">
              {" "}
              <i class="bi bi-trophy-fill"></i>
            </div>
            <h5>best logistic provider 24/7</h5>
            <p>Awarded by Global Logistics Associations.</p>
          </div>
          <div className="abox2">
            <div className="Bi2">
              {" "}
              <i class="bi bi-snow2"></i>
            </div>
            <h5>innovation excellence</h5>
            <p>Recognised for technological advancement</p>
          </div>
          <div className="abox2">
            <div className="Bi2">
              <i class="bi bi-people-fill"></i>
            </div>
            <h5>customer satisfaction</h5>
            <p>Highest rated customer service</p>
          </div>
        </div>
      </div>
      <div className="cont5A">
        <h1>what our customers says</h1>
        <p>Real experience from our valued customer</p>
        <div className="boxs5A">
          <div className="box5 BA">
            <div className="profile">
              <img src={pro1A} alt="" />
              <div className="protext">
                <h2>john smith</h2>
                <p>E-commerce business owner</p>
              </div>
            </div>
            <p>
              "Global Track has transformed how we handle our international
              shipments. Their real-time tracking and excelent customer support
              have made our logistics operations much more efficient."
            </p>
            <div className="stars">
              <i class="bi bi-star-fill"></i>
              <i class="bi bi-star-fill"></i>
              <i class="bi bi-star-fill"></i>
              <i class="bi bi-star-fill"></i>
              <i class="bi bi-star-fill"></i>
            </div>
          </div>
          <div className="box5 BA">
            <div className="profile">
              <img src={pro2A} alt="" />
              <div className="protext">
                <h2>sarah johnson</h2>
                <p>online retailer</p>
              </div>
            </div>
            <p>
              "The level of services we recieve from Global Track is exceptional
              .Their tracking system is inituitive and their team is always with
              any question and concern"
            </p>
            <div className="stars">
              <i class="bi bi-star-fill"></i>
              <i class="bi bi-star-fill"></i>
              <i class="bi bi-star-fill"></i>
              <i class="bi bi-star-fill"></i>
              <i class="bi bi-star-half"></i>
            </div>
          </div>
          <div className="box5 BA">
            <div className="profile">
              <img src={pro3A} alt="" />
              <div className="protext">
                <h2>micheal chen</h2>
                <p>international shipper</p>
              </div>
            </div>
            <p>
              "As someone who ships internationally frequently,I appreciate
              Global Track's comprehensive coverage and reliable services. Their
              platform makes it easier to manage shipemets across different
              countries"
            </p>
            <div className="stars">
              <i class="bi bi-star-fill"></i>
              <i class="bi bi-star-fill"></i>
              <i class="bi bi-star-fill"></i>
              <i class="bi bi-star-fill"></i>
              <i class="bi bi-star-fill"></i>
            </div>
          </div>
        </div>
      </div>

      <div className="strategic Achoose">
        <h1>strategic partnerships</h1>
        <p>
          Building a global network of trusted partners to deliver excellence{" "}
        </p>
        <div className="strats1">
          <div className="statbox">
            <div className="statb1">
              <h2>Global  carrier Network</h2>
              <p>
                Our partnerships with major carriers like FedEx, UPS ,DHL and
                USPS enable us to provide comprehwnsive shipping solution
                worldwide .These strategic alliances ensure reliable delivery
                service and real-time tracking capabilities across the globe.
              </p>
            </div>
            <div className="statb">
              <div className="stab1">
                <div className="sb1">
                  <i class="bi bi-check-circle-fill"></i>
                  <p>FedEx</p>
                </div>
                <div className="sb1">
                  <i class="bi bi-check-circle-fill"></i>
                  <p>DHL</p>
                </div>
              </div>
              <div className="stab1">
                <div className="sb1">
                  <i class="bi bi-check-circle-fill"></i>
                  <p>UPS</p>
                </div>
                <div className="sb1">
                  <i class="bi bi-check-circle-fill"></i>
                  <p>USPS</p>
                </div>
              </div>
            </div>
          </div>
          <div className="statbox">
            <div className="statb1">
              <h2>tecnology integration</h2>
               <p>We've integrated with leading tracking technology providers like AfterShip,17TRACK and TrackingMore
                to offer advanced tracking features and analytics .This enables us to provide detailed shipment insights
                and enhanced customer experience  </p>
            </div>
            <div className="statb">
              <div className="stab1">
                <div className="sb1">
                  <i class="bi bi-check-circle-fill"></i>
                  <p>AfterShip</p>
                </div>
                <div className="sb1">
                  <i class="bi bi-check-circle-fill"></i>
                  <p>TrackingMore</p>
                </div>
              </div>
              <div className="stab1">
                <div className="sb1">
                  <i class="bi bi-check-circle-fill"></i>
                  <p>17TRACK</p>
                </div>
                <div className="sb1">
                  <i class="bi bi-check-circle-fill"></i>
                  <p>Parcel Panel</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="strats2">
          <div className="statbox">
            <div className="statb1">
              <h2>asian market coverage</h2>
              <p>Our partnerships with China Post, Beiijing Yanwen and 4PX  logitics provide 
                extensive coverage in the Asian market ,ensuring reliable shippping and tracking service 
                throughtou the region
              </p>
            </div>
            <div className="statb">
              <div className="stab1">
                <div className="sb1">
                  <i class="bi bi-check-circle-fill"></i>
                  <p>China Post </p>
                </div>
                <div className="sb1">
                  <i class="bi bi-check-circle-fill"></i>
                  <p>Beiijing Yanwen</p>
                </div>
              </div>
              <div className="stab1">
                <div className="sb1">
                  <i class="bi bi-check-circle-fill"></i>
                  <p>4PX</p>
                </div>
                <div className="sb1">
                  <i class="bi bi-check-circle-fill"></i>
                  <p>Chinal Postal Express</p>
                </div>
              </div>
            </div>
          </div>
          <div className="statbox">
            <div className="statb1">
              <h2>innovation Partners</h2>
              <p>Working with companies like Detrack System , SendCloud and FreightPOP 
                to bring cutting edges logistics solutions and automation to our customers.
              </p>
            </div>
            <div className="statb">
              <div className="stab1">
                <div className="sb1">
                  <i class="bi bi-check-circle-fill"></i>
                  <p>Detrack Systems</p>
                </div>
                <div className="sb1">
                  <i class="bi bi-check-circle-fill"></i>
                  <p>FreightOP</p>
                </div>
              </div>
              <div className="stab1">
                <div className="sb1">
                  <i class="bi bi-check-circle-fill"></i>
                  <p>SendCloud</p>
                </div>
                {/* <div className="sb1">
                  <i class="bi bi-check-circle-fill"></i>
                  <p>DHL</p>
                </div> */}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default aboutus;
