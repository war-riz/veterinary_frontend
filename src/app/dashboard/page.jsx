import DevelopmentDashboard from '@/components/Dashboard';
import { Suspense } from 'react'

const DevelopmentDashboardPage = () => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <DevelopmentDashboard/>
    </Suspense>
  )
}


export default DevelopmentDashboardPage