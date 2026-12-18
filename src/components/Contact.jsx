import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

import {
  FaGithub,
  FaEnvelope,
  FaLinkedin,
  FaPaperPlane,
  FaCheckCircle,
} from "react-icons/fa";

export default function Contact({ id }) {
  const form = useRef();

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();

    setLoading(true);

    emailjs
      .sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        form.current,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      )
      .then(() => {
        setSuccess(true);
        setLoading(false);
        form.current.reset();

        setTimeout(() => {
          setSuccess(false);
        }, 5000);
      })
      .catch((error) => {
  console.error("EmailJS Error Status:", error?.status);
  console.error("EmailJS Error Message:", error?.text);
  console.error("Complete Error:", error);

  setLoading(false);

  alert(
    error?.text ||
      "Failed to send your message. Please try again."
  );
});
  };

  return (
    <section
      id={id}
      className="relative py-24 px-6 bg-black text-white overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-cyan-500/10 blur-[180px]" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/10 blur-[180px]" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-20">
          <span className="px-4 py-2 rounded-full border border-white/10 bg-white/5 text-sm uppercase tracking-widest">
            Contact Me
          </span>

          <h2 className="mt-6 text-5xl md:text-7xl font-bold">
            Let's Work
            <span className="block text-transparent bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text">
              Together
            </span>
          </h2>

          <p className="max-w-3xl mx-auto mt-6 text-zinc-400 text-lg">
            Have a project, opportunity, or idea? Send me a message and
            I'll get back to you as soon as possible.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left Side */}
          <div className="space-y-6">
            <div className="bg-zinc-900/50 border border-white/10 rounded-3xl p-8 backdrop-blur-xl">
              <h3 className="text-3xl font-bold mb-6">
                Contact Information
              </h3>

              <div className="space-y-5">
                <a
                  href="mailto:junior.maudu16@gmail.com"
                  className="flex items-center gap-4 text-zinc-300 hover:text-cyan-400 transition"
                >
                  <FaEnvelope className="text-2xl" />
                  <span>junior.maudu16@gmail.com</span>
                </a>

                <a
                  href="https://github.com/MphoJr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 text-zinc-300 hover:text-cyan-400 transition"
                >
                  <FaGithub className="text-2xl" />
                  <span>github.com/MphoJr</span>
                </a>

                <a
                  href="https://www.linkedin.com/in/mpho-tshawe-maudu-5a433a241"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 text-zinc-300 hover:text-cyan-400 transition"
                >
                  <FaLinkedin className="text-2xl" />
                  <span>LinkedIn Profile</span>
                </a>
              </div>
            </div>

            <div className="bg-zinc-900/50 border border-white/10 rounded-3xl p-8 backdrop-blur-xl">
              <h3 className="text-2xl font-bold mb-4">
                Current Position
              </h3>

              <p className="text-zinc-400">
                Field Service Engineer Intern & Service Desk Support
                <br />
                Nkgwete IT Solutions
                <br />
                Komati Eskom Power Station
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-zinc-900/50 border border-white/10 rounded-3xl p-8 backdrop-blur-xl">
            <h3 className="text-3xl font-bold mb-8">
              Send Message
            </h3>

            <form
              ref={form}
              onSubmit={sendEmail}
              className="space-y-5"
            >
              <input
                type="text"
                name="user_name"
                placeholder="Full Name"
                required
                className="w-full p-4 rounded-xl bg-zinc-800 border border-zinc-700 focus:border-cyan-500 outline-none"
              />

              <input
                type="email"
                name="user_email"
                placeholder="Email Address"
                required
                className="w-full p-4 rounded-xl bg-zinc-800 border border-zinc-700 focus:border-cyan-500 outline-none"
              />

              <input
                type="text"
                name="subject"
                placeholder="Subject"
                required
                className="w-full p-4 rounded-xl bg-zinc-800 border border-zinc-700 focus:border-cyan-500 outline-none"
              />

              <textarea
                name="message"
                rows="6"
                placeholder="Your Message"
                required
                className="w-full p-4 rounded-xl bg-zinc-800 border border-zinc-700 focus:border-cyan-500 outline-none"
              ></textarea>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 font-semibold hover:opacity-90 transition flex justify-center items-center gap-3"
              >
                {loading ? (
                  "Sending..."
                ) : (
                  <>
                    <FaPaperPlane />
                    Send Message
                  </>
                )}
              </button>

              {success && (
                <div className="flex items-center gap-2 justify-center text-green-400 mt-4">
                  <FaCheckCircle />
                  Message sent successfully!
                </div>
              )}
            </form>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-20 border-t border-white/10 pt-8">
          <p className="text-zinc-500">
            © {new Date().getFullYear()} Mpho Maudu. Built with React &
            Tailwind CSS.
          </p>
        </div>
      </div>
    </section>
  );
}