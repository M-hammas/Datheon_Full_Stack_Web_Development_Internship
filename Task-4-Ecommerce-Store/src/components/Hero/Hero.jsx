import "./Hero.css";
import { motion } from "framer-motion";
import { FaArrowRight, FaBolt, FaShieldAlt, FaTruck } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function Hero() {
  const navigate = useNavigate();
  return (
    <>
      <section className="hero-section">
        <div className="hero-content">
          <motion.div className="hero-tag" initial={{opacity:0,y:-10}} animate={{opacity:1,y:0}}>NEW SEASON • 2026</motion.div>
          <motion.h1 initial={{opacity:0,y:18}} animate={{opacity:1,y:0}} transition={{duration:.5}}>
            Everything you want.<br /><em>Delivered better.</em>
          </motion.h1>
          <motion.p className="hero-description" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.15}}>
            Curated electronics, fashion, watches and everyday essentials — selected for quality and ready to ship.
          </motion.p>
          <div className="hero-buttons">
            <button className="shop-btn" onClick={() => navigate("/shop")}>Shop collection <FaArrowRight /></button>
            <button className="explore-btn" onClick={() => document.getElementById("products")?.scrollIntoView({behavior:"smooth"})}>View best sellers</button>
          </div>
          <div className="hero-trust">
            <span><FaTruck /> Fast delivery</span>
            <span><FaShieldAlt /> Secure checkout</span>
            <span><FaBolt /> Easy returns</span>
          </div>
        </div>
        <motion.div className="hero-visual" initial={{opacity:0,x:40}} animate={{opacity:1,x:0}} transition={{duration:.7}}>
          <div className="hero-glow" />
          <div className="hero-product-card">
            <div className="hero-product-top"><span>BEST SELLER</span><b>4.9 ★</b></div>
            <img src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900" alt="Featured sneaker" />
            <div className="hero-product-info"><div><small>Featured today</small><strong>Street Runner</strong></div><span>$79</span></div>
          </div>
          <div className="hero-float-card"><strong>2,000+</strong><span>products ready to explore</span></div>
        </motion.div>
      </section>
      <div className="hero-divider">
        <span>Trusted shopping experience</span><span>•</span><span>Fresh arrivals every week</span><span>•</span><span>Worldwide-ready storefront</span>
      </div>
    </>
  );
}
export default Hero;
