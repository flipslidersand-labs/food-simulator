import { afterEach, beforeEach, expect, test, vi } from 'vitest'

const env = vi.hoisted(() => ({ native: true }))

vi.mock('@capacitor/core', () => ({ Capacitor: { isNativePlatform: () => env.native } }))
vi.mock('@capacitor/filesystem', () => ({
  Directory: { Cache: 'CACHE' },
  Encoding: { UTF8: 'utf8' },
  Filesystem: { writeFile: vi.fn(async () => ({ uri: 'file:///cache/a.csv' })) },
}))
vi.mock('@capacitor/share', () => ({ Share: { share: vi.fn() } }))

import { Share } from '@capacitor/share'
import { saveCsv } from './saveFile.js'

beforeEach(() => {
  env.native = true
  vi.clearAllMocks()
})
afterEach(() => vi.unstubAllGlobals())

test('アプリでは CSV を共有シートに渡す', async () => {
  await saveCsv('a.csv', '日付')
  expect(Share.share).toHaveBeenCalledWith({ files: ['file:///cache/a.csv'] })
})

test('共有シートを閉じただけなら失敗にせず、ほかの失敗は呼び出し元に伝える', async () => {
  Share.share.mockRejectedValueOnce(new Error('Share canceled'))
  await expect(saveCsv('a.csv', '')).resolves.toBeUndefined()
  Share.share.mockRejectedValueOnce(new Error('disk full'))
  await expect(saveCsv('a.csv', '')).rejects.toThrow('disk full')
})

test('ホーム画面から開いた Web 版では、CSV を共有シートに渡す。閉じただけなら失敗にしない', async () => {
  env.native = false
  const share = vi.fn().mockRejectedValue(new DOMException('', 'AbortError'))
  vi.stubGlobal('matchMedia', () => ({ matches: true }))
  vi.stubGlobal('navigator', { canShare: () => true, share })
  await expect(saveCsv('a.csv', '日付')).resolves.toBeUndefined()
  expect(share.mock.calls[0][0].files[0].name).toBe('a.csv')
})
