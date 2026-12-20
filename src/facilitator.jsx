import React from 'react';
import { createRoot } from 'react-dom/client';
import './facilitator.css';

const plans = [
  {
    name: 'Starter',
    price: '69',
    description: 'A practical starting point for learning the business.',
    features: [
      'Medical Travel Facilitator Starter Guide',
      'Ready-to-use business templates',
      '30 days of email support',
      'Self-paced learning',
    ],
    paypal: 'https://www.paypal.com/ncp/payment/RQA94YNWJ8HCW',
  },
  {
    name: 'Core',
    price: '149',
    original: '199',
    featured: true,
    description: 'Everything you need to build your foundation, with personal guidance.',
    features: [
      'Complete Starter Guide',
      'All business templates and worksheets',
      '90 days of email support',
      'One 30-minute guidance call',
    ],
    paypal: 'https://www.paypal.com/ncp/payment/P2ZLSECGA99H4',
  },
  {
    name: 'Premium',
    price: '349',
    description: 'More direct guidance and feedback as you develop your business.',
    features: [
      'Everything included in Core',
      'Three 45-minute guidance calls',
      'Feedback on your proposed fee sheet',
      'Feedback on one practice case',
    ],
    paypal: 'https://www.paypal.com/ncp/payment/4CYXHABQTBZBG',
  },
];

function FacilitatorPage() {
  return (
    <div className="facilitator-page">
      <header className="fac-header">
        <a href="/" className="fac-brand">
          GLOBAL <strong>MED CARE</strong>
          <small>YOUR CARE JOURNEY, COORDINATED</small>
        </a>
        <a href="/" className="fac-back">← Main website</a>
      </header>

      <main>
        <section className="fac-hero">
          <span className="fac-eyebrow">GLOBAL MED CARE · TRAINING PROGRAM</span>
          <h1>
            Build Your Medical Travel
            <em> Facilitation Business.</em>
          </h1>
          <p>
            Learn how to help patients explore planned medical treatment
            in India, coordinate their journey and develop your own
            medical travel facilitation business.
          </p>
          <div className="fac-hero-points">
            <span>✓ Practical business guide</span>
            <span>✓ Ready-to-use templates</span>
            <span>✓ Personal guidance available</span>
          </div>
          <a href="#plans" className="fac-button">
            Explore Training Plans ↓
          </a>
          <p className="fac-age">For adults aged 18 and over.</p>
        </section>

        <section className="fac-intro">
          <span className="fac-eyebrow">A PRACTICAL BUSINESS OPPORTUNITY</span>
          <h2>Learn the business behind medical travel.</h2>
          <p>
            Medical travel facilitators help patients understand the
            process of exploring healthcare abroad. They coordinate
            communication with healthcare providers and help organize
            practical arrangements.
          </p>
          <p>
            Global Med Care's training program introduces you to the
            process of facilitating medical travel to India, from
            understanding the industry to planning your first business
            activities.
          </p>
        </section>

        <section className="fac-learning">
          <div>
            <span className="fac-eyebrow">WHAT YOU WILL LEARN</span>
            <h2>Learn the process, step by step.</h2>
            <p>
              The program is based on our Medical Travel Facilitator
              Starter Guide.
            </p>
          </div>
          <div className="fac-topics">
            {[
              'Understanding the medical travel industry',
              'The facilitator role and professional boundaries',
              'Understanding the international patient journey',
              'Vetting hospitals and healthcare providers',
              'Communication and patient coordination templates',
              'Business models, fees and choosing a niche',
              'Legal, ethical and compliance considerations',
              'Risk management and patient expectations',
              'A practical 90-day business launch plan',
            ].map((topic, index) => (
              <div className="fac-topic" key={topic}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                {topic}
              </div>
            ))}
          </div>
        </section>

        <section className="fac-plans" id="plans">
          <span className="fac-eyebrow">CHOOSE YOUR PLAN</span>
          <h2>Start with the support you need.</h2>
          <p className="fac-section-lead">
            Choose a self-paced starting point or get additional
            one-to-one guidance.
          </p>

          <div className="fac-plan-grid">
            {plans.map((plan) => (
              <article
                className={`fac-plan ${plan.featured ? 'featured' : ''}`}
                key={plan.name}
              >
                {plan.featured && (
                  <span className="fac-popular">MOST POPULAR</span>
                )}

                <h3>{plan.name}</h3>
                <p className="fac-plan-description">{plan.description}</p>

                <div className="fac-price">
                  <span>$</span>{plan.price}
                  <small> USD</small>
                </div>

                {plan.original && (
                  <p className="fac-launch">
                    Launch price · <del>$199</del>
                  </p>
                )}

                <div className="fac-divider" />

                <ul>
                  {plan.features.map((feature) => (
                    <li key={feature}>✓ {feature}</li>
                  ))}
                </ul>

                <a
                  className={`fac-buy ${plan.featured ? 'primary' : ''}`}
                  href={plan.paypal}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Choose {plan.name}
                </a>

                <p className="fac-secure">
                  Secure checkout through PayPal
                </p>
              </article>
            ))}
          </div>

          <p className="fac-payment-note">
            Prices are in US dollars. Your order is subject to the
            program's terms and refund policy.
          </p>
        </section>

        <section className="fac-how">
          <span className="fac-eyebrow">HOW IT WORKS</span>
          <h2>From purchase to practical learning.</h2>
          <div className="fac-how-grid">
            <article>
              <span>01</span>
              <h3>Choose your plan</h3>
              <p>Select the training and support package that suits you.</p>
            </article>
            <article>
              <span>02</span>
              <h3>Complete payment</h3>
              <p>Pay securely using the available PayPal checkout options.</p>
            </article>
            <article>
              <span>03</span>
              <h3>Receive your guide</h3>
              <p>Receive instructions for accessing your guide and templates.</p>
            </article>
            <article>
              <span>04</span>
              <h3>Start learning</h3>
              <p>Use your included email support and book calls if your plan includes them.</p>
            </article>
          </div>
        </section>

        <section className="fac-important">
          <span className="fac-eyebrow">IMPORTANT TO UNDERSTAND</span>
          <h2>This is a business education program.</h2>
          <p>
            This program provides educational material and business
            guidance. It does not provide a professional medical
            qualification, government licence or recognized
            certification. Purchasing the program does not authorize
            you to practise medicine or provide clinical advice.
          </p>
          <p>
            A medical travel facilitator helps with information,
            communication and coordination. Doctors and other
            qualified healthcare professionals make medical decisions.
          </p>
          <p>
            No income, patients, hospital partnerships or business
            results are promised. Your results depend on your own
            work, network, business decisions and compliance with
            applicable laws.
          </p>
        </section>

        <section className="fac-faq">
          <span className="fac-eyebrow">COMMON QUESTIONS</span>
          <h2>Frequently asked questions.</h2>

          <details>
            <summary>Who can join this program?</summary>
            <p>
              The program is intended for adults aged 18 and over
              who want to learn about medical travel facilitation.
            </p>
          </details>

          <details>
            <summary>Do I need a medical background?</summary>
            <p>
              You do not need to be a doctor to learn about
              facilitation. However, facilitators must never diagnose,
              prescribe or recommend treatment. Medical decisions
              belong to qualified clinicians.
            </p>
          </details>

          <details>
            <summary>Will I receive a certificate?</summary>
            <p>
              This is an educational guide and business guidance
              program. It does not provide an accredited professional
              qualification or government-recognized certification.
            </p>
          </details>

          <details>
            <summary>Will I earn money after completing the program?</summary>
            <p>
              No income is guaranteed. Building a business takes
              work, credibility, relationships, legal compliance
              and time.
            </p>
          </details>

          <details>
            <summary>How are the guidance calls scheduled?</summary>
            <p>
              Calls are arranged by appointment in mutually agreed
              US-friendly time slots. Scheduling depends on availability.
            </p>
          </details>

          <details>
            <summary>How can I contact Global Med Care?</summary>
            <p>
              Email care@globalmedcare.in or WhatsApp
              +91 90554 51499.
            </p>
          </details>
        </section>

        <section className="fac-final">
          <h2>Ready to explore this business?</h2>
          <p>
            Start learning how medical travel facilitation works
            and build your foundation with Global Med Care.
          </p>
          <a href="#plans" className="fac-button">
            View Training Plans
          </a>
        </section>
      </main>

      <footer className="fac-footer">
        <a href="/">GLOBAL MED CARE</a>
        <p>
          Educational program by Global Med Care, Jammu, India.
        </p>
        <div>
          <a href="/">Main website</a>
          <a href="/privacy.html">Privacy notice</a>
          <a href="mailto:care@globalmedcare.in">Contact</a>
        </div>
        <small>
          © {new Date().getFullYear()} Global Med Care. All rights reserved.
        </small>
      </footer>
    </div>
  );
}

createRoot(document.getElementById('facilitator-root')).render(
  <React.StrictMode>
    <FacilitatorPage />
  </React.StrictMode>
);