import React, { useState, useRef } from 'react';
import { Leaf } from 'lucide-react';

export default function Booking() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // 'idle' | 'error' | 'success'
  const [errorMessage, setErrorMessage] = useState('');
  const inputRef = useRef(null);

  const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedEmail = email.trim();

    if (!trimmedEmail || !EMAIL_REGEX.test(trimmedEmail)) {
      setStatus('error');
      setErrorMessage('Please enter a valid email address.');
      if (inputRef.current) {
        inputRef.current.focus();
      }
      return;
    }

    // Valid submission
    setEmail('');
    setStatus('success');
    setErrorMessage('');
  };

  const handleInputChange = (e) => {
    setEmail(e.target.value);
    if (status === 'error') {
      setStatus('idle');
      setErrorMessage('');
    }
  };

  return (
    <section id="booking" className="cta-section reveal">
      <h2 className="cta-title">
        Begin your<br />
        <em>wellness journey</em> today
      </h2>
      <p className="cta-sub">
        Your first 20-minute discovery call is complimentary. No commitment, no pressure — just a conversation about what's possible.
      </p>
      <form className="cta-row" id="booking-form" noValidate onSubmit={handleSubmit}>
        <label htmlFor="cta-email" className="sr-only">Your email address</label>
        <input
          type="email"
          id="cta-email"
          name="email"
          ref={inputRef}
          value={email}
          onChange={handleInputChange}
          placeholder="Your email address"
          required
          autoComplete="email"
        />
        <button type="submit" className="btn-primary">Book free call →</button>
      </form>
      <div className="cta-message-wrap">
        {status === 'error' && (
          <div className="cta-error-msg" role="status" aria-live="polite">
            {errorMessage}
          </div>
        )}
        {status === 'success' && (
          <div className="cta-success-msg" role="status" aria-live="polite">
            <Leaf size={18} strokeWidth={2} aria-hidden="true" />
            <span>Thank you! We've received your request and will be in touch shortly.</span>
          </div>
        )}
      </div>
    </section>
  );
}
