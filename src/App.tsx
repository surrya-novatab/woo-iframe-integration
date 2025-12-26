import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [isIframeOpen, setIsIframeOpen] = useState<boolean>(false);
  const orderingUrl =
    "https://tustin.qa02.onlineorders.dev.plateron.com/?src=others";

  const openOrderingPage = () => {
    setIsIframeOpen(true);
    document.body.style.overflow = "hidden";
  };

  const closeOrderingIframe = () => {
    setIsIframeOpen(false);
    document.body.style.overflow = "auto";
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  return (
    <>
      <div className={`App ${isIframeOpen ? "hidden" : ""}`}>
        <header className="App-header">
          <h1>Welcome to Our Store</h1>
          <p>Find the best products at great prices</p>

          <button onClick={openOrderingPage} className="order-button">
            Order Now
          </button>
        </header>
      </div>

      {/* Ordering Iframe Container */}
      {isIframeOpen && (
        <div className="ordering-iframe-container">
          {/* <div className="iframe-header">
            <button onClick={closeOrderingIframe} className="back-button">
              ← Back to Website
            </button>
            <h3 className="iframe-title">Order Online</h3>
            <div className="header-spacer"></div>
          </div> */}
          <iframe
            id="ordering-iframe"
            src={orderingUrl}
            className="ordering-iframe"
            allow="payment; geolocation; microphone; camera"
            sandbox="allow-forms allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox allow-top-navigation-by-user-activation"
            title="Order Online"
          />
        </div>
      )}
    </>
  );
}

export default App;
