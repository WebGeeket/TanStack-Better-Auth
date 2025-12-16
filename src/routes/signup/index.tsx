import { createFileRoute } from '@tanstack/react-router'
import { unAuthorizedRoute } from '../../../lib/middleware';
import { SignupForm } from '@/components/signup-form'

export const Route = createFileRoute('/signup/')({
  component: RouteComponent,
  server:{
    middleware:[unAuthorizedRoute]
  }
})

function RouteComponent() {
  return <main className='flex flex-col justify-center items-center pt-10'>
      <SignupForm />
    </main>
}
