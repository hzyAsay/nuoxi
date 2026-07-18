import { defineConfig, Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import vue from '@vitejs/plugin-vue'
import path from 'path'
import { transformSync } from 'esbuild'

const viteClientStubCode = `
const sheetsMap = new Map();
export const createHotContext = () => ({
  accept: () => {},
  prune: () => {},
  dispose: () => {},
  invalidate: () => {},
  on: () => {},
  send: () => {}
});
export const updateStyle = (id, content) => {
  let style = sheetsMap.get(id);
  if (!style) {
    style = document.createElement('style');
    style.setAttribute('type', 'text/css');
    style.setAttribute('data-vite-dev-id', id);
    document.head.appendChild(style);
    sheetsMap.set(id, style);
  }
  if (style.textContent !== content) {
    style.textContent = content;
  }
};
export const removeStyle = (id) => {
  const style = sheetsMap.get(id) || document.querySelector(\`style[data-vite-dev-id="\${id}"]\`);
  if (style) {
    style.remove();
    sheetsMap.delete(id);
  }
};
export const injectQuery = (url) => url;
export const setupWebSocket = () => {};

if (!window.__vite_plugin_react_preamble_installed__) {
  window.__vite_plugin_react_preamble_installed__ = true;
}
`

const reactPreambleCode = `
<script type="module">
import RefreshRuntime from "/@react-refresh";
RefreshRuntime.injectIntoGlobalHook(window);
window.$RefreshReg$ = () => {};
window.$RefreshSig$ = () => (type) => type;
window.__vite_plugin_react_preamble_installed__ = true;
</script>
`

const reactRefreshStubCode = `
export const injectIntoGlobalHook = () => {};
export const getRefreshReg = () => () => {};
export const createSignatureFunctionForTransform = () => (type) => type;
export const registerExportsForReactRefresh = () => {};
export const validateRefreshBoundaryAndEnqueueUpdate = () => undefined;
export const __hmr_import = (modulePath) => import(/* @vite-ignore */ modulePath);
export default {
  injectIntoGlobalHook,
  getRefreshReg,
  createSignatureFunctionForTransform,
  registerExportsForReactRefresh,
  validateRefreshBoundaryAndEnqueueUpdate,
  __hmr_import
};
`

// 1. 从 HTML 中移除 Vite 注入的 /@vite/client 脚本
const removeViteClient = (): Plugin => ({
  name: 'remove-vite-client',
  apply: 'serve',
  transformIndexHtml: {
    order: 'post',
    handler(html) {
      let nextHtml = html
        .replace(/<script type="module" src="\/@vite\/client"><\/script>/g, '')
        .replace(/<script type="module">import RefreshRuntime from "\/@@react-refresh"[\s\S]*?<\/script>/g, '')
        .replace(/<script type="module">import \{ injectIntoGlobalHook \} from "\/@@react-refresh"[\s\S]*?<\/script>/g, '')
        .replace(/<script type="module">import \{ injectIntoGlobalHook \} from "\/@react-refresh"[\s\S]*?<\/script>/g, '');
      if (!nextHtml.includes('__vite_plugin_react_preamble_installed__')) {
        nextHtml = nextHtml.replace('</head>', `${reactPreambleCode}</head>`)
      }
      return nextHtml
    }
  }
});

// 2. 提供空实现的 /@vite/client 存根
const viteClientStub = (): Plugin => ({
  name: 'vite-client-stub',
  apply: 'serve',
  enforce: 'pre',
  configureServer(server) {
    server.middlewares.use((req, res, next) => {
      if (req.url?.startsWith('/@vite/client')) {
        res.statusCode = 200
        res.setHeader('Content-Type', 'application/javascript')
        res.end(viteClientStubCode)
        return
      }
      if (req.url?.startsWith('/@react-refresh')) {
        res.statusCode = 200
        res.setHeader('Content-Type', 'application/javascript')
        res.end(reactRefreshStubCode)
        return
      }
      next()
    })
  },
  load(id) {
    if (id.includes('vite/client')) {
      return viteClientStubCode
    }
    if (id.includes('react-refresh')) {
      return reactRefreshStubCode
    }
    return null
  }
});

// 3. 将预构建依赖中的 ?. 转为兼容的三元表达式
const transpileOptionalChaining = (): Plugin => ({
  name: 'transpile-optional-chaining',
  enforce: 'pre',
  transform(code, id) {
    const isDependencyModule =
      id.includes('/node_modules/') ||
      id.includes('\\node_modules\\') ||
      id.includes('/.vite/') ||
      id.includes('\\.vite\\')

    if (!isDependencyModule) {
      return null
    }

    // 忽略 Vue SFC 的 query params（带有 ?vue 的），避免将它们送入 esbuild 的不恰当 loader 导致 JSON parse 错误
    if (id.includes('?vue')) {
      return null;
    }
    if (code.includes('?.')) {
      try {
        const result = transformSync(code, {
          target: 'es2015',
          loader: id.endsWith('.tsx') ? 'tsx' : id.endsWith('.ts') ? 'ts' : 'js',
        });
        return {
          code: result.code,
          map: result.map
        };
      } catch (e) {
        return null;
      }
    }
    return null;
  }
});

export default defineConfig({
  base: './',
  plugins: [
    removeViteClient(),
    viteClientStub(),
    transpileOptionalChaining(),
    react(),
    vue()
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 5000,
    host: true,
  },
  assetsInclude: ['**/*.glb'],
  build: {
    target: 'es2015',
  },
  esbuild: {
    target: 'es2020'
  }
})
