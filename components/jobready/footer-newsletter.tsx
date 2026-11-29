"use client"

import { useState } from "react"

export function FooterNewsletter() {
  const [email, setEmail] = useState("")

  return <form className="footer-newsletter" onSubmit={(event) => {
    event.preventDefault()
    const subject = encodeURIComponent("JobReady newsletter subscription request")
    const body = encodeURIComponent(`Please add ${email.trim()} to the JobReady newsletter.`)
    window.location.href = `mailto:Hello@jobreadybpo.com?subject=${subject}&body=${body}`
  }}>
    <label htmlFor="footer-newsletter-email">Stay updated with global back-office insights</label>
    <div>
      <input id="footer-newsletter-email" type="email" autoComplete="email" required placeholder="Your work email" value={email} onChange={(event) => setEmail(event.target.value)} />
      <button type="submit">Subscribe</button>
    </div>
    <small>Opens your email app to send a subscription request.</small>
  </form>
}
