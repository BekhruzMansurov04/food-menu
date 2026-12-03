import React from 'react';
import './AboutOurService.css';


function AboutOurService () {
  return (
    <> {/* <--- Fragment boshlanishi */}
      <div className="about-page">
        {/* About Us Hero */}
        <section className="about-hero">
          <h1>About Our Service</h1>
          <p>
            Professional digital menu service for restaurants. Manage your menu online and <br />
            share with customers.
          </p>
        </section>
        {/* Our Mission */}
        <div className='maptuun'>
        <section className="about-mission">
          <h2>Our Mission</h2><br />
          <p>We're on a mission to help restaurants in Uzbekistan modernize their menu presentation and reach <br /> more customers through beautiful, multilingual digital menus.
          </p>
        </section>

        <div className='about-mission-box' >

          <div className='mession-card'>
            <img src="https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcSC0Rpca7cjkmtT6tMfcOjSBaYS25UXbtPbn1_1QuK9J3erksyi" alt="" className='img'/><br /><br />
            <h3>Simple & Powerful</h3>
            <p>Easy-to-use platform that doesn't <br /> compromise on features. Create <br /> professional menus in minutes.</p>
          </div>

          <div className='mession-card'>
            <img src="https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcS22ggrKuuhdaKw6myfTTtoFGKnW4xHk3T0Kbwo9dS_lkZG94XG" alt="" className='img1'/><br /><br />
            <h3>Multilingual First</h3>
            <p>Built from the ground up to <br /> support Uzbek, Russian, and <br /> English, serving diverse <br /> customers.</p>
          </div>

          <div className='mession-card'>
            <img src="data:image/jpeg;base64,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" alt="" className='img1'/><br /><br />
            <h3>Premium Quality</h3>
            <p>Beautiful designs that make your <br /> restaurant look professional and <br /> attract more customers.</p>    
          </div>
          </div>
          </div>

            <div className='by-the-numbers-box'>
            <h2>By the Numbers</h2>
            <section className="by-the-numbers">
            <div className='by-the-numbers-card'><h1>3</h1><p>Languages Suppurted</p></div>
            <div className='by-the-numbers-card'><h1>100%</h1><p>Mobile Responsive</p></div>
            <div className='by-the-numbers-card'><h1>∞</h1><p>Menu Items</p></div>
            <div className='by-the-numbers-card'><h1>24/7</h1><p>Always Available</p></div>
            </section>
            </div>


        {/* Our Values */}
        <div className='Our-Values'>
          <h1 className='our-values-title'>Our Values</h1>
          <section className='our-values-box'>
            <div className='our-values-card'>
              <img className='img' src="https://play-lh.googleusercontent.com/B30kEdUsweb-v116ya49IwFzdL3FIFRa8Ke8dHip_ehZNcMjmjq_O6NOmZPKqAIItbbbLmdcvbekb8Wr1dKxYJY=w600-h300-pc0xffffff-pd" alt="" className='rasm3'/>
              <h2>Speed</h2>
              <p>Fast loading times <br /> and quick setup. <br /> Your menu should <br /> be as fast as your <br /> service.</p>
            </div>

            <div className='our-values-card1'>
              <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJpLOEraFhkAabNMCna_oddGWpmETM4AdzZ79uUHWZkWaOAEvy" alt="" className='rasm1' />
              <h2>Security</h2>
              <p>Your data is <br /> protected with <br /> industry-standard <br /> security measures <br /> and encryption.</p>
            </div>

            <div className='our-values-card2'>
              <img src="https://bmxhqaipfmsatmwlaltu.supabase.co/storage/v1/object/public/site-assets/teams/Opals.png" alt="" className='rasm' />
              <h2>Design</h2>
              <p>Beautiful, modern <br /> designs that make <br /> your food look as <br /> good as it tastes.</p>
            </div>
            <div className='our-values-card3'>
              <img src="https://play-lh.googleusercontent.com/vgtTmYEdbXEfk92wYoS_wJ8_lZwTyGmZLlE8oA9R1N0wtj9JRFIMFgYGmm0hdX85eGfenCmV44KStPiB8iNS4A=w600-h300-pc0xffffff-pd" alt="" className='rasm2' /><br /><br /><br />
              <h2>Realibility</h2>
              <p>99.9% uptime <br /> guarantee. Your <br /> menu is always <br /> available when <br /> customers need it.</p>
            </div>
          </section>
        </div>
        {/* Ready to get started */}
        <section className="ready-to-get-started">
          <h2>Ready to Get Started?</h2>
          <p>Join restaurants across Uzbekistan using our platform</p><br />
          <button>  Get started →</button>
        </section>
      </div>

      
    </> 
  );
};

export default AboutOurService;
