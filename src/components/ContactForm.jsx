import React, { useState } from 'react';

export default function ContactForm(){
  const [status, setStatus] = useState(''); // '', 'loading', 'success', 'error'
  const FORMSPREE_ENDPOINT = 'https://formspree.io/f/movnaron' // <-- replace

  async function onSubmit(e){
    e.preventDefault();
    setStatus('loading');

    const form = e.target;
    const formData = new FormData(form);

    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        body: formData,
        headers: { 'Accept': 'application/json' }
      });

      if (res.ok) {
        setStatus('success');
        form.reset();
      } else {
        const data = await res.json().catch(()=>null);
        console.error('Formspree error', data);
        setStatus('error');
      }
    } catch (err) {
      console.error('Network error', err);
      setStatus('error');
    }
  }

  return (
    <form className="contact" onSubmit={onSubmit} id="contact">
      <input type="hidden" name="_subject" value="New contact from website" />
      <div className="split">
        <div><input name="name" placeholder="Full name" required/></div>
        <div><input name="phone" placeholder="Phone" required/></div>
      </div>

      <input name="email" placeholder="Email" type="email" required />
      <textarea name="message" placeholder="Tell us about your project..." rows="5"></textarea>

      <button className="btn" type="submit" disabled={status === 'loading'}>
        {status === 'loading' ? 'Sending...' : 'Send Message'}
      </button>
      <a className="btn ghost" href="mailto:info@example.com">Email Us</a>

      {status === 'success' && (
        <div className="small" style={{ color: 'green', marginTop: 12 }}>
          Thanks — message sent!
        </div>
      )}
      {status === 'error' && (
        <div className="small" style={{ color: 'red', marginTop: 12 }}>
          Oops — something went wrong. Try again later.
        </div>
      )}
    </form>
  );
}
