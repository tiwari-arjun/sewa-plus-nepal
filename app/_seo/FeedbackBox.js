'use client';

import { useRef, useState } from 'react';

// Star rating + written feedback. Posts to /api/feedback, which emails the business inbox.
export default function FeedbackBox({ serviceName, cityName }) {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [status, setStatus] = useState({ type: '', text: '' });
  const [sending, setSending] = useState(false);
  const lock = useRef(false);

  const submit = async (e) => {
    e.preventDefault();
    if (lock.current) return;
    const form = e.currentTarget;
    const data = new FormData(form);
    if (!rating) {
      setStatus({ type: 'error', text: 'Please choose a star rating first.' });
      return;
    }
    lock.current = true;
    setSending(true);
    setStatus({ type: '', text: '' });
    try {
      const res = await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          rating,
          name: data.get('name'),
          contact: data.get('contact'),
          message: data.get('message'),
          website: data.get('website'),
          service: serviceName,
          city: cityName,
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || 'Something went wrong. Please try again.');
      setStatus({ type: 'success', text: 'Thank you! Your feedback has been sent to our team.' });
      setRating(0);
      form.reset();
    } catch (err) {
      setStatus({ type: 'error', text: err.message });
    } finally {
      lock.current = false;
      setSending(false);
    }
  };

  const shown = hover || rating;

  return (
    <section className="seoFeedback" id="feedback">
      <div className="seoFeedbackIntro">
        <span className="sectionLabel">YOUR FEEDBACK</span>
        <h2>
          Rate our
          <br />
          <em>service.</em>
        </h2>
        <p>Tell us how we are doing with {serviceName.toLowerCase()}. Your message goes straight to our team.</p>
      </div>

      <form className="seoFeedbackForm" onSubmit={submit} noValidate>
        <div className="seoStars" role="radiogroup" aria-label="Star rating">
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              type="button"
              role="radio"
              aria-checked={rating === n}
              aria-label={`${n} star${n > 1 ? 's' : ''}`}
              className={n <= shown ? 'on' : ''}
              onMouseEnter={() => setHover(n)}
              onMouseLeave={() => setHover(0)}
              onClick={() => setRating(n)}
            >
              <i className="fa-solid fa-star" />
            </button>
          ))}
          <span className="seoStarsText">{rating ? `${rating} / 5` : 'Tap to rate'}</span>
        </div>

        <label>
          Your feedback
          <textarea name="message" rows="4" maxLength="2000" required placeholder="Write your feedback here" />
        </label>

        <div className="seoFeedbackRow">
          <label>
            Name (optional)
            <input name="name" maxLength="100" autoComplete="name" />
          </label>
          <label>
            Phone or email (optional)
            <input name="contact" maxLength="120" autoComplete="off" />
          </label>
        </div>

        {/* honeypot */}
        <input name="website" tabIndex="-1" autoComplete="off" aria-hidden="true" className="seoHoneypot" />

        <button className="darkBtn" type="submit" disabled={sending}>
          {sending ? 'Sending…' : 'Send feedback'}
        </button>

        {status.text && (
          <p className={`seoFeedbackMsg ${status.type}`} role="status">
            {status.text}
          </p>
        )}
      </form>
    </section>
  );
}
