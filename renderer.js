const information = document.getElementById('info')
information.innerText = `
  本应用正在使用
  Chrome (v${versions.chrome()}),
  Node.js (v${versions.node()}),
  Electron (v${versions.electron()})
  count: ${versions.count}
`

const func = async () => {
  const response = await window.versions.ping()
  console.log('response: ', response) // 打印 'pong'
}

func()



document.getElementById('toggle-dark-mode').addEventListener('click', async () => {
  const isDarkMode = await window.darkMode.toggle()
  document.getElementById('theme-source').innerHTML = isDarkMode ? 'Dark' : 'Light'
})

document.getElementById('reset-to-system').addEventListener('click', async () => {
  await window.darkMode.system()
  document.getElementById('theme-source').innerHTML = 'System'
})