// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { describe, expect, it } from 'vitest'
import { volBarWidth } from './Movers'

describe('volBarWidth', () => {
  it('volBarWidth scales volX against 2.5× and caps at 100', () => {
    expect(volBarWidth(1.3)).toBe(52)
    expect(volBarWidth(2.5)).toBe(100)
    expect(volBarWidth(4)).toBe(100)
    expect(volBarWidth(0)).toBe(0)
  })
})
