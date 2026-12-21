// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { createFileRoute } from '@tanstack/react-router'
import { BoardPage } from '../features/board/BoardPage'
import { getBoard } from '../lib/live/api'
export const Route = createFileRoute('/dashboard/price-board')({
  loader: () => getBoard({ data: { basket: 'vn30' } }),
  head: () => ({ meta: [{ title: 'Bảng giá · VietLens' }] }),
  component: () => <BoardPage initial={Route.useLoaderData()} />,
})
