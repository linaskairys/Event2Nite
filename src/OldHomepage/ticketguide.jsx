import { useEffect, useRef, useState } from "react";

function GuideStep({ title, children }) {
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`guideStep ${visible ? "show" : ""}`}>
      <h2 className="guideTitle">{title}</h2>
      <div className={`guideContent ${visible ? "open" : ""}`}>
        {children}
      </div>
    </div>
  );
}


export default function TicketGuide() {
  return (
    <div id="ticGuide">
      <GuideStep title="Planning Ahead ">

        <p>• Check event listings early and mark your calendar.</p>
        <p>• Popular shows often sell out quickly, so knowing the release date gives you an edge.</p>
      </GuideStep>

      <GuideStep title="Create an Account ">

        <p>• Sign up and log in before tickets go on sale.</p>
        <p>• Having your details saved means faster checkout when every second counts.</p>
      </GuideStep>

      <GuideStep title="Stay Updated ">

        <p>• Keep a close eye on the events page.</p>
        <p>• Any news or updates will first be announced on our website so don’t forget to check out our pages!</p>
      </GuideStep>

      <GuideStep title="Sourcing ">

        <p>• Event2Nite will not contact you in any other methods such as social media.</p>
        <p>• If you’re contacted about sold‑out event tickets or reselling, contact us immediately.</p>
      </GuideStep>

      <GuideStep title="Secure Payment ">

        <p>• Always use trusted payment methods and double‑check your details before confirming.</p>
      </GuideStep>

      <GuideStep title="Connection ">

        <p>• To increase your chances of buying make sure your device has a solid internet connection.</p>
        <p>• Unsteady connection can cost you the chance at tickets.</p>
      </GuideStep>
    </div>
  );
}
