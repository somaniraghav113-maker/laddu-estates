import Link from "next/link";
import { Building2, Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t bg-navy-900 text-gray-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-4">
          <div>
            <div className="mb-4 flex items-center gap-2">
              <Building2 className="h-6 w-6 text-amber-500" />
              <span className="text-lg font-bold text-white">
                Laddu Estates
              </span>
            </div>
            <p className="text-sm leading-relaxed">
              Your trusted partner in finding the perfect property. With over 15
              years of experience, we help families find their dream homes across
              Rajasthan.
            </p>
          </div>

          <div>
            <h3 className="mb-4 font-semibold text-white">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="transition hover:text-amber-500">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/projects"
                  className="transition hover:text-amber-500"
                >
                  All Projects
                </Link>
              </li>
              <li>
                <Link
                  href="/projects?type=Apartment"
                  className="transition hover:text-amber-500"
                >
                  Apartments
                </Link>
              </li>
              <li>
                <Link
                  href="/projects?type=Villa"
                  className="transition hover:text-amber-500"
                >
                  Villas
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-semibold text-white">Cities</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/projects?city=Bhilwara"
                  className="transition hover:text-amber-500"
                >
                  Bhilwara
                </Link>
              </li>
              <li>
                <Link
                  href="/projects?city=Udaipur"
                  className="transition hover:text-amber-500"
                >
                  Udaipur
                </Link>
              </li>
              <li>
                <Link
                  href="/projects?city=Jaipur"
                  className="transition hover:text-amber-500"
                >
                  Jaipur
                </Link>
              </li>
              <li>
                <Link
                  href="/projects?city=Jodhpur"
                  className="transition hover:text-amber-500"
                >
                  Jodhpur
                </Link>
              </li>
              <li>
                <Link
                  href="/projects?city=Chittorgarh"
                  className="transition hover:text-amber-500"
                >
                  Chittorgarh
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-semibold text-white">Contact Us</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-amber-500" />
                Pur Road, Near Sojati Gate, Bhilwara 311001
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-amber-500" />
                +91 98765 43210
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-amber-500" />
                info@laddu-estates.com
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-gray-700 pt-6 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} Laddu Estates. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
