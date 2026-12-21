// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { createServerFn } from '@tanstack/react-start'

export const getInfraStatus = createServerFn({ method: 'GET' }).handler(async () => {
  const { infraStatus } = await import('../server/infra.server')
  return infraStatus()
})
