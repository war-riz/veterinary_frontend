import EmailVerification from "@/components/EmailVerification";
import { Suspense } from 'react'

const VerifyEmailPage = () => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <EmailVerification/>
    </Suspense>
  )
}

export default VerifyEmailPage