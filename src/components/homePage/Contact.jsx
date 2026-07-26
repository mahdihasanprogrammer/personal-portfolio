"use client";

import { useState } from "react";
import { addContactInfo } from "@/app/lib/actions";
import Reveal from "../animation/Reveal";
import { motion } from "framer-motion";
import { toast } from "sonner";
import {
  FaEnvelope,
  FaWhatsapp,
  FaPhoneAlt,
  FaLocationArrow,
  FaCopy,
} from "react-icons/fa";

const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const copyEmailToClipboard = () => {
    navigator.clipboard.writeText("mahdihasan.code@gmail.com");
    toast.success("Email copied to clipboard!");
  };

  const handleUserInfo = async (e) => {
    e.preventDefault();

    const name = e.target.name.value.trim();
    const email = e.target.email.value.trim();
    const message = e.target.message.value.trim();

    if (!name || !email || !message) {
      toast.error("Please fill in all fields (Name, Email, and Message).");
      return;
    }

    setIsSubmitting(true);
    const toastId = toast.loading("Sending message...");

    try {
      const contactInfo = { name, email, message };
      const result = await addContactInfo(contactInfo);

      if (result?.success) {
        toast.success("Message sent successfully!", { id: toastId });
        e.target.reset();
      } else {
        toast.error(result?.error || "Failed to send message. Please try again.", {
          id: toastId,
        });
      }
    } catch (err) {
      console.error(err);
      toast.error(err.message || "An unexpected error occurred. Please try again.", {
        id: toastId,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section-padding relative overflow-hidden">
      {/* BLUR */}
      <div className="blur-circle w-75 h-75 bg-blue-500/10 top-0 right-0" />
      <div className="blur-circle w-62.5 h-62.5 bg-purple-500/10 bottom-0 left-0" />

      <Reveal>
        {/* TOP */}
        <div className="mb-15 max-w-3xl">
          <p className="text-blue-500 dark:text-blue-400 uppercase tracking-[5px] text-sm mb-4">
            Contact
          </p>

          <h2 className="text-4xl font-bold leading-tight text-slate-900 dark:text-white">
            Lets Work
            <span className="gradient-text"> Together</span>
          </h2>
        </div>

        {/* CONTENT */}
        <div className="grid lg:grid-cols-2 gap-10 items-start">
          {/* LEFT */}
          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="glass rounded-[35px] p-5 md:p-8"
          >
            {/* TEXT */}
            <h3 className="text-3xl font-bold mb-4 leading-snug text-slate-900 dark:text-white">
              Have A Project Idea?
            </h3>

            <p className="text-slate-600 dark:text-gray-400 leading-8 mb-8">
              Im available for freelance projects, collaborations and full stack
              web development opportunities. Feel free to contact me anytime.
            </p>

            {/* CONTACT ITEMS */}
            <div className="space-y-6">
              {/* EMAIL */}
              <div className="flex items-start gap-5">
                <div className="w-14 h-14 rounded-2xl bg-blue-500/10 flex items-center justify-center text-blue-500 dark:text-blue-400 text-xl">
                  <FaEnvelope />
                </div>

                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <p className="text-slate-500 dark:text-gray-400 mb-1 font-medium">Email</p>
                    <button
                      onClick={copyEmailToClipboard}
                      type="button"
                      title="Copy email"
                      className="text-xs text-slate-500 dark:text-gray-400 hover:text-blue-500 dark:hover:text-blue-400 transition cursor-pointer flex items-center gap-1 mb-1 font-medium"
                    >
                      <FaCopy size={12} />
                      <span>Copy</span>
                    </button>
                  </div>
                  <a
                    href="mailto:mahdihasan.code@gmail.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-lg text-slate-800 dark:text-white hover:text-blue-500 dark:hover:text-blue-400 transition break-all font-medium"
                  >
                    mahdihasan.code@gmail.com
                  </a>
                </div>
              </div>

              {/* PHONE */}
              <div className="flex items-start gap-5">
                <div className="w-14 h-14 rounded-2xl bg-green-500/10 text-xl flex items-center justify-center text-green-500 dark:text-green-400">
                  <FaPhoneAlt />
                </div>

                <div>
                  <p className="text-slate-500 dark:text-gray-400 mb-1 font-medium">Phone</p>
                  <a
                    href="tel:01400596304"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-lg text-slate-800 dark:text-white hover:text-green-500 dark:hover:text-green-400 transition font-medium"
                  >
                    01400596304
                  </a>
                </div>
              </div>

              {/* WHATSAPP */}
              <div className="flex items-start gap-5">
                <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 flex items-center justify-center text-emerald-500 dark:text-emerald-400 text-xl">
                  <FaWhatsapp />
                </div>

                <div>
                  <p className="text-slate-500 dark:text-gray-400 mb-1 font-medium">WhatsApp</p>
                  <a
                    href="https://wa.me/8801400596304"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-lg text-slate-800 dark:text-white hover:text-emerald-500 dark:hover:text-emerald-400 transition font-medium"
                  >
                    Chat On WhatsApp
                  </a>
                </div>
              </div>

              {/* LOCATION */}
              <div className="flex items-start gap-5">
                <div className="w-14 h-14 rounded-2xl bg-purple-500/10 flex items-center justify-center text-purple-500 dark:text-purple-400 text-xl">
                  <FaLocationArrow />
                </div>

                <div>
                  <p className="text-slate-500 dark:text-gray-400 mb-1 font-medium">Location</p>
                  <p className="text-lg text-slate-800 dark:text-white font-medium">Noakhali, Bangladesh</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* RIGHT */}
          <motion.form
            onSubmit={handleUserInfo}
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="glass rounded-[35px] p-6 md:p-8"
          >
            {/* INPUTS */}
            <div className="space-y-6">
              {/* NAME */}
              <div>
                <label className="block mb-3 text-slate-700 dark:text-gray-300 font-medium">
                  Your Name
                </label>
                <input
                  name="name"
                  type="text"
                  placeholder="Enter your name"
                  disabled={isSubmitting}
                  className="w-full bg-slate-100/80 dark:bg-white/5 border border-slate-300/80 dark:border-white/10 rounded-2xl px-5 py-3 outline-none focus:border-blue-500 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-gray-500 transition disabled:opacity-50"
                />
              </div>

              {/* EMAIL */}
              <div>
                <label className="block mb-3 text-slate-700 dark:text-gray-300 font-medium">
                  Your Email
                </label>
                <input
                  name="email"
                  type="email"
                  placeholder="Enter your email"
                  disabled={isSubmitting}
                  className="w-full bg-slate-100/80 dark:bg-white/5 border border-slate-300/80 dark:border-white/10 rounded-2xl px-5 py-3 outline-none focus:border-blue-500 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-gray-500 transition disabled:opacity-50"
                />
              </div>

              {/* MESSAGE */}
              <div>
                <label className="block mb-3 text-slate-700 dark:text-gray-300 font-medium">
                  Message
                </label>
                <textarea
                  name="message"
                  rows="4"
                  placeholder="Write your message..."
                  disabled={isSubmitting}
                  className="w-full bg-slate-100/80 dark:bg-white/5 border border-slate-300/80 dark:border-white/10 rounded-2xl px-5 py-2 outline-none resize-none focus:border-blue-500 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-gray-500 transition disabled:opacity-50"
                />
              </div>

              {/* BUTTON */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 rounded-2xl btn-gradient font-medium hover:scale-[1.02] transition-all duration-300 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed text-white"
              >
                {isSubmitting ? "Sending..." : "Send Message"}
              </button>
            </div>
          </motion.form>
        </div>
      </Reveal>
    </section>
  );
};

export default Contact;
