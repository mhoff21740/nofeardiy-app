import { defineConfig } from 'vite'

// The site will live at https://<account>.github.io/nofeardiy/, so every
// file address must start with /nofeardiy/. If the app is renamed, change
// this together with the GitHub repository name.
export default defineConfig({
  base: '/nofeardiy-app/',
})
