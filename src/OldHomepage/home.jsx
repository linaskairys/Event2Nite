import { Link } from 'react-router-dom';
import NewestEvents from './components/NewestEvents';
import Footer from './components/Footer';
import TicketGuide from "./components/TicketGuide";

function Home() {
  return (
    <>
      <Link to="/" onClick={() => window.location.href = "/"} className="bannerCont">
        <h1 id = "hTitle">Event2Nite</h1>
        <p id ="introP"> Discover new events, experiences and communities</p>
      </Link>

        <NewestEvents />




      <div className="aboutSection">
        

        <h1>Securing Tickets</h1>
        <p>We know securing tickets can sometimes feel stressful, events sell out fast and the process can be overwhelming. That’s why we’ve put together this quick tip guide to help you navigate ticket releases!</p>
        <TicketGuide /> 
 

      </div>

      <div className="aboutSection">
        <h1>Our Mission</h1>
        <h2>What We Do</h2>
        <p> 
          At Event2Nite, our mission is to bring people together through unforgettable experiences. 
          We believe events are more than just dates on a calendar. They are opportunities to connect, celebrate, and discover new communities.
          Every gathering we highlight is chosen with the goal of inspiring excitement and fostering meaningful connections. 
        </p>

        <h2>Who We Do It For</h2>
        <p> 
          We are passionate about making event discovery simple and accessible. 
          Whether you’re searching for trending concerts, cultural festivals, or local meet‑ups, our platform is designed to guide you toward the experiences that matter most.
          By curating events and offering ticket securing help, we aim to remove the stress and let you focus on the joy of attending. 
        </p>

        <h2>Why We Do It</h2>
        <p> 
          We are passionate about making event discovery simple and accessible. 
          Whether you’re searching for trending concerts, cultural festivals, or local meet‑ups, our platform is designed to guide you toward the experiences that matter most. 
          By curating events and offering helpful ticketing tips, we aim to remove the stress and let you focus on the joy of attending.        . 
        </p>

        <p id = "learnM">Want to learn more about us? Discover more on our <Link to="/about">about us</Link> page!</p>

      </div>

      <Footer />
    </>
  );
}

export default Home;
