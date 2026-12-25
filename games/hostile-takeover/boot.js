import { LocalProvider } from './provider.js'
import { boot } from './app.js'

if(new URLSearchParams(location.search).get('mode')==='online'){
  import('./lobby.js?v=3').then(m=>m.showLobby()).catch(e=>{
    document.querySelector('#title').textContent='Online connection unavailable. Return to the local game. '+e.message;
  })
}else boot(new LocalProvider())
