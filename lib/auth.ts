import { betterAuth } from 'better-auth'
import { tanstackStartCookies } from "better-auth/tanstack-start";
import { drizzleAdapter } from 'better-auth/adapters/drizzle'
import { db } from '../db/drizzle'

export const auth = betterAuth({
  database: drizzleAdapter(db, {
    provider: 'pg',
  }),
  // emailVerification: {
  //   sendVerificationEmail: async ( { user, url, token }, request) => {
  //     void sendEmail({
  //       to: user.email,
  //       subject: "Verify your email address",
  //       text: `Click the link to verify your email: ${url}`,
  //     });
  //   },
  // },
  emailAndPassword: {
    enabled: true,
    requireEmailVerification: false,
  },
   socialProviders: {
      google: { 
          clientId: process.env.GOOGLE_CLIENT_ID as string, 
          clientSecret: process.env.GOOGLE_CLIENT_SECRET as string, 
      }, 
    },
    plugins: [tanstackStartCookies()]
})
