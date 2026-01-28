import React from 'react'

const Footer = () => {
  return (
    <footer className="bg-linear-to-r from-indigo-900 to-pink-800 text-white mt-12">
      <div className="max-w-6xl mx-auto grid grid-cols-4 gap-8 px-8 py-10">
        <div>
          <h3 className="font-semibold mb-2">🤖 CYBER PHONE</h3>
          <p>We pride ourselves on our efficiency and hard work, but most of all our ability to source you the best quality and best value products and devices in the market.</p>
        </div>

        <div>
          <h3 className="font-semibold mb-2">BRANDS</h3>
          <ul className="space-y-1">
            <li><a className='underline' href="#">Iphone</a></li>
            <li><a className='underline' href="#">Samsung</a></li>
            <li><a className='underline' href="#">Xiaomi</a></li>
            <li><a className='underline' href="#">Oppo</a></li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold mb-2">USEFUL LINKS</h3>
          <ul className="space-y-1">
            <li><a className='underline' href="#">Pricing</a></li>
            <li><a className='underline' href="#">Settings</a></li>
            <li><a className='underline' href="#">Orders</a></li>
            <li><a className='underline' href="#">Help</a></li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold mb-2">CONTACT</h3>
          <p>🏠 TPHCM, VN</p>
          <p>📧 hanh@mail.com</p>
          <p>📱 +84 123 456</p>
        </div>
      </div>

      <div className="text-center py-4 border-t border-white/20">
        © 2026 Cyber Phone
      </div>
    </footer>
  );
};

export default Footer;
