import ForgotPassword from '@/components/ForgotPassword';
import { Suspense } from 'react'

const ForgotPasswordPage = () => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ForgotPassword/>
    </Suspense>
  )
}


export default ForgotPasswordPage