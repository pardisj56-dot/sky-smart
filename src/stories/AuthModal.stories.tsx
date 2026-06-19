import React from 'react'
import AuthModal from './components/AuthModal'

export default { title: 'Auth/Modal', component: AuthModal }
export const Open = () => <AuthModal open={true} onClose={()=>{}} />
