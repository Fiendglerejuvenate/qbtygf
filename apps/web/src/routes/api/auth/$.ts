// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { createFileRoute } from '@tanstack/react-router'

const handle = async ({ request }: { request: Request }) =>
  (await import('../../../server/auth.server')).getAuth().handler(request)

export const Route = createFileRoute('/api/auth/$')({
  server: { handlers: { GET: handle, POST: handle } },
})
