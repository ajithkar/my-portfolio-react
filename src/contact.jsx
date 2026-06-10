import { useState } from "react";

function Contact() {

  const [btnText, setBtnText] =
    useState("Send Message");

  const handleSubmit = (e) => {
    e.preventDefault();

    setBtnText("Message Sent!");

    setTimeout(() => {
      setBtnText("Send Message");
    }, 3000);

    e.target.reset();
  };

  return (
    <section className="min-h-screen pt-28 px-6">

      <h2 className="text-4xl font-bold text-center mb-10">
        Get In Touch
      </h2>

      <form
        onSubmit={handleSubmit}
        className="max-w-lg mx-auto flex flex-col gap-4"
      >

        <input
          type="text"
          placeholder="Your Name"
          required
          className="border p-3 rounded-lg"
        />

        <input
          type="email"
          placeholder="Your Email"
          required
          className="border p-3 rounded-lg"
        />

        <textarea
          placeholder="Your Message"
          required
          rows="6"
          className="border p-3 rounded-lg"
        />

        <button
          className="bg-black text-white py-3 rounded-lg hover:bg-blue-600 transition"
        >
          {btnText}
        </button>

      </form>

    </section>
  );
}

export default Contact;