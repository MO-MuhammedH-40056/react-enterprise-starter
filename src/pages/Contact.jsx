import React from "react"

export default function Contact() {
  return (
    <section className="container stack gap-md">
      <h1>Contact</h1>
      <p>If you have any questions, feel free to reach out!</p>
      <ul>
        <li>Email: <a href="mailto:support@example.com">support@example.com</a></li>
        <li>Phone: +1 (555) 123-4567</li>
      </ul>
      <form className="stack gap-sm" style={{ maxWidth: "400px" }}>
        <label>
          Your Name:
          <input type="text" name="name" placeholder="Jane Doe" />
        </label>
        <label>
          Message:
          <textarea
            name="message"
            rows="4"
            style={{
              width: "100%",
              padding: ".5rem",
              border: "1px solid var(--border)",
              borderRadius: ".5rem",
              background: "var(--panel)",
              color: "var(--text)"
            }}
          ></textarea>
        </label>
        <button className="btn">Send</button>
      </form>
    </section>
  )
}
