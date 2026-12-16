
import React from "react";
import "../styles/PrivacyPolicy.css";
import { useNavigate } from "react-router-dom";

export default function PrivacyPolicy() {
     const onNavigate = useNavigate();
  return (
    <div className="legal-page">
      <div className="legal-hero">
        <div className="legal-hero-content">
            <button className="btns" onClick={() => onNavigate("/")}>
        Home
      </button>
          <span className="legal-badge">APNALUDO</span>
          <h1>Privacy Policy</h1>
          <p>
            Your privacy matters to us. Learn how ApnaLudo collects,
            uses and protects your information.
          </p>
          <span className="legal-updated">
            Last Updated: December 16, 2026
          </span>
        </div>
      </div>

      <div className="legal-container">
        <aside className="legal-sidebar">
          <h3>On This Page</h3>
          <a href="#information">Information We Collect</a>
          <a href="#usage">How We Use Information</a>
          <a href="#sharing">Information Sharing</a>
          <a href="#security">Data Security</a>
          <a href="#children">Children's Privacy</a>
          <a href="#third-party">Third-Party Services</a>
          <a href="#retention">Data Retention</a>
          <a href="#rights">Your Privacy Rights</a>
          <a href="#deletion">Account Deletion</a>
          <a href="#changes">Policy Changes</a>
          <a href="#contact">Contact Us</a>
        </aside>

        <main className="legal-content">
          <div className="legal-intro">
            Welcome to <strong>ApnaLudo</strong>. We respect your privacy
            and are committed to protecting your personal information.
            This policy explains how information is handled when you
            use our application and services.
          </div>

          <section id="information">
            <h2>01. Information We Collect</h2>
            <p>We may collect the following categories of information:</p>

            <h3>Personal Information</h3>
            <ul>
              <li>Name or username.</li>
              <li>Email address.</li>
              <li>Mobile number, if provided.</li>
              <li>Profile picture, if uploaded.</li>
            </ul>

            <h3>Account Information</h3>
            <ul>
              <li>Account ID and authentication details.</li>
              <li>Login preferences and settings.</li>
              <li>Account activity.</li>
            </ul>

            <h3>Game Information</h3>
            <ul>
              <li>Game history and match results.</li>
              <li>Player scores and rankings.</li>
              <li>Multiplayer session information.</li>
              <li>Friends and in-game interactions.</li>
            </ul>

            <h3>Technical Information</h3>
            <ul>
              <li>Device type and operating system.</li>
              <li>IP address.</li>
              <li>App version and diagnostic information.</li>
              <li>Crash reports and performance data.</li>
            </ul>
          </section>

          <section id="usage">
            <h2>02. How We Use Your Information</h2>
            <p>We use collected information to:</p>
            <ul>
              <li>Create and manage user accounts.</li>
              <li>Provide online and offline Ludo gameplay.</li>
              <li>Enable multiplayer gaming.</li>
              <li>Save game progress and match history.</li>
              <li>Display player rankings and leaderboards.</li>
              <li>Improve application performance.</li>
              <li>Detect fraudulent activities and prevent misuse.</li>
              <li>Provide customer support.</li>
              <li>Send important service updates.</li>
            </ul>
          </section>

          <section id="sharing">
            <h2>03. Information Sharing</h2>
            <p>
              ApnaLudo does not sell your personal information.
              We may share limited information with:
            </p>
            <ul>
              <li>Service providers who help operate our application.</li>
              <li>Authentication and hosting providers.</li>
              <li>Analytics and crash-reporting services, if enabled.</li>
              <li>Legal authorities when required by applicable law.</li>
            </ul>
          </section>

          <section id="security">
            <h2>04. Data Security</h2>
            <p>
              We implement reasonable technical and organizational
              security measures to protect your information against
              unauthorized access, modification, disclosure or destruction.
            </p>
            <p>
              However, no internet-based service can guarantee complete
              security.
            </p>
          </section>

          <section id="children">
            <h2>05. Children's Privacy</h2>
            <p>
              ApnaLudo is not intended for children under the age
              permitted by applicable laws.
            </p>
            <p>
              We do not knowingly collect personal information from
              children in violation of applicable laws. If we discover
              such information, we will take appropriate steps to delete it.
            </p>
          </section>

          <section id="third-party">
            <h2>06. Third-Party Services</h2>
            <p>
              ApnaLudo may use third-party services for authentication,
              hosting, analytics, notifications and other application
              functionality.
            </p>
            <p>
              These services may process information according to
              their own privacy policies.
            </p>
          </section>

          <section id="retention">
            <h2>07. Data Retention</h2>
            <p>
              We retain personal information only for as long as necessary
              to provide our services, comply with legal obligations,
              resolve disputes and enforce our agreements.
            </p>
          </section>

          <section id="rights">
            <h2>08. Your Privacy Rights</h2>
            <p>Depending on applicable laws, you may have the right to:</p>
            <ul>
              <li>Access your personal information.</li>
              <li>Request correction of inaccurate information.</li>
              <li>Request deletion of your account and personal data.</li>
              <li>Withdraw consent where applicable.</li>
              <li>Contact us regarding privacy concerns.</li>
            </ul>
          </section>

          <section id="deletion">
            <h2>09. Account Deletion</h2>
            <p>
              You may request deletion of your ApnaLudo account and
              associated personal information by contacting our support team.
            </p>
            <p>
              Certain information may be retained where required
              by applicable laws.
            </p>
          </section>

          <section id="changes">
            <h2>10. Changes to This Privacy Policy</h2>
            <p>
              We may update this Privacy Policy from time to time.
              Any changes will be published on this page with an
              updated revision date.
            </p>
          </section>

          <section id="contact">
            <h2>11. Contact Us</h2>
            <p>
              If you have questions or concerns regarding this
              Privacy Policy, please contact us:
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
            By continuing to use ApnaLudo, you acknowledge that you
            have read and understood this Privacy Policy.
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
