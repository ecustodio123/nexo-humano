import React from 'react'
import { renderToString } from 'react-dom/server'
import { defineConfig } from 'vite'
import App from './src/App.jsx'

const renderYear = new Date().getFullYear()

export default defineConfig({
  define: { __BUILD_YEAR__: JSON.stringify(renderYear) },
  plugins: [{
    name: 'render-landing',
    apply: 'build',
    transformIndexHtml(html) {
      const app = renderToString(React.createElement(App, { renderYear }))
      return html.replace('<div id="root"></div>', () => `<div id="root">${app}</div>`)
    },
  }],
})
