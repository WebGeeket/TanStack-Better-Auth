import { createMiddleware } from '@tanstack/react-start'
import { auth } from '../lib/auth'
import { loggingMiddleware } from '../lib/middleware'


export const getCurrentUser = createMiddleware()
  .middleware([loggingMiddleware]).server(
    async({request}) => {
    const session = await auth.api.getSession({ headers: request.headers })
    return session?.user;
  })

 