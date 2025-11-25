import Link from "next/link";
import { Facebook, Instagram, LineChart } from "lucide-react"; // สมมติใช้ icon แทน Line

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-200 py-12 border-t border-slate-800">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Brand Column */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-white">เสื้อแท้.com</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              โรงงานผลิตเสื้อยืดครบวงจร มาตรฐานส่งออก 
              เรามุ่งมั่นส่งมอบสินค้าคุณภาพดีที่สุดในราคาส่งที่คุ้มค่าสำหรับธุรกิจของคุณ
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-white">เมนู</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/" className="hover:text-white transition-colors">หน้าแรก</Link></li>
              <li><Link href="/products" className="hover:text-white transition-colors">สินค้าและราคา</Link></li>
              <li><Link href="/blog" className="hover:text-white transition-colors">บทความ</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">ติดต่อเรา</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-white">ติดต่อเรา</h4>
            <div className="space-y-2 text-sm text-slate-400">
              <p>บริษัท เสื้อแท้ แมนูแฟคเจอริ่ง จำกัด</p>
              <p>123 นิคมอุตสาหกรรมบางชัน เขตมีนบุรี กทม. 10510</p>
              <p>โทร: 02-XXX-XXXX, 081-XXX-XXXX</p>
              <p>Email: sales@seuatae.com</p>
              <p className="pt-2 text-xs text-slate-500">เลขประจำตัวผู้เสียภาษี: 01055XXXXXXXX</p>
            </div>
          </div>

          {/* Social / Admin */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-white">ติดตามเรา</h4>
            <div className="flex gap-4">
                {/* Dummy Social Icons */}
                <Link href="#" className="bg-slate-800 p-2 rounded-full hover:bg-slate-700"><Facebook size={20} /></Link>
                <Link href="#" className="bg-slate-800 p-2 rounded-full hover:bg-slate-700"><Instagram size={20} /></Link>
            </div>
            <div className="pt-8">
                 <Link href="/admin" className="text-xs text-slate-600 hover:text-slate-400 underline">
                    เข้าสู่ระบบแอดมิน
                 </Link>
            </div>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-slate-800 text-center text-xs text-slate-500">
          &copy; {new Date().getFullYear()} Seuatae.com All rights reserved.
        </div>
      </div>
    </footer>
  );
}
