import { motion } from 'motion/react';
import { Phone, Mail, MapPin, User } from 'lucide-react';
import logo from 'figma:asset/c4f83779256a53e5e557cbd691cd584fa14b8625.png';

export default function Footer() {
  return (
    <footer className="py-16 px-4 border-t border-slate-800">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Logo and Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2"
          >
            <div className="flex items-center gap-4 mb-6">
              <img src={logo} alt="IIIT Nagpur" className="w-16 h-16" />
              <div>
                <h3 className="text-2xl text-slate-200">IIIT Nagpur</h3>
                <p className="text-slate-400">Indian Institute of Information Technology</p>
              </div>
            </div>
            <p className="text-slate-400 mb-4">
              Smart Energy Consumption Predictor - An AI-powered solution for sustainable campus energy management.
            </p>
            <div className="flex items-start gap-2 text-slate-400">
              <MapPin className="w-5 h-5 mt-1 flex-shrink-0" />
              <p>
                Survey No. 140,141/1<br />
                Behind Br. Sheshrao Wankhade Shetkari Sahkari Soot Girni, Waranga<br />
                PO: Dongargaon(Butibori)
              </p>
            </div>
          </motion.div>

          {/* Key Contacts */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h4 className="text-lg text-slate-200 mb-4">Key Contacts</h4>
            <div className="space-y-3">
              <div>
                <p className="text-slate-400 text-sm mb-1">Director</p>
                <a href="tel:+919999999999" className="text-blue-400 hover:text-blue-300 text-sm flex items-center gap-2">
                  <Phone className="w-3 h-3" />
                  +91 99999 99999
                </a>
              </div>
            </div>
          </motion.div>

          {/* Technical Support */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="text-lg text-slate-200 mb-4">Technical Support</h4>
            <div className="space-y-3">
              <div>
                <p className="text-slate-400 text-sm mb-1">Electrician</p>
                <a href="tel:+919999999999" className="text-blue-400 hover:text-blue-300 text-sm flex items-center gap-2">
                  <Phone className="w-3 h-3" />
                  +91 99999 99999
                </a>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-800">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-400 text-sm">
              © 2025 IIIT Nagpur. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm text-slate-400">
              <a href="mailto:info@iiitn.ac.in" className="hover:text-blue-400 transition-colors flex items-center gap-2">
                <Mail className="w-4 h-4" />
                info@iiitn.ac.in
              </a>
              <a href="tel:+919999999999" className="hover:text-blue-400 transition-colors flex items-center gap-2">
                <Phone className="w-4 h-4" />
                +91 99999 99999
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
