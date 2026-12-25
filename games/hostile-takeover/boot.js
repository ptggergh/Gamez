import { LocalProvider } from './provider.js'
import { boot } from './app.js?v=4'

if(new URLSearchParams(location.search).get('mode')==='online'){
  import('./lobby.js?v=4').then(m=>m.showLobby()).catch(e=>{
    console.error(e)
    document.querySelector('#title').innerHTML='<div class="titlebar"><a class="button" href="./">← Main menu</a></div><div class="intro"><h1>Multiplayer unavailable</h1><p>Check your connection and try again.</p><a class="button" href="?mode=online">Try again</a></div>'
  })
}else boot(new LocalProvider())
