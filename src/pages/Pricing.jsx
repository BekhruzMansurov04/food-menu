import React, { useState } from "react";
import "./Pricing.css";

function Pricing() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [phoneDropdownOpen, setPhoneDropdownOpen] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState({
    code: "+998",
    flag: "🇺🇿",
  });
  const [phoneNumber, setPhoneNumber] = useState("");

  const countryCodes = [
    { code: "+998", flag: "🇺🇿" },
    { code: "+7", flag: "🇷🇺" },
    { code: "+1", flag: "🇺🇸" },
  ];

  const features = [
    "Unlimited menu items and categories",
    "Menu in 3 languages (Uzbek, Russian, English)",
    "QR code and Telegram Mini App",
    "With images and descriptions",
    "Real-time updates",
    "Custom domain and branding",
    "Android tablet app (for restaurants)",
    "24/7 Technical support",
    "Analytics and reports",
  ];

  const handleOrder = (e) => {
    e.preventDefault();

    alert(
      `Request received for: ${selectedCountry.code} ${phoneNumber}`
    );

    setIsModalOpen(false);
    setPhoneNumber("");
  };

  return (
    <div className="resto-pricing-wrapper">

      <div className="pcon">
        <h1>Simple & Transparent Pricing</h1>
        <h3>
          No hidden fees. All features included. Cancel anytime.
        </h3>
      </div>

      <div className="pricing-card">
        <div className="most-popular-tag">
          MOST POPULAR
        </div>

        <h2 className="plan-title">
          Professional Plan
        </h2>

        <p className="plan-subtitle">
          Complete digital menu with all features
        </p>

        <div className="price-box">
          <span className="price-value">
            500,000
          </span>

          <span className="price-currency">
            UZS/month
          </span>
        </div>

        <span className="trial-text">
          7 day free trial
        </span>

        <ul className="features-list">
          {features.map((feature, index) => (
            <li
              key={index}
              className="feature-item"
            >
              <span className="icon-checkmark">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3.5"
                >
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
              </span>

              {feature}
            </li>
          ))}
        </ul>

        <button
          className="btn-get-started"
          onClick={() =>
            setIsModalOpen(true)
          }
        >
          Get Started Now
        </button>
      </div>
            <div className="pp">
        <div className="p1">
          <h3>Is there a free trial period?</h3>
          <p>
            Yes, we offer a 7-day free trial period. No credit card required.
          </p>
        </div>

        <br />

        <div className="p2">
          <h3>Can I cancel anytime?</h3>
          <p>
            Yes. You can cancel your subscription at any time without any
            additional fees.
          </p>
        </div>

        <br />

        <div className="p3">
          <h3>Do you provide technical support?</h3>
          <p>
            Absolutely! Our support team is available 24/7 to help you with any
            issues.
          </p>
        </div>

        <br />

        <div className="p4">
          <h3>Can I change my plan later?</h3>
          <p>
            Yes. You can upgrade or downgrade your plan whenever you want.
          </p>
        </div>
      </div>
            {isModalOpen && (
        <div
          className="modal-backdrop"
          onClick={() => setIsModalOpen(false)}
        >
          <div
            className="modal-box"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => setIsModalOpen(false)}
            >
              &times;
            </button>

            <h3>Leave your request</h3>

            <p>
              Enter your phone number and we will contact you.
            </p>

            <form onSubmit={handleOrder}>
              <div className="phone-field">

                <div
                  className="phone-dropdown-trigger"
                  onClick={() =>
                    setPhoneDropdownOpen(!phoneDropdownOpen)
                  }
                >
                  {selectedCountry.flag} {selectedCountry.code} ▾
                </div>

                {phoneDropdownOpen && (
                  <div className="phone-dropdown-list">
                    {countryCodes.map((item, index) => (
                      <div
                        key={index}
                        className="phone-dropdown-item"
                        onClick={() => {
                          setSelectedCountry(item);
                          setPhoneDropdownOpen(false);
                        }}
                      >
                        {item.flag} {item.code}
                      </div>
                    ))}
                  </div>
                )}

                <input
                  type="tel"
                  placeholder="90 123 45 67"
                  required
                  value={phoneNumber}
                  onChange={(e) =>
                    setPhoneNumber(e.target.value)
                  }
                />
              </div>

              <button
                type="submit"
                className="btn-modal-submit"
              >
                Send
              </button>
            </form>
          </div>
        </div>
      )}
          </div>
  );
}

export default Pricing;