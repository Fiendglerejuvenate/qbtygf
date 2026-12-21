// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { createRouter } from '@tanstack/react-router'
import { routeTree } from './routeTree.gen'
export function getRouter() {
  return createRouter({ routeTree, scrollRestoration: true })
}
