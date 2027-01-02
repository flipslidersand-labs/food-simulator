// ファイルの渡し方。Web はダウンロード、iOS アプリは共有シート(WKWebView では a.download が使えない)。
// ホーム画面から全画面で開いた Web 版も、ダウンロードの画面から戻れないことがあるので共有シートにする
import { Capacitor } from '@capacitor/core'
import { Directory, Encoding, Filesystem } from '@capacitor/filesystem'
import { Share } from '@capacitor/share'

const isStandalone = () => globalThis.matchMedia?.('(display-mode: standalone)').matches ?? false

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

  if (isStandalone()) {
    const files = [new File([csv], fileName, { type: 'text/csv' })]
    if (navigator.canShare?.({ files })) {
      try {
        await navigator.share({ files })
      } catch (error) {
        if (error?.name !== 'AbortError') throw error
      }
      return
    }
  }

  const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }))
  const a = document.createElement('a')
  a.href = url
  a.download = fileName
  a.click()
  URL.revokeObjectURL(url)
}
