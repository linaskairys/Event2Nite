import Footer from './components/Footer';

function About() {
  return (
    <>
  

      <div className="abTitle">
        <h1 id ="WWA">Who We Are</h1>
      </div>

      <div className="abText">
          <p>Founded in 2025 by a small developer group in Ireland who shared a passion 
             for bringing communities closer together through live experiences. What started as a side 
             project quickly grew into a platform designed to make discovering events simple, modern, 
             and engaging.</p>
            <p>
              At Event2Nite, we believe that communities thrive when people come together to share experiences. 
              Our platform was created to make discovering local events simple, exciting, and accessible for everyone.
            </p>
            <p>
              Whether it’s a live concert, a cultural festival, or a neighborhood gathering, we connect you with 
              opportunities to explore, celebrate, and engage. We’re more than just an events listing business, we are a
              community designed to help you find your next unforgettable night out.
            </p>
      </div>

       <div className="abPics">
        <img src="/images/w1.jpg" alt="diverse group" />
        <img src="/images/w2.jpg" alt="diverse group" />
        <img src="/images/w3.jpg" alt="diverse group" />
      </div>

      <div className="abTitle">
        <h1>Our Mission</h1>
      </div>

      <div className="abText">
        <p>
        Today, we continue to build on our vision, combining technology with local culture to 
        help people find events that matter to them. We strive  
        to transform the way communities connect, one event at a time.
        </p>
       <p>
        By blending technology with local culture, we aim to inspire people to explore new experiences
        with confidence. From planning ahead to securing tickets safely, 
        we’re here to guide and support every step of the journey ensuring that no one misses out 
        on the experiences that bring us together.
       </p>
       <p>
        We also recognize our responsibility to contribute positively to society and the environment. 
        Event2Nite is committed to promoting sustainable practices, supporting local communities, 
        and encouraging eco‑friendly event solutions. By working with organizers who share these values, 
        we aim to reduce environmental impact while fostering a culture of responsibility and inclusivity.
       </p>


      </div>

       <div className="abPics">
        <img src="/images/e1.jpg" alt="bp2" />
        <img src="/images/e2.jpg" alt="bp3" />
        <img src="/images/e3.jpg" alt="bp4" />
      </div>

      <div className="abTitle">
        <h1>What We Offer </h1>
      </div>

      <div className="abText">
       <p>
        Event2Nite offers a simple and engaging way to discover experiences that bring people together. 
        We provide a platform where concerts, festivals, and community gatherings are easy to find and 
        explore, giving everyone the chance to connect with events that matter to them.
      </p>
    
       <p>
        Our aim is to create a trusted space that supports both event organizers and attendees. 
        By combining clear information, secure ticket guidance, and a focus on local culture, 
        we help communities thrive while making every step of the journey enjoyable and stress free.
      </p>
       <p>
         We are committed to inclusivity and diversity, ensuring that events on our platform reflect 
         diversity and are safe spaces for all. By celebrating variety and 
         promoting equal access, we strive to make Event2Nite a welcoming space where everyone feels 
         represented and valued.
      </p>
    
      </div>

       <div className="abPics">
        <img src="/images/d1.jpg" alt="bp2" />
        <img src="/images/d2.jpg" alt="bp3" />
        <img src="/images/d3.jpg" alt="bp4" />
      </div>

      <Footer />

    </>
  );
}

export default About;
