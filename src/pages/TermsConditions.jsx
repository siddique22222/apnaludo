
import React from "react";
import "../styles/PrivacyPolicy.css";
import { useNavigate } from "react-router-dom";

export default function TermsConditions() {
    const onNavigate = useNavigate();
  return (
    <div className="legal-page">
      <div className="legal-hero">
        <div className="legal-hero-content">
             <button className="btns" onClick={() => onNavigate("/")}>
        Home
      </button>
          <span className="legal-badge">APNALUDO</span>
          <h1>Terms & Conditions</h1>
          <p>
            Please read these terms carefully before using ApnaLudo.
          </p>
          <span className="legal-updated">
            Last Updated: December 16, 2026
          </span>
        </div>
      </div>

      <div className="legal-container">
        <aside className="legal-sidebar">
          <h3>On This Page</h3>
          <a href="#acceptance">Acceptance of Terms</a>
          <a href="#eligibility">Eligibility</a>
          <a href="#account">User Accounts</a>
          <a href="#gameplay">Gameplay Rules</a>
          <a href="#conduct">User Conduct</a>
          <a href="#multiplayer">Multiplayer Services</a>
          <a href="#ownership">Intellectual Property</a>
          <a href="#availability">Service Availability</a>
          <a href="#termination">Account Termination</a>
          <a href="#disclaimer">Disclaimer</a>
          <a href="#changes">Changes to Terms</a>
          <a href="#contact">Contact Us</a>
        </aside>

        <main className="legal-content">
          <div className="legal-intro">
            Welcome to <strong>ApnaLudo</strong>. These Terms and
            Conditions govern your access to and use of the ApnaLudo
            application, website and related services.
            By accessing or using ApnaLudo, you agree to these terms.
          </div>

          <section id="acceptance">
            <h2>01. Acceptance of Terms</h2>
            <p>
              By downloading, installing or using ApnaLudo, you confirm
              that you have read, understood and agreed to these
              Terms and Conditions.
            </p>
            <p>
              If you do not agree with these terms, please discontinue
              using the application.
            </p>
          </section>

          <section id="eligibility">
            <h2>02. Eligibility</h2>
            <ul>
              <li>You must meet the minimum age required by applicable laws.</li>
              <li>You must provide accurate information when registering.</li>
              <li>You must comply with applicable local and national laws.</li>
              <li>You must not use the application for unlawful activities.</li>
            </ul>
          </section>

          <section id="account">
            <h2>03. User Accounts</h2>
            <p>
              Users may need to create an account to access certain
              ApnaLudo features.
            </p>
            <ul>
              <li>Keep your login credentials secure.</li>
              <li>Do not share your account with unauthorized users.</li>
              <li>Provide accurate registration information.</li>
              <li>Notify us if you suspect unauthorized account access.</li>
            </ul>
            <p>
              You are responsible for activities performed through
              your account, subject to applicable law.
            </p>
          </section>

          <section id="gameplay">
            <h2>04. Gameplay Rules</h2>
            <p>
              ApnaLudo provides Ludo gaming experiences for entertainment.
            </p>
            <ul>
              <li>Players must follow the rules of each game mode.</li>
              <li>Players must not exploit bugs or technical errors.</li>
              <li>Players must not manipulate game outcomes.</li>
              <li>Players must not interfere with other players' gameplay.</li>
            </ul>
          </section>

          <section id="conduct">
            <h2>05. User Conduct</h2>
            <p>Users agree not to:</p>
            <ul>
              <li>Use cheating tools, bots or unauthorized software.</li>
              <li>Harass, threaten or abuse other players.</li>
              <li>Attempt unauthorized access to our systems.</li>
              <li>Distribute malicious software.</li>
              <li>Exploit vulnerabilities in the application.</li>
              <li>Use ApnaLudo for illegal activities.</li>
            </ul>
          </section>

          <section id="multiplayer">
            <h2>06. Multiplayer Services</h2>
            <p>
              ApnaLudo may provide online multiplayer functionality
              that allows users to play with other players.
            </p>
            <p>
              Multiplayer services depend on internet connectivity
              and server availability. We cannot guarantee uninterrupted
              online gameplay.
            </p>
          </section>

          <section id="ownership">
            <h2>07. Intellectual Property</h2>
            <p>
              All application designs, logos, graphics, software,
              branding and content associated with ApnaLudo are
              protected by applicable intellectual property laws.
            </p>
            <p>
              Users may not copy, distribute, modify or commercially
              exploit our content without prior written permission.
            </p>
          </section>

          <section id="availability">
            <h2>08. Service Availability</h2>
            <p>
              We may update, modify, suspend or discontinue any
              application feature when necessary for maintenance,
              security or operational reasons.
            </p>
          </section>

          <section id="termination">
            <h2>09. Account Suspension and Termination</h2>
            <p>
              We may suspend or terminate accounts that violate these
              Terms and Conditions or applicable laws, subject to
              applicable legal requirements.
            </p>
            <p>
              Users may also request account deletion by contacting
              our support team.
            </p>
          </section>

          <section id="disclaimer">
            <h2>10. Disclaimer</h2>
            <p>
              ApnaLudo is provided on an "as available" basis.
              To the extent permitted by law, we do not guarantee
              uninterrupted or error-free service.
            </p>
            <p>
              Nothing in these terms excludes rights or remedies
              that cannot legally be excluded.
            </p>
          </section>

          <section id="changes">
            <h2>11. Changes to Terms</h2>
            <p>
              We reserve the right to update these Terms and Conditions.
              Updated terms will be published on this page with a
              revised date.
            </p>
          </section>

          <section id="contact">
            <h2>12. Contact Us</h2>
            <p>
              For questions about these Terms and Conditions,
              contact our support team:
            </p>

            <div className="legal-contact-card">
              <div>
                <span>Application</span>
                <strong>ApnaLudo</strong>
              </div>
              <div>
                <span>Email</span>
                <strong>siddique2222@gmail.com</strong>
              </div>
              <div>
                <span>Website</span>
                <strong>https://apnaludo-mocha.vercel.app/</strong>
              </div>
            </div>
          </section>

          <div className="legal-note">
            Thank you for being part of the ApnaLudo community.
            Play fair and enjoy the game!
          </div>
        </main>
      </div>

      <footer className="legal-footer">
        <strong>ApnaLudo</strong>
        <p>Play Together. Enjoy Together.</p>
        <span>© {new Date().getFullYear()} ApnaLudo. All rights reserved.</span>
      </footer>
    </div>
  );
}
