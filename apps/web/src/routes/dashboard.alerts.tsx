// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { createFileRoute } from '@tanstack/react-router'
import { AlertsPage } from '../features/alerts/AlertsPage'
import { getAlertsPage } from '../features/alerts/api'
export const Route = createFileRoute('/dashboard/alerts')({
  loader: () => getAlertsPage(),
  head: () => ({ meta: [{ title: 'Cảnh báo · VietLens' }] }),
  component: () => <AlertsPage data={Route.useLoaderData()} />,
})
