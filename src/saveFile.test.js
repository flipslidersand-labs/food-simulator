import { beforeEach, expect, test, vi } from 'vitest'

vi.mock('@capacitor/core', () => ({ Capacitor: { isNativePlatform: () => true } }))
vi.mock('@capacitor/filesystem', () => ({
  Directory: { Cache: 'CACHE' },
  Encoding: { UTF8: 'utf8' },
  Filesystem: { writeFile: vi.fn(async () => ({ uri: 'file:///cache/a.csv' })) },
}))
vi.mock('@capacitor/share', () => ({ Share: { share: vi.fn() } }))

import { Share } from '@capacitor/share'
import { saveCsv } from './saveFile.js'

beforeEach(() => vi.clearAllMocks())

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
