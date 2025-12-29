"use client";

import Link from "next/link";
import {
  IoLogoFacebook,
  IoLogoInstagram,
  IoLogoTwitter,
  IoLogoPinterest,
  IoMailOutline,
  IoCallOutline,
  IoLocationOutline,
  IoHeartOutline,
} from "react-icons/io5";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-linear-to-r from-pink-50 to-purple-50 border-t border-pink-100 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About Section */}
          <div>
            <h3 className="text-lg font-bold text-gray-800 mb-4">
              About CuteShop
            </h3>
            <p className="text-gray-600 text-sm mb-4">
              Your destination for the cutest women and children's clothing. We
              bring joy and style to every wardrobe!
            </p>
            <div className="flex gap-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-white rounded-full text-pink-500 hover:bg-pink-500 hover:text-white transition-all shadow-md hover:shadow-lg"
              >
                <IoLogoFacebook className="w-5 h-5" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-white rounded-full text-pink-500 hover:bg-pink-500 hover:text-white transition-all shadow-md hover:shadow-lg"
              >
                <IoLogoInstagram className="w-5 h-5" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-white rounded-full text-pink-500 hover:bg-pink-500 hover:text-white transition-all shadow-md hover:shadow-lg"
              >
                <IoLogoTwitter className="w-5 h-5" />
              </a>
              <a
                href="https://pinterest.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-white rounded-full text-pink-500 hover:bg-pink-500 hover:text-white transition-all shadow-md hover:shadow-lg"
              >
                <IoLogoPinterest className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold text-gray-800 mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/products"
                  className="text-gray-600 hover:text-pink-500 transition-colors text-sm"
                >
                  Shop All Products
                </Link>
              </li>
              <li>
                <Link
                  href="/products?category=Dresses"
                  className="text-gray-600 hover:text-pink-500 transition-colors text-sm"
                >
                  Dresses
                </Link>
              </li>
              <li>
                <Link
                  href="/products?category=Tops"
                  className="text-gray-600 hover:text-pink-500 transition-colors text-sm"
                >
                  Tops
                </Link>
              </li>
              <li>
                <Link
                  href="/products?category=Bottoms"
                  className="text-gray-600 hover:text-pink-500 transition-colors text-sm"
                >
                  Bottoms
                </Link>
              </li>
              <li>
                <Link
                  href="/wishlist"
                  className="text-gray-600 hover:text-pink-500 transition-colors text-sm"
                >
                  My Wishlist
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="text-lg font-bold text-gray-800 mb-4">
              Customer Service
            </h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/about"
                  className="text-gray-600 hover:text-pink-500 transition-colors text-sm"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-gray-600 hover:text-pink-500 transition-colors text-sm"
                >
                  Contact Us
                </Link>
              </li>
              <li>
                <Link
                  href="/shipping"
                  className="text-gray-600 hover:text-pink-500 transition-colors text-sm"
                >
                  Shipping Info
                </Link>
              </li>
              <li>
                <Link
                  href="/returns"
                  className="text-gray-600 hover:text-pink-500 transition-colors text-sm"
                >
                  Returns & Exchanges
                </Link>
              </li>
              <li>
                <Link
                  href="/faq"
                  className="text-gray-600 hover:text-pink-500 transition-colors text-sm"
                >
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold text-gray-800 mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm text-gray-600">
                <IoLocationOutline className="w-5 h-5 text-pink-500 shrink-0 mt-0.5" />
                <span>123 Cute Street, Pastel City, PC 12345</span>
              </li>
              <li className="flex items-center gap-2 text-sm text-gray-600">
                <IoCallOutline className="w-5 h-5 text-pink-500 shrink-0" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-2 text-sm text-gray-600">
                <IoMailOutline className="w-5 h-5 text-pink-500 shrink-0" />
                <span>hello@cuteshop.com</span>
              </li>
            </ul>
            <div className="mt-4">
              <p className="text-xs text-gray-500 mb-2">
                Subscribe to our newsletter
              </p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 px-3 py-2 text-sm rounded-full border-2 border-pink-200 focus:border-pink-400 focus:outline-none"
                />
                <button className="px-4 py-2 bg-linear-to-r from-pink-400 to-pink-500 text-white rounded-full text-sm font-medium hover:shadow-lg transition-all">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-pink-200 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-600">
            © {currentYear} CuteShop. All rights reserved. Made with{" "}
            <IoHeartOutline className="inline w-4 h-4 text-pink-500" /> for cute
            fashion lovers.
          </p>
          <div className="flex gap-6">
            <Link
              href="/privacy"
              className="text-sm text-gray-600 hover:text-pink-500 transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="text-sm text-gray-600 hover:text-pink-500 transition-colors"
            >
              Terms of Service
            </Link>
            <Link
              href="/cookies"
              className="text-sm text-gray-600 hover:text-pink-500 transition-colors"
            >
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
