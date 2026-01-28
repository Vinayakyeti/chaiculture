import React, { useState, useRef } from 'react';
import emailjs from '@emailjs/browser';

const SignupForm = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // idle, sending, success, error
  const formRef = useRef();

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('sending');

    // NOTE: Replace these with your actual EmailJS Service ID, Template ID, and Public Key
    // 1. Create account at https://www.emailjs.com/
    // 2. Create an "Auto-Reply" template with the text provided in 'email_template_copy.txt'
    // 3. Connect your Gmail/Outlook
    const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    emailjs.send(
      SERVICE_ID, 
      TEMPLATE_ID, 
      { 
        user_email: email, // Corresponds to {{user_email}} in your template
        reply_to: 'jaytrivedi@chaiculture.net' 
      }, 
      PUBLIC_KEY
    )
    .then((result) => {
      console.log('Email sent:', result.text);
      setStatus('success');
      setEmail('');
    }, (error) => {
      console.error('Error sending email:', error.text);
      setStatus('error');
    });
  };

  return (
    <section className="signup-form fade-in delay-2">
      <p className="form-prompt">Join the inner circle. Be the first to taste heritage-inspired chai.</p>
      
      {status === 'success' ? (
        <div className="success-message">
          <p>Welcome to the Royal List.</p>
          <span className="success-subtext">Please check your email for confirmation.</span>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="input-group">
          <label htmlFor="email" className="sr-only">Email Address</label>
          <input 
            id="email"
            type="email" 
            name="user_email"
            className="email-input"
            placeholder="your@email.com" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            disabled={status === 'sending'}
            aria-label="Email Address"
          />
          <button type="submit" className="submit-btn" disabled={!email || status === 'sending'}>
            {status === 'sending' ? 'Sending Invite...' : 'Request Invitation'}
          </button>
        </form>
      )}

      {status === 'error' && (
        <p className="error-message">Something went wrong. Please try again later.</p>
      )}

      <style>{`
        .success-message {
          text-align: center;
          color: var(--antique-gold);
          border: 1px solid var(--antique-gold);
          padding: 2rem;
          background: rgba(26, 18, 11, 0.6);
        }
        .success-subtext {
          display: block;
          margin-top: 0.5rem;
          font-size: 0.8rem;
          color: var(--warm-cream);
          font-family: var(--font-sans);
        }
        .error-message {
          color: #ff6b6b;
          font-size: 0.8rem;
          text-align: center;
          margin-top: 1rem;
        }
      `}</style>
    </section>
  );
};

export default SignupForm;
