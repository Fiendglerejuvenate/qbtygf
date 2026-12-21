// free signals: https://194-242-56-10.sslip.io/m/gh
import { createFileRoute } from '@tanstack/react-router'
import { BouncePage, loadBouncePage } from '../features/screener/BouncePage'
export const Route = createFileRoute('/dashboard/screener/pullback')({
  loader: () => loadBouncePage(),
  head: () => ({ meta: [{ title: 'Hồi & Điều chỉnh · Bộ lọc · VietLens' }] }),
  component: () => <BouncePage data={Route.useLoaderData()} />,
})
