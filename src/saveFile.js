// ファイルの渡し方。Web はダウンロード、iOS アプリは共有シート(WKWebView では a.download が使えない)
import { Capacitor } from '@capacitor/core'
import { Directory, Encoding, Filesystem } from '@capacitor/filesystem'
import { Share } from '@capacitor/share'

export async function saveCsv(fileName, csv) {
  if (Capacitor.isNativePlatform()) {
    const { uri } = await Filesystem.writeFile({
      path: fileName,
      data: csv,
      directory: Directory.Cache,
      encoding: Encoding.UTF8,
    })
    try {
      await Share.share({ files: [uri] })
    } catch (error) {
      // 共有シートを閉じただけのときは失敗として扱わない
      if (!/cancel/i.test(error?.message ?? '')) throw error
    }
    return
  }

  const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }))
  const a = document.createElement('a')
  a.href = url
  a.download = fileName
  a.click()
  URL.revokeObjectURL(url)
}
