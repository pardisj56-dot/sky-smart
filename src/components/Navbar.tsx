import Link from 'next/link'

export default function Navbar(){
  return (
    <nav className="w-full bg-white/40 backdrop-blur-md px-4 py-3 rounded-lg flex items-center justify-between">
      <div className="flex items-center gap-4">
        <div className="text-xl font-bold">SKY SMART</div>
        <div className="hidden md:flex gap-2">
          <Link href="#"><a className="px-3 py-1 rounded hover:bg-gray-100">خانه</a></Link>
          <Link href="#"><a className="px-3 py-1 rounded hover:bg-gray-100">کلاس‌ها</a></Link>
          <Link href="#"><a className="px-3 py-1 rounded hover:bg-gray-100">گروه‌ها</a></Link>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <button className="px-3 py-1 border rounded">اعلان‌ها</button>
        <button className="px-3 py-1 bg-primary text-white rounded">پروفایل</button>
      </div>
    </nav>
  )
}
