import './App.css';
import Navbar from './navbar.jsx';
import Menucard from './menuCard.jsx';
import Rating from './rating.jsx';


import salmonImg from './assets/salmon.jpeg';
import steakImg from './assets/steak.jpeg';
import dessertImg from './assets/dessert.jpeg';

function App (){
  return(
    <div>

      <Navbar/>

            <section className="hero">
        <p className="hero-eyebrow">Fine Dining Experience</p>
        <h2>A Taste of<br />Excellence</h2>
        <p className="hero-sub">Crafted with passion. Served with elegance.</p>
      </section>

      <section id="about" className="about-section">
        <h2 className="section-title">About Us</h2>
        <p className="about-text">
          La Belle Table was born from a love of fine cuisine and warm hospitality.
          Every dish is crafted with the freshest ingredients, prepared by our
          award-winning chefs to give you an unforgettable experience.
        </p>
      </section>
<section id= 'menu' className='menu-section'>
  <h2 className='section-title'>Our Menu</h2>
  <div className='menu-grid'>
      <Menucard 
      image= {salmonImg}
      name= 'Grilled Salmon'
      description='Fresh Atlantic salmon with lemon butter and herbs'
      price ='2400 DZD'
      />

       <Menucard 
      image= {steakImg}
      name='Prime Beef Steak'
      description='Tender prime cut, served with roasted vegetables'
      price ='3200 DZD'
      />
        <Menucard 
      image={dessertImg}
      name= 'Chocolate Fondant'
      description='Warm dark chocolate cake with vanilla ice cream'
      price ='1200 DZD'
      />
</div>

</section>

<Rating/>

<footer className='footer'>
  <p>copy&; 2026 La Belle Table - All rights Reserved</p>

</footer>

    </div>
  )
}

export default App;