import React from 'react'

export default function AuthModal({open,onClose}:{open:boolean,onClose:()=>void}){
  if(!open) return null
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-lg p-6">
        <h3 className="text-xl font-semibold mb-2">ورود / ثبت‌نام</h3>
        <p className="text-sm text-gray-600 mb-4">وارد شوید یا ثبت‌نام کنید تا به امکانات SKY SMART دسترسی پیدا کنید.</p>
        <div className="flex gap-2">
          <button className="flex-1 px-4 py-2 bg-primary text-white rounded">ورود</button>
          <button className="flex-1 px-4 py-2 border rounded" onClick={onClose}>انصراف</button>
        </div>
      </div>
    </div>
  )
}
