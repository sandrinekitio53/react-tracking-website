import './fs.css'
import pro1 from '../../assets/images/Sarah johnson.png'
import pro2 from '../../assets/images/David Chen.png'
import pro3 from '../../assets/images/Emily Martinez.png'

const features = () => {
    return(
       <div className="cont5">
          <h1>what our client says</h1>
          <p>Don't take our words for it -hear from our satisfied customer</p>
          <div className="boxs5">
            <div className="box5">
                <div className="profile">
                    <img src={pro1} alt="" />
                    <div className="protext">
                        <h2>sarah johnson</h2>
                        <p>E-commerce business owner</p>
                    </div>
                </div>
                <div className="stars">
                    <i class="bi bi-star-fill"></i>
                    <i class="bi bi-star-fill"></i>
                    <i class="bi bi-star-fill"></i>
                    <i class="bi bi-star-fill"></i>
                    <i class="bi bi-star-fill"></i>
                    <p id="p5">5.0</p>
                </div>
                <p>"Their global shipping solutions have transformed my e-commerce business.The tracking system
                    is realiable and their customer service is exceptional.Highly recommended!"</p>
            </div>
            <div className="box5">
                <div className="profile">
                    <img src={pro2} alt="" />
                    <div className="protext">
                        <h2>sarah johnson</h2>
                        <p>import/export manager</p>
                    </div>
                </div>
                <div className="stars">
                    <i class="bi bi-star-fill"></i>
                    <i class="bi bi-star-fill"></i>
                    <i class="bi bi-star-fill"></i>
                    <i class="bi bi-star-fill"></i>
                   <i class="bi bi-star-half"></i>
                    <p id="p5">4.5</p>
                </div>
                <p>"We have been using their service sfor international shipping for over 3 years.
                    Their real-time tracking and efficientcustoms handling makes them stand out from competitors."</p>
            </div>
            <div className="box5">
                <div className="profile">
                    <img src={pro3} alt="" />
                    <div className="protext">
                        <h2>David chen</h2>
                        <p>retail owner</p>
                    </div>
                </div>
                <div className="stars">
                    <i class="bi bi-star-fill"></i>
                    <i class="bi bi-star-fill"></i>
                    <i class="bi bi-star-fill"></i>
                    <i class="bi bi-star-fill"></i>
                    <i class="bi bi-star-fill"></i>
                    <p id="p5">5.0</p>
                </div>
                <p>"Their warrehouse and distributives services have streamlined  our supply chain.Their 
                    team is professional, responsive and always extra mile. "</p>
            </div>
          </div>
          <div className="box6">
            <h2>overall customer rating</h2>
            <div className="stars">
                <i class="bi bi-star-fill"></i>
                <i class="bi bi-star-fill"></i>
                <i class="bi bi-star-fill"></i>
                <i class="bi bi-star-fill"></i>
                <i class="bi bi-star-half"></i>
                <p id="p5">4.8</p>
            </div>
            <p>Based on 1,482 Reviews</p>
          </div>
       </div>
    );
};

export default features