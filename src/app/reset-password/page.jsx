import ForgotPassword from '@/components/ResetPassword';
import { Suspense } from 'react'

const ResetPassword = () => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ForgotPassword/>
    </Suspense>
  )
}


export default ResetPassword