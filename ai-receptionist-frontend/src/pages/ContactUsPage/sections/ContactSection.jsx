import { useState } from "react";
import { addLead } from "../../../api/leadApi";

const ContactSection = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState({ loading: false, success: null, error: null });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, success: null, error: null });

    try {
      await addLead(form);
      setStatus({ loading: false, success: "✅ Message sent successfully!", error: null });
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      console.error("Error adding lead:", err);
      setStatus({ loading: false, success: null, error: "❌ Failed to send. Try again." });
    }
  };

  return (
    <section className="py-16 bg-base-100 text-center">
      <h2 className="text-3xl font-bold mb-6">Contact Us</h2>
      <form
        onSubmit={handleSubmit}
        className="max-w-md mx-auto p-6 bg-base-200 rounded-2xl shadow-lg space-y-4"
      >
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Your Name"
          className="input input-bordered w-full"
          required
        />
        <input
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Your Email"
          className="input input-bordered w-full"
          required
        />
        <textarea
          name="message"
          value={form.message}
          onChange={handleChange}
          placeholder="Your Message"
          className="textarea textarea-bordered w-full"
          required
        />
        <button
          type="submit"
          disabled={status.loading}
          className="btn btn-primary w-full"
        >
          {status.loading ? "Sending..." : "Send Message"}
        </button>

        {status.success && <p className="text-green-500">{status.success}</p>}
        {status.error && <p className="text-red-500">{status.error}</p>}
      </form>
    </section>
  );
};

export default ContactSection;
