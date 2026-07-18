import { promises as fs } from 'node:fs'
import path from 'node:path'

const distDir = path.resolve(process.cwd(), 'dist')
const assetsDir = path.join(distDir, 'assets')
const publicDir = path.resolve(process.cwd(), 'public')

const assetFiles = await fs.readdir(assetsDir)
const mainJs = assetFiles.find((file) => /^main-.*\.js$/.test(file))
const mainCss = assetFiles.find((file) => /^main-.*\.css$/.test(file))

if (!mainJs) {
  throw new Error('Cannot find dist/assets/main-*.js for local entry generation.')
}

const mainJsPath = path.join(assetsDir, mainJs)
const mainJsSource = await fs.readFile(mainJsPath, 'utf8')
const nuoMaskGlb = await fs.readFile(path.join(publicDir, 'nuo-mask.glb'))
const embeddedGlbUrl = `data:model/gltf-binary;base64,${nuoMaskGlb.toString('base64')}`
const localMainJs = `globalThis.__NUO_MASK_GLB_DATA_URL__=${JSON.stringify(embeddedGlbUrl)};\n${mainJsSource}`
  .replace(/""\+new URL\("([^"]+)",import\.meta\.url\)\.href/g, (_, file) => JSON.stringify(`./assets/${file}`))
  .replace(/new URL\("([^"]+)",import\.meta\.url\)\.href/g, (_, file) => JSON.stringify(`./assets/${file}`))

await fs.writeFile(path.join(assetsDir, 'local-main.js'), localMainJs, 'utf8')

const html = `<!doctype html>
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, minimum-scale=1.0, user-scalable=no" />
    <title>傩戏 · 千面神灵的召唤</title>
    <link rel="icon" href="./favicon.svg" />
    ${mainCss ? `<link rel="stylesheet" href="./assets/${mainCss}" />` : ''}
    <script>
      (function () {
        function post(hypothesisId, msg, data) {
          fetch('http://127.0.0.1:7777/event', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              sessionId: 'local-html-blank',
              runId: 'post-fix',
              hypothesisId: hypothesisId,
              location: 'dist/local.html',
              msg: '[DEBUG] ' + msg,
              data: data || {},
              ts: Date.now()
            })
          }).catch(function () {});
        }

        post('B', 'local html start', {
          href: window.location.href,
          pathname: window.location.pathname,
          protocol: window.location.protocol
        });

        window.addEventListener('error', function (event) {
          var target = event.target;
          var isResourceError = target && target !== window;
          post(isResourceError ? 'B' : 'A', isResourceError ? 'local resource load error' : 'local runtime error', {
            message: event.message || '',
            filename: event.filename || '',
            lineno: event.lineno || 0,
            colno: event.colno || 0,
            tagName: target && target.tagName ? target.tagName : '',
            source: target && (target.src || target.href) ? (target.src || target.href) : ''
          });
        }, true);

        window.addEventListener('unhandledrejection', function (event) {
          var reason = event.reason;
          post('A', 'local unhandled rejection', {
            reason: reason && reason.message ? reason.message : String(reason)
          });
        });

        document.addEventListener('DOMContentLoaded', function () {
          var app = document.getElementById('app');
          post('D', 'local dom content loaded', {
            hasApp: !!app,
            appChildCount: app ? app.childElementCount : -1
          });
        });

        window.addEventListener('load', function () {
          var app = document.getElementById('app');
          post('D', 'local window loaded', {
            hasApp: !!app,
            appChildCount: app ? app.childElementCount : -1,
            appTextLength: app && app.textContent ? app.textContent.length : 0
          });
        });
      })();
    </script>
  </head>
  <body>
    <div id="app"></div>
    <script src="./assets/local-main.js"></script>
  </body>
</html>
`

await fs.writeFile(path.join(distDir, 'local.html'), html, 'utf8')
