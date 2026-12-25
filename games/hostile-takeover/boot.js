import { LocalProvider } from './provider.js'
import { boot } from './app.js'

// The local release has no multiplayer configuration or network dependency.
// An authenticated lobby can instead inject a SupabaseProvider and a world ID.
boot(new LocalProvider())
