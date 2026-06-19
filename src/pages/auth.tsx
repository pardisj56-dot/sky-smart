import { useState } from 'react'
import AuthModal from '../components/AuthModal'

export default function AuthPage(){
  const [open,setOpen] = useState(true)
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <AuthModal open={open} onClose={()=>setOpen(false)} />
    </div>
  )
}
