import Navbar from '../../components/Navbar'
import DashboardWidget from '../../components/DashboardWidget'

export default function StudentDashboard(){
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-100 p-6">
      <Navbar />
      <main className="mt-6 max-w-6xl mx-auto">
        <h2 className="text-2xl font-semibold mb-4">داشبورد دانش‌آموز</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <DashboardWidget title="پیشرفت کلی" value="72%" />
          <DashboardWidget title="تکالیف فعال" value="3" />
          <DashboardWidget title="مسیر یادگیری" value="ریاضیات - سطح متوسط" />
        </div>

        <section className="mt-8">
          <h3 className="text-lg font-medium mb-2">وظایف روزانه</h3>
          <ul className="bg-white p-4 rounded-lg shadow-sm">
            <li className="py-2 border-b">حل تمرین فصل ۳ - ریاضی</li>
            <li className="py-2 border-b">مشاهده ویدیوی درس علوم</li>
            <li className="py-2">تمرین املا</li>
          </ul>
        </section>
      </main>
    </div>
  )
}
