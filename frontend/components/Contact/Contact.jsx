"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Phone, Mail, MapPin } from "lucide-react";
import toast from "react-hot-toast";
import api from "@/lib/api";

export default function Contact() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const [errors, setErrors] = useState({});

  const [successMessage, setSuccessMessage] = useState("");

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    // Name
    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    } else if (!/^[A-Za-z\s]{3,50}$/.test(formData.name)) {
      newErrors.name = "Only letters and spaces (3-50 characters)";
    }

    // Email
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {
      newErrors.email = "Invalid email address";
    }

    // Phone
    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^\+?[0-9]{10,15}$/.test(formData.phone)) {
      newErrors.phone = "Invalid phone number";
    }

    // Company (optional)
    if (formData.company && formData.company.length > 100) {
      newErrors.company = "Maximum 100 characters";
    }

    // Message
    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    } else if (formData.message.trim().length < 20) {
      newErrors.message = "Message must be at least 20 characters";
    } else if (formData.message.length > 1000) {
      newErrors.message = "Maximum 1000 characters";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      toast.error("Please fix the highlighted errors.");
      return;
    }

    try {
      setLoading(true);

      const { data } = await api.post("/api/contact", formData);
      setFormData({
        name: "",
        email: "",
        phone: "",
        company: "",
        message: "",
      });

       setSuccessMessage(
  "Thank you! Your enquiry has been submitted successfully. Our team will contact you soon."
);

setTimeout(() => {
  setSuccessMessage("");
}, 5000);

      setErrors({});
    } catch (error) {
      const newErrors = { ...errors }; newErrors.limit = error.response?.data?.message || "Too many requests. Please try again after 1 minute.";
      setErrors(newErrors);
      
      setTimeout(() => {
       const newErrors = { ...errors }; newErrors.limit = "";
 setErrors(newErrors);
      
}, 5000);

      
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#050505] py-28"
    >
      {/* Background Glow */}

      <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-green-500/10 blur-[180px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20 text-center"
        >
          <p className="uppercase tracking-[6px] text-green-400 font-semibold">
            CONTACT US
          </p>

          <h2 className="mt-4 text-5xl font-black text-white">
            Let's Build Something Great
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-400">
            Have a project in mind? Tell us about your requirements and our
            engineering experts will get back to you shortly.
          </p>
        </motion.div>

        <div className="grid gap-16 lg:grid-cols-2">

          {/* Left Side */}

          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl font-bold text-white">
              Get In Touch
            </h3>

            <p className="mt-6 leading-8 text-gray-400">
              Whether you're looking for engineering solutions,
              industrial consulting or manufacturing support,
              we'd love to discuss how we can help your business grow.
            </p>

            <div className="mt-12 space-y-8">

              <div className="flex items-start gap-5">
                <div className="rounded-full bg-green-500/10 p-4">
                  <Phone className="text-green-400" />
                </div>

                <div>
                  <h4 className="font-semibold text-white">
                    Phone
                  </h4>

                  <p className="mt-2 text-gray-400">
                    +91 98765 43210
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div className="rounded-full bg-green-500/10 p-4">
                  <Mail className="text-green-400" />
                </div>

                <div>
                  <h4 className="font-semibold text-white">
                    Email
                  </h4>

                  <p className="mt-2 text-gray-400">
                    info@matrixindustries.uk
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div className="rounded-full bg-green-500/10 p-4">
                  <MapPin className="text-green-400" />
                </div>

                <div>
                  <h4 className="font-semibold text-white">
                    Office
                  </h4>

                  <p className="mt-2 text-gray-400">
                    United Kingdom
                  </p>
                </div>
              </div>

            </div>
          </motion.div>
          {/* Right Side */}
          
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl"
          >
            {successMessage && (
  <div className="mb-6 rounded-lg border border-green-500 bg-green-500/10 p-4 text-green-400">
    {successMessage}
  </div>
)}

{
  errors.limit &&
    (
  <div className="mb-6 rounded-lg border border-red-500 bg-green-500/10 p-4 text-red-400">
   Too many requests. Please try again after 1 minute.
  </div>
)}

            <form onSubmit={handleSubmit} className="space-y-6">

              <div className="grid gap-6 md:grid-cols-2">

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-300">
                    Full Name *
                  </label>

                  <input
                    type="text"
                    name="name"
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={handleChange}
                    className={`w-full rounded-xl px-4 py-3 bg-black/40 text-white outline-none transition
${
  errors.name
    ? "border border-red-500"
    : "border border-white/10 focus:border-green-500"
}`}
                  />
                  {errors.name && (
                    <p className="mt-2 text-sm text-red-500">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-300">
                    Email *
                  </label>

                  <input
                    type="email"
                    name="email"
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-white outline-none transition focus:border-green-500"
                  />
                  {errors.email && (
                    <p className="mt-2 text-sm text-red-500">
                      {errors.email}
                    </p>
                  )}
                </div>

              </div>

              <div className="grid gap-6 md:grid-cols-2">

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-300">
                    Phone *
                  </label>

                  <input
                    type="text"
                    name="phone"
                    placeholder="+91 9876543210"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-white outline-none transition focus:border-green-500"
                  />
                  {errors.phone && (
                    <p className="mt-2 text-sm text-red-500">
                      {errors.phone}
                    </p>
                  )}
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-300">
                    Company
                  </label>

                  <input
                    type="text"
                    name="company"
                    placeholder="Company Name"
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-white outline-none transition focus:border-green-500"
                  />
                  {errors.company && (
                    <p className="mt-2 text-sm text-red-500">
                      {errors.company}
                    </p>
                  )}
                </div>

              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-300">
                  Message *
                </label>

                <textarea
                  rows={6}
                  name="message"
                  placeholder="Tell us about your project..."
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full resize-none rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-white outline-none transition focus:border-green-500"
                />
                {errors.message && (
                  <p className="mt-2 text-sm text-red-500">
                    {errors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-3 rounded-xl bg-green-500 px-6 py-4 font-semibold text-black transition hover:bg-green-400 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {loading ? (
                  "Sending..."
                ) : (
                  <>
                    <Send size={18} />
                    Send Message
                  </>
                )}
              </button>

            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}