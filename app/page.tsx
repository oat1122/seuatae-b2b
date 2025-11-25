import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle, Factory, Timer, Coins, ArrowRight, ShieldCheck, Shirt } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      
      {/* 1. Hero Section */}
      <section className="relative bg-slate-50 py-20 md:py-32 overflow-hidden border-b">
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="max-w-4xl space-y-6">
            <Badge variant="secondary" className="text-blue-700 bg-blue-50 border-blue-100 px-3 py-1 flex items-center gap-1 w-fit">
              <Factory className="w-3 h-3" /> {/* ใช้ Icon แทน Emoji */}
              <span>โรงงานผลิตครบวงจร ไม่ผ่านนายหน้า</span>
            </Badge>
            
            {/* หัวข้อใช้ font-heading (Prompt) */}
            <h1 className="font-heading text-4xl md:text-6xl font-bold tracking-tight text-slate-900 leading-tight">
              รับผลิต <span className="text-blue-600">เสื้อยืด เสื้อโปโล เสื้อกีฬา</span>
              <br />
              <span className="text-slate-600 text-3xl md:text-5xl">ราคาส่งโรงงาน มาตรฐานแบรนด์ชั้นนำ</span>
            </h1>
            
            {/* เนื้อหาทั่วไปใช้ font-sans (Sarabun) */}
            <p className="text-lg text-slate-600 max-w-2xl leading-relaxed">
              ตอบโจทย์ทุกความต้องการ ทั้งงานสกรีน งานปัก และงานพิมพ์ Sublimation 
              ผลิตด่วน งานเร่ง ส่งงานตรงเวลา 100% ควบคุมคุณภาพทุกขั้นตอนโดยทีมงานมืออาชีพ
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button asChild size="lg" className="font-heading bg-slate-900 text-white hover:bg-slate-800 text-lg px-8 h-12">
                <Link href="/contact">ขอราคาประเมินฟรี</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="font-heading text-lg px-8 h-12 bg-white">
                <Link href="/products">ดูตัวอย่างผลงาน</Link>
              </Button>
            </div>
            
            {/* Trust Indicators */}
            <div className="pt-8 flex flex-wrap items-center gap-6 text-sm text-slate-500 font-medium">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-green-600" /> <span>ฟรี ค่าบล็อกสกรีน*</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-green-600" /> <span>ฟรี ขึ้นตัวอย่างจริง*</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-green-600" /> <span>เริ่มเพียง 30 ตัว</span>
              </div>
            </div>
          </div>
        </div>
        
        {/* Background Graphic */}
        <div className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-1/4 opacity-[0.03] pointer-events-none">
           <Factory size={600} />
        </div>
      </section>

      {/* 2. Features: 3 จุดเด่นหลัก */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl font-bold text-slate-900">ทำไมแบรนด์กว่า 500+ แห่งเลือกเรา</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* จุดเด่น 1 */}
            <Card className="border shadow-lg shadow-slate-100 hover:shadow-xl transition-shadow bg-slate-50/50">
              <CardContent className="pt-8 p-6 text-center space-y-4">
                <div className="mx-auto bg-blue-100 p-4 w-fit rounded-full text-blue-600">
                  <Coins size={40} strokeWidth={1.5} />
                </div>
                <h3 className="font-heading text-xl font-bold text-slate-900">ราคาโรงงานตัวจริง</h3>
                <p className="text-slate-600">
                  เราเป็นผู้ผลิตโดยตรง มีโรงงานทอผ้าและตัดเย็บเอง ไม่ผ่านคนกลาง 
                  ทำให้คุณได้ต้นทุนที่ต่ำกว่าท้องตลาด คุ้มค่าที่สุด
                </p>
              </CardContent>
            </Card>

             {/* จุดเด่น 2 */}
             <Card className="border shadow-lg shadow-slate-100 hover:shadow-xl transition-shadow bg-slate-50/50">
              <CardContent className="pt-8 p-6 text-center space-y-4">
                <div className="mx-auto bg-blue-100 p-4 w-fit rounded-full text-blue-600">
                  <ShieldCheck size={40} strokeWidth={1.5} />
                </div>
                <h3 className="font-heading text-xl font-bold text-slate-900">งานดี มีคุณภาพ</h3>
                <p className="text-slate-600">
                  QC ตรวจสอบคุณภาพ 100% ทุกตัว ฝีเข็มแน่น แพทเทิร์นสวย 
                  เนื้อผ้าเกรด A ไม่ย้วย ไม่หด สีไม่ตก รับประกันความพึงพอใจ
                </p>
              </CardContent>
            </Card>

             {/* จุดเด่น 3 */}
             <Card className="border shadow-lg shadow-slate-100 hover:shadow-xl transition-shadow bg-slate-50/50">
              <CardContent className="pt-8 p-6 text-center space-y-4">
                <div className="mx-auto bg-blue-100 p-4 w-fit rounded-full text-blue-600">
                  <Timer size={40} strokeWidth={1.5} />
                </div>
                <h3 className="font-heading text-xl font-bold text-slate-900">ส่งไว ตรงเวลา</h3>
                <p className="text-slate-600">
                  ระบบจัดการออเดอร์แม่นยำ แจ้งกำหนดส่งชัดเจน 
                  รองรับงานด่วน งานเร่ง พร้อมบริการจัดส่งทั่วประเทศ
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* 3. Product Categories */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6">
            <div className="flex justify-between items-end mb-8">
                <div>
                    <h2 className="font-heading text-3xl font-bold text-slate-900">ประเภทสินค้าผลิตยอดนิยม</h2>
                    <p className="text-slate-500 mt-2">เลือกประเภทที่เหมาะกับธุรกิจของคุณ</p>
                </div>
                <Button variant="link" asChild className="hidden md:flex text-slate-900 font-heading">
                    <Link href="/products">ดูสินค้าทั้งหมด <ArrowRight className="ml-2 h-4 w-4"/></Link>
                </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Product 1 */}
                <Link href="/products" className="group block">
                    <div className="relative rounded-2xl overflow-hidden shadow-sm aspect-[4/3]">
                        <img 
                            src="https://placehold.jp/1e293b/ffffff/800x600.png?text=T-Shirt+Cotton" 
                            alt="เสื้อยืด" 
                            className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500" 
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
                            <div>
                                <h3 className="font-heading text-2xl font-bold text-white">เสื้อยืด (T-Shirt)</h3>
                                <p className="text-slate-200 text-sm mt-1 font-light">Cotton 100%, CVC, TC สกรีนคมชัด</p>
                            </div>
                        </div>
                    </div>
                </Link>

                {/* Product 2 */}
                <Link href="/products" className="group block">
                    <div className="relative rounded-2xl overflow-hidden shadow-sm aspect-[4/3]">
                        <img 
                            src="https://placehold.jp/1e293b/ffffff/800x600.png?text=Polo+Shirt" 
                            alt="เสื้อโปโล" 
                            className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500" 
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
                            <div>
                                <h3 className="font-heading text-2xl font-bold text-white">เสื้อโปโล (Polo)</h3>
                                <p className="text-slate-200 text-sm mt-1 font-light">อยู่ทรง ไม่ยับง่าย เหมาะทำยูนิฟอร์ม</p>
                            </div>
                        </div>
                    </div>
                </Link>

                {/* Product 3 */}
                <Link href="/products" className="group block">
                    <div className="relative rounded-2xl overflow-hidden shadow-sm aspect-[4/3]">
                        <img 
                            src="https://placehold.jp/1e293b/ffffff/800x600.png?text=Sport+Shirt" 
                            alt="เสื้อกีฬา" 
                            className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500" 
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
                            <div>
                                <h3 className="font-heading text-2xl font-bold text-white">เสื้อกีฬา (Sportswear)</h3>
                                <p className="text-slate-200 text-sm mt-1 font-light">ผ้า Micro Dry ระบายอากาศ พิมพ์ลายเต็มตัว</p>
                            </div>
                        </div>
                    </div>
                </Link>
            </div>
        </div>
      </section>

      {/* 4. CTA Section */}
      <section className="py-24 bg-slate-900 text-center">
        <div className="container mx-auto px-4 max-w-2xl">
            <h2 className="font-heading text-3xl font-bold text-white mb-4">เริ่มต้นผลิตเสื้อแบรนด์ของคุณวันนี้</h2>
            <p className="text-slate-400 mb-8 text-lg">
               ปรึกษาฟรี ไม่มีค่าใช้จ่าย พร้อมรับราคาพิเศษสำหรับออเดอร์แรก
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Button asChild size="lg" className="font-heading bg-white text-slate-900 hover:bg-slate-100 px-8 text-lg">
                    <Link href="/contact">สอบถามราคา</Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="font-heading px-8 text-lg border-slate-600 text-slate-200 hover:bg-slate-800 hover:text-white">
                    <Link href="/products">ดูรายละเอียดผ้า</Link>
                </Button>
            </div>
        </div>
      </section>

    </div>
  );
}
