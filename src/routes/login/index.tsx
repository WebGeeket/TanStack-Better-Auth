import { createFileRoute, } from '@tanstack/react-router'
import { unAuthorizedRoute } from '../../../lib/middleware';
import { LoginForm } from '@/components/login-form'

export const Route = createFileRoute('/login/')({
  component: RouteComponent,
  server: {
    middleware: [unAuthorizedRoute]
  }
});

function RouteComponent() {
   return <main className='flex flex-col justify-center items-center pt-10'>
    <LoginForm />
    </main>
}
