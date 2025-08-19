import React from "react";
import Logo from "./assets/logo.png";
import SearchIcon from "./assets/search.png";
import WishlistIcon from "./assets/wishlist.png";
import CartIcon from "./assets/cart.png";
import LoginIcon from "./assets/login.png";
import HeroImage from "./assets/hero.png";
import FemaleImage from "./assets/female.png";
import ChefImg from "./assets/chef.png";
import ItemImg from "./assets/item.png";
import CraftImg from "./assets/craft.jpg";


const HomePage = () => {
  return (
    <div className="container">

      {/* NAVBAR */}
      <header className="navbar">
        <img src={Logo} alt="Logo" className="logo" />

<div className="search-wrapper">
    <input type="text" placeholder="Search..." className="search-input" />
        <img src={SearchIcon}  className="search-icon" alt="Search" />
  </div>
 
        <nav className="menu">
          <a href="#">About</a>
          <a href="#">Services</a>
          <a href="#">Features</a>
          <a href="#">FAQ</a>
        </nav>

        <div className="icons">
<img src={LoginIcon} alt="Login" />
          <img src={WishlistIcon} alt="Wishlist" />
          <img src={CartIcon} alt="Cart" />
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-text">
          <h1>
            Your <span className="highlight">Career</span> Adventure<br/>
            Begins Here
          </h1>
          <p>Transform Your Career! Engaging Job Portal for Every Talent</p>
          <button>Join now</button>
        </div>

        <div className="hero-image">
           <img src={HeroImage} alt="Hero" />
            <img src={FemaleImage} alt="Hero2" className="hero-image second" />
        </div>
      </section>

      {/* BORN WITH THE FIRE SECTION */}
      <section className="fire-section">
        <h2>Born with the Fire</h2>
        <p className="fire-desc">
          This is your area. The evolution of skill that lives in everything in the community.
          We bring more creativity with the opportunity.
        </p>

        <div className="fire-images">
          <img src={CraftImg} alt="Craft" />
          <img src={ChefImg} alt="Chef" />
          <img src={ItemImg} alt="Item" />
        </div>
      </section>
      
    </div>
  );
};

export default HomePage;