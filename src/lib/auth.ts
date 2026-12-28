import { betterAuth } from 'better-auth'
import { drizzleAdapter } from 'better-auth/adapters/drizzle'
import { drizzle } from 'drizzle-orm/node-postgres'
import { Pool } from 'pg'
import * as schema from '../db/schemas/auth-schema'

const db = drizzle(new Pool({ connectionString: process.env.DATABASE_URL }), {
  schema,
})

export const auth = betterAuth({
  database: drizzleAdapter(db, { provider: 'pg', schema }),
  baseURL:
    process.env.BETTER_AUTH_URL?.trim() ||
    (process.env.NODE_ENV === 'development' ? 'http://localhost:3000' : undefined),
  emailAndPassword: { enabled: true },
})
