import Link from 'next/link'
import Navbar from '../../components/Navbar'

export default function Home(){
  return (
    <div className="min-h-screen welcome-hero flex items-center justify-center text-white p-6">
      <div className="max-w-4xl w-full flex flex-col md:flex-row items-center gap-8">
        <div className="flex-1">
          <h1 className="text-4xl font-bold mb-4">سلام عزیزانم، به SKY SMART خوش آمدید</h1>
          <p className="mb-6 text-lg">این اپلیکیشن هوش مصنوعی توسط سکینه جهانبخش با عشق برای شما طراحی و ساخته شده است تا یادگیری را به تجربه‌ای جذاب، هوشمند و لذت‌بخش تبدیل کند.</p>
          <div className="flex gap-3">
            <Link href="/auth"><a className="px-4 py-2 bg-gold text-black rounded-md">شروع کنید</a></Link>
            <Link href="/student/dashboard"><a className="px-4 py-2 border border-white rounded-md">نمایش دموی دانش‌آموز</a></Link>
          </div>
        </div>
        <div className="flex-1">
          <div className="w-full h-64 card-glass rounded-xl flex items-center justify-center">
            <div className="text-center">
              <div className="text-2xl font-semibold">[لوگوی 3D اینجا]</div>
              <div className="text-sm mt-2 opacity-80">انیمیشن، افکت ذرات و صدای خوش‌آمدگویی</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
