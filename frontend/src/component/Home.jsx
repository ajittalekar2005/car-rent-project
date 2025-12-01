import React from 'react';
import styles from '../css/home.module.css';
import carImage from "C:/Users/ajitt/Downloads/Mercedes-Benz Cabriolet on White Backdrop.png";
import { useGSAP } from '@gsap/react';
import imge from '../images/image1.png'
import gsap from "gsap";
import {FaFacebookF,FaTwitter, FaInstagram, FaLinkedinIn,FaCarSide ,FaTags,FaHeadset ,FaClipboardCheck } from "react-icons/fa";
import { useNavigate } from 'react-router-dom';


function Home() {
 
  const navigator = useNavigate()
   useGSAP(()=>{
       const t = gsap.timeline();
        t.from(".hero-title",{
           x:500,
           opacity:0,
           stagger:0.1,
           ease:"power3.out"
       })
       t.from(".hero-text",{
           x:-500,
           opacity:0,
           ease:"power3.out"
       })
     
       
       
   })




   let text1 = "Luxury Cars";
   let text2 = "Luxury Cars";
   let image = "🚗";
   let v = 1;

   let text5 = "Full Insurance";
   let text6 = "Comprehensive coverage for your peace of mind";
   let image3 = "🛡️";

   let text3 = "Flexible Payment";
   let text4 = "Multiple payment options available";
   let image2 = "💳";


   
  return (
    <div>
      <div className={`${styles.homeContainer} home-container`}>
        <div className={styles.left}>
          <div className={styles.rap}>
            <div className={styles.heroContent}>
              <h1 className='hero-title'>Experience Luxury on Wheels</h1>
              <p className='hero-text'>Rent the most exclusive luxury cars for your next journey</p>
            </div>
            <div className={styles.rap2}>
              <button onClick={()=>navigator("/car")}>explore</button>
            </div>
          </div>
        </div>
        <div className={styles.right}>
          <img src={carImage} alt="Luxury Car" className={styles.carImage} />
        </div>
      </div>
      <div className={`${styles.buttom} buttom`}>
          <div className={`${styles.one} one`}>
                <h1> Why Choose Us</h1>
          </div>
          <div className={`${styles.two} two`}>
              <Card image={image} text1={text1}  text2={text2} v={v++}/>
              <Card image={image2} text1={text3}  text2={text4} v={v++}/>
              <Card image={image3} text1={text5}  text2={text6} v={v}/>
          </div>
          
      </div>
      <AboutFooter/>
    </div>
  )
}

export default Home;


export function Card({image,text1,text2,v}) {
  return(
    <div className={`${styles.card} ${"card"+v}`}>
        <div className={`${styles.image} image`}>{image}</div>
        <h1>{text1}</h1>
        <p>{text2}</p>
    </div>
  )
}


export function AboutFooter() {
      const navagoter = useNavigate();

  return (
    <div className={styles.aboutFooter}>
      {/* About Section */}
      <section id="about" className={styles.aboutSection}>
        <div className={styles.container}>
          <div className={styles.aboutContent}>
            <div className={styles.aboutText}>
              <h2>About CarRent</h2>
              <p className={styles.lead}>Your trusted partner for car rentals.</p>
              <p>We provide high-quality vehicles at competitive prices with excellent customer service. Whether you need a car for business or pleasure, we have the perfect vehicle for you.</p>
              <ul className={styles.featuresList}>
                <li><FaCarSide className={styles.feature_icon} />  Wide selection of vehicles</li>
                <li> <FaTags className={styles.feature_icon} /> Competitive pricing</li>
                <li> <FaHeadset className={styles.feature_icon} /> 24/7 customer support</li>
                <li><FaClipboardCheck className={styles.feature_icon} /> Easy online booking</li>
              </ul>
            </div>
            <div className={styles.aboutImage}>
              <img 
                src={imge} 
                alt="Luxury car rental" 
                className={styles.featureImage}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <div className={styles.container}>
          <div className={styles.footerContent}>
            <div className={styles.footerSection}>
              <h3>CarRent</h3>
              <p>Your perfect ride awaits. Book now and experience the best car rental service in town.</p>
            </div>
            
            <div className={styles.footerSection}>
              <h4>Quick Links</h4>
              <ul>
                <li  onClick={()=>navagoter("/")}>home</li>
                <li onClick={()=>navagoter("/car")}>Cars</li>
                <li onClick={()=>navagoter("/mybooking")}>My Booking </li>
                <li onClick={()=>navagoter("/dashboard")}>Dashbord</li>
              </ul>
            </div>
            
            <div className={styles.footerSection}>
              <h4>Contact Us</h4>
              <p><i className="fas fa-phone"></i> +1 234 567 890</p>
              <p><i className="fas fa-envelope"></i> info@carrent.com</p>
              <div className={styles.socialIcons}>
                <a href="#" aria-label="Facebook">  <FaFacebookF /></a>
                <a href="#" aria-label="Twitter"><FaTwitter /></a>
                <a href="#" aria-label="Instagram"><FaInstagram /></a>
                <a href="#" aria-label="LinkedIn"><FaLinkedinIn /></a>
              </div>
            </div>
          </div>
          
          <div className={styles.footerBottom}>
            <p>&copy; {new Date().getFullYear()} CarRent. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}