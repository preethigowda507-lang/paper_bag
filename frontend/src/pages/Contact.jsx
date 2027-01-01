
import React, { useState } from "react";

const API_URL = "https://paper-bag-jjyy.onrender.com";
const WHATSAPP_NUMBER = "917353105057";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    product: "",
    quantity: "",
    message: ""
  });

  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  function updateField(event) {
    setForm((previousForm) => ({
      ...previousForm,
      [event.target.name]: event.target.value
    }));
  }

  async function submitEnquiry(event) {
    event.preventDefault();

    setLoading(true);
    setStatus("");

    // Prepare the WhatsApp message.
    const whatsappMessage = `
Hello Shree Guru Raghavendra,

I would like to enquire about your brown kraft paper bags.

Name: ${form.name}
Phone: ${form.phone}
Email: ${form.email || "Not provided"}
Product: ${form.product || "Not specified"}
Quantity: ${form.quantity || "Not specified"}
Requirements: ${form.message}
    `.trim();

    const whatsappURL =
      `https://wa.me/${WHATSAPP_NUMBER}?text=` +
      encodeURIComponent(whatsappMessage);

    // Open the actual WhatsApp URL immediately.
    // This must happen before the asynchronous backend request.
    window.open(whatsappURL, "_blank");

    // Save the enquiry in the backend.
    try {
      const response = await fetch(`${API_URL}/api/enquiries`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(form)
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.error || "Unable to save your enquiry."
        );
      }

      setStatus(
        "Your enquiry was saved successfully. Please send your WhatsApp message."
      );

      setForm({
        name: "",
        phone: "",
        email: "",
        product: "",
        quantity: "",
        message: ""
      });

    } catch (error) {
      setStatus(
        error.message === "Failed to fetch"
          ? "WhatsApp was opened, but we could not connect to the server. Please contact us directly."
          : `WhatsApp was opened, but saving failed: ${error.message}`
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="page page-animate contact-page">

      <section className="page-banner">
        <span className="eyebrow">LET'S CONNECT</span>
        <h1>Tell us what you have in mind.</h1>
        <p>
          We are ready to hear about your packaging requirements.
        </p>
      </section>

      <section className="contact-section">

        <div className="contact-info">
          <span className="eyebrow">START A CONVERSATION</span>

          <h2>
            Every good
            <br />
            partnership starts
            <br />
            with a hello.
          </h2>

          <p>
            Share your requirements for brown kraft paper bags.
            Our team can discuss product options, quantities and
            your business needs.
          </p>

          <div className="contact-note">
            <span>01 — SHARE YOUR REQUIREMENT</span>
            <span>02 — WE RECEIVE YOUR ENQUIRY</span>
            <span>03 — CONNECT THROUGH WHATSAPP</span>
          </div>

          <div className="contact-details">
            <h3>Contact Details</h3>

            <p>
              Phone:{" "}
              <a href="tel:+917353105057">
                +91 73531 05057
              </a>
            </p>

            <p>
              WhatsApp:{" "}
              <a
                href="https://wa.me/917353105057"
                target="_blank"
                rel="noopener noreferrer"
              >
                +91 73531 05057
              </a>
            </p>

            <p>
              Email:{" "}
              <a href="mailto:shreegururaghavendracraft0517@gmail.com">
                shreegururaghavendracraft0517@gmail.com
              </a>
            </p>
          </div>
        </div>

        <form className="enquiry-form" onSubmit={submitEnquiry}>
          <h3>Send an enquiry</h3>

          <label htmlFor="name">Your name *</label>
          <input
            id="name"
            name="name"
            value={form.name}
            onChange={updateField}
            placeholder="Enter your name"
            maxLength="100"
            required
          />

          <label htmlFor="phone">Phone number *</label>
          <input
            id="phone"
            name="phone"
            type="tel"
            value={form.phone}
            onChange={updateField}
            placeholder="Enter your phone number"
            maxLength="30"
            required
          />

          <label htmlFor="email">Email address</label>
          <input
            id="email"
            name="email"
            type="email"
            value={form.email}
            onChange={updateField}
            placeholder="Enter your email"
            maxLength="150"
          />

          <label htmlFor="product">Product interested in</label>
          <select
            id="product"
            name="product"
            value={form.product}
            onChange={updateField}
          >
            <option value="">Select a product</option>
            <option value="Kraft Shopping Bags">
              Kraft Shopping Bags
            </option>
            <option value="Kraft Handle Bags">
              Kraft Handle Bags
            </option>
            <option value="Sos Paper Bags">
              Sos Paper Bags
            </option>
            <option value="Other Brown Kraft Bags">
              Other Brown Kraft Bags
            </option>
          </select>

          <label htmlFor="quantity">Required quantity</label>
          <input
            id="quantity"
            name="quantity"
            value={form.quantity}
            onChange={updateField}
            placeholder="Example: 1,000 bags"
            maxLength="100"
          />

          <label htmlFor="message">Your requirements *</label>
          <textarea
            id="message"
            name="message"
            value={form.message}
            onChange={updateField}
            placeholder="Tell us about your preferred size, handle and requirements..."
            rows="5"
            maxLength="3000"
            required
          />

          <button type="submit" disabled={loading}>
            {loading ? "Submitting..." : "Submit Enquiry ↗"}
          </button>

          {status && (
            <p className="form-status" role="status">
              {status}
            </p>
          )}

          <small>
            Your enquiry will be saved and you can continue the
            conversation through WhatsApp.
          </small>
        </form>

      </section>
    </div>
  );
}

export default Contact;
