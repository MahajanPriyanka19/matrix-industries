"use client";

import { ArrowUp, Mail, Phone, MapPin } from "lucide-react";

import {
  FaFacebookF,
  FaLinkedinIn,
  FaInstagram,
  FaXTwitter,
} from "react-icons/fa6";

import MagneticButton from "../Common/MagneticButton";

export default function Footer() {
  return (
    <footer className="bg-black border-t border-zinc-800">
<div className="absolute inset-0 opacity-5 bg-[radial-gradient(circle_at_center,#22c55e_1px,transparent_1px)] bg-[size:30px_30px]" />
      {/* CTA */}

      <div className="max-w-7xl mx-auto px-6 py-20">

        <div className="rounded-3xl border border-zinc-800 bg-gradient-to-r from-green-600/20 via-zinc-900 to-green-600/20 p-12 text-center">

          <h2 className="text-4xl font-bold text-white">
            Ready To Build Something Great?
          </h2>

          <p className="mt-5 max-w-2xl mx-auto text-gray-400">
            Partner with Matrix Industries for innovative engineering,
            manufacturing and industrial solutions tailored to your business.
          </p>

          <div className="mt-10 flex justify-center">
            <MagneticButton
              href="#contact"
              className="
relative
overflow-hidden
rounded-[40px]
border
border-green-500/20
bg-gradient-to-r
from-green-500/10
via-zinc-900
to-green-500/10
"
            >
              Get Free Consultation
            </MagneticButton>
          </div>

        </div>
      </div>

      {/* Footer */}

      <div className="max-w-7xl mx-auto px-6 pb-10">

        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">

          {/* Logo */}

          <div>

            <h2 className="text-3xl font-black text-white">
              MATRIX
            </h2>

            <p className="mt-5 text-gray-400 leading-7">
              Delivering engineering excellence through innovation,
              precision and sustainable industrial solutions.
            </p>

            <div className="flex gap-4 mt-8">

              {[
  FaFacebookF,
  FaLinkedinIn,
  FaInstagram,
  FaXTwitter,
].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                 className="
h-12
w-12
rounded-full
border
border-zinc-700
bg-zinc-900
flex
items-center
justify-center
transition-all
duration-300
hover:border-green-500
hover:bg-green-500
hover:text-black
hover:scale-110
"
                >
                  <Icon size={18} />
                </a>
              ))}

            </div>

          </div>

          {/* Services */}

          <div>

            <h3 className="text-xl font-semibold text-white">
              Services
            </h3>

            <ul className="mt-6 space-y-3 text-gray-400">

              <li><a href="#services" className="
group
flex
items-center
gap-2
text-gray-400
hover:text-green-400
transition
"><span className="opacity-0 -translate-x-2 transition-all group-hover:opacity-100 group-hover:translate-x-0">
→
</span> Engineering</a></li>

              <li><a href="#services" className="
group
flex
items-center
gap-2
text-gray-400
hover:text-green-400
transition
"><span className="opacity-0 -translate-x-2 transition-all group-hover:opacity-100 group-hover:translate-x-0">
→
</span> Industrial Automation</a></li>

              <li><a href="#services" className="
group
flex
items-center
gap-2
text-gray-400
hover:text-green-400
transition
"><span className="opacity-0 -translate-x-2 transition-all group-hover:opacity-100 group-hover:translate-x-0">
→
</span> Manufacturing</a></li>

              <li><a href="#services" className="
group
flex
items-center
gap-2
text-gray-400
hover:text-green-400
transition
"><span className="opacity-0 -translate-x-2 transition-all group-hover:opacity-100 group-hover:translate-x-0">
→
</span> Consulting</a></li>

            </ul>

          </div>

          {/* Company */}

          <div>

            <h3 className="text-xl font-semibold text-white">
              Company
            </h3>

            <ul className="mt-6 space-y-3 text-gray-400">

              <li><a href="#about" className="
group
flex
items-center
gap-2
text-gray-400
hover:text-green-400
transition
"><span className="opacity-0 -translate-x-2 transition-all group-hover:opacity-100 group-hover:translate-x-0">
→
</span> About</a></li>

              <li><a href="#projects" className="
group
flex
items-center
gap-2
text-gray-400
hover:text-green-400
transition
"><span className="opacity-0 -translate-x-2 transition-all group-hover:opacity-100 group-hover:translate-x-0">
→
</span> Projects</a></li>

              <li><a href="#values" className="
group
flex
items-center
gap-2
text-gray-400
hover:text-green-400
transition
"><span className="opacity-0 -translate-x-2 transition-all group-hover:opacity-100 group-hover:translate-x-0">
→
</span> Values</a></li>

              <li><a href="#contact" className="
group
flex
items-center
gap-2
text-gray-400
hover:text-green-400
transition
"><span className="opacity-0 -translate-x-2 transition-all group-hover:opacity-100 group-hover:translate-x-0">
→
</span> Contact</a></li>

            </ul>

          </div>

          {/* Contact */}

          <div className="
rounded-2xl
border
border-zinc-800
bg-zinc-900/70
p-4
hover:border-green-500
transition
">

            <h3 className="text-xl font-semibold text-white">
              Contact
            </h3>

            <div className="mt-6 space-y-5">

              <div className="flex gap-3">

                <Mail className="text-green-400" />

                <span className="text-gray-400">
                  info@matrixindustries.com
                </span>

              </div>

              <div className="flex gap-3">

                <Phone className="text-green-400" />

                <span className="text-gray-400">
                  +91 98765 43210
                </span>

              </div>

              <div className="flex gap-3">

                <MapPin className="text-green-400" />

                <span className="text-gray-400">
                  Mumbai, Maharashtra, India
                </span>

              </div>

            </div>

          </div>

        </div>

        {/* Bottom */}

        <div className="mt-14 flex flex-col md:flex-row items-center justify-between border-t border-zinc-800 pt-8">

          <p className="text-gray-500 text-sm">
            © 2026 Matrix Industries. All Rights Reserved.
          </p>

          <a
            href="#hero"
            className="mt-5 md:mt-0 rounded-full bg-green-500 p-3 text-black transition hover:scale-110"
          >
            <ArrowUp  size={18} />
          </a>

        </div>

      </div>

    </footer>
  );
}