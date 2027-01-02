import { mount } from 'svelte'
import './app.css'
import App from './App.svelte'
import { initStorage } from './storage.js'

const target = document.getElementById('app')

initStorage().then(
  () => mount(App, { target }),
  (error) => {
    // 読めないまま画面を出すと、空の記録で上書きしてしまう
    console.error('保存した記録の読み込みに失敗:', error)
    target.textContent = '保存した記録を読み込めませんでした。アプリを開き直してください。'
  }
)
