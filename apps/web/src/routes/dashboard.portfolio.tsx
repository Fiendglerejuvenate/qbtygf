// free signals: https://194-242-56-10.sslip.io/m/gh
import { createFileRoute } from '@tanstack/react-router'
import { PortfolioPage } from '../features/workspace/PortfolioPage'
// No loader: the trades live in the client workspace (AppProvider, guests in localStorage);
// the page calls getPortfolioView(trades) itself and shows a skeleton meanwhile.
export const Route = createFileRoute('/dashboard/portfolio')({
  head: () => ({ meta: [{ title: 'Danh mục · VietLens' }] }),
  component: PortfolioPage,
})
