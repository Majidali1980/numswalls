import React, { useState } from 'react';
import {
  PhoneCall,
  Mail,
  MapPin,
  MessageCircle,
  Clock,
  Send,
  CheckCircle2,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export const ContactView: React.FC = () => {
  const { siteSettings, showToast, getWhatsAppLink } = useStore();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('Custom Canvas Inquiry');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) {
      showToast('Please fill in your name and message.', 'error');
      return;
    }

    const text = `Hello NumsWalls!\n\nName: ${name}\nPhone: ${phone}\nTopic: ${subject}\n\nMessage:\n${message}`;
    const url = getWhatsAppLink(text);
    window.open(url, '_blank', 'noopener,noreferrer');
    showToast('Opening WhatsApp to send your inquiry!');
    setName('');
    setPhone('');
    setMessage('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="text-xs uppercase font-bold tracking-widest text-[#B8860B]">
          Get In Touch
        </span>
        <h1 className="font-serif font-bold text-3xl sm:text-5xl text-stone-900">
          Contact NumsWalls
        </h1>
        <p className="text-xs sm:text-sm text-stone-600">
          Have a question about custom canvas sizes, Karachi delivery times, or corporate orders? We’re here to help!
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left: Contact Info & WhatsApp quick buttons */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-[#121212] text-white p-8 rounded-3xl space-y-6 shadow-xl">
            <div>
              <span className="text-xs uppercase font-bold tracking-widest text-[#E5A922]">
                Instant Support
              </span>
              <h3 className="font-serif font-bold text-2xl text-white mt-1">
                WhatsApp Studio Line
              </h3>
              <p className="text-xs text-stone-400 mt-1">
                Chat directly with our printing and framing team in Karachi.
              </p>
            </div>

            <a
              href={getWhatsAppLink('Hello NumsWalls! I have an inquiry regarding canvas prints in Karachi.')}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white py-3.5 rounded-full font-bold text-xs sm:text-sm shadow-md transition-all"
            >
              <MessageCircle className="w-5 h-5 fill-current" />
              <span>Chat on WhatsApp: {siteSettings.formattedPhone}</span>
            </a>

            <div className="space-y-4 pt-4 border-t border-stone-800 text-xs text-stone-300">
              <div className="flex items-start gap-3">
                <PhoneCall className="w-4 h-4 text-[#E5A922] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white block">Direct Phone Line</strong>
                  <span>{siteSettings.formattedPhone}</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#E5A922] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white block">Studio Location</strong>
                  <span>Karachi, Pakistan (Delivery across all Karachi areas)</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#E5A922] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white block">Studio Hours</strong>
                  <span>Monday – Saturday: 10:00 AM – 9:00 PM</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-[#FAF8F5] p-6 rounded-2xl border border-stone-200 text-xs space-y-2">
            <h4 className="font-bold text-stone-900 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#E5A922]" /> Karachi Delivery Promise
            </h4>
            <p className="text-stone-600 leading-relaxed">
              Standard production & delivery is 3-5 working days. Urgent express dispatch within 48 hours is available upon request via WhatsApp.
            </p>
          </div>
        </div>

        {/* Right: Message Form */}
        <div className="lg:col-span-7">
          <div className="bg-white p-8 sm:p-10 rounded-3xl border border-stone-200 shadow-sm space-y-6">
            <div>
              <h3 className="font-serif font-bold text-2xl text-stone-900">
                Send Us a Message
              </h3>
              <p className="text-xs text-stone-500 mt-1">
                Fill in the form below and we will get back to you promptly.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-stone-700 mb-1">
                    Your Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Bilal Ahmed"
                    required
                    className="w-full bg-[#FAF8F5] border border-stone-300 rounded-xl px-4 py-3 text-sm text-stone-900 outline-none focus:border-[#E5A922]"
                  />
                </div>

                <div>
                  <label className="block font-bold text-stone-700 mb-1">
                    Phone / WhatsApp Number
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="0300-1234567"
                    className="w-full bg-[#FAF8F5] border border-stone-300 rounded-xl px-4 py-3 text-sm text-stone-900 outline-none focus:border-[#E5A922]"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-stone-700 mb-1">
                  Inquiry Topic
                </label>
                <select
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full bg-[#FAF8F5] border border-stone-300 rounded-xl px-4 py-3 text-sm text-stone-900 outline-none focus:border-[#E5A922] cursor-pointer"
                >
                  <option value="Custom Canvas Inquiry">Custom Canvas Photo Printing</option>
                  <option value="Karachi Delivery Question">Karachi Delivery & Timeline</option>
                  <option value="Oversized Wall Decor / Bulk Order">Oversized Wall Decor / Bulk Corporate Order</option>
                  <option value="Existing Order Status">Existing Order Status</option>
                  <option value="General Question">General Inquiry</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-stone-700 mb-1">
                  Your Message <span className="text-red-500">*</span>
                </label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us what you'd like to create, wall dimensions, or questions..."
                  rows={4}
                  required
                  className="w-full bg-[#FAF8F5] border border-stone-300 rounded-xl px-4 py-3 text-sm text-stone-900 outline-none focus:border-[#E5A922] resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 bg-[#121212] hover:bg-stone-800 text-white py-4 rounded-xl font-bold text-xs sm:text-sm shadow-md transition-all active:scale-[0.99]"
              >
                <Send className="w-4 h-4 text-[#E5A922]" />
                <span>Send Inquiry to Studio</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
