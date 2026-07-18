import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import vue from '@vitejs/plugin-vue';
import path from 'path';
import { transformSync } from 'esbuild';
var viteClientStubCode = "\nconst sheetsMap = new Map();\nexport const createHotContext = () => ({\n  accept: () => {},\n  prune: () => {},\n  dispose: () => {},\n  invalidate: () => {},\n  on: () => {},\n  send: () => {}\n});\nexport const updateStyle = (id, content) => {\n  let style = sheetsMap.get(id);\n  if (!style) {\n    style = document.createElement('style');\n    style.setAttribute('type', 'text/css');\n    style.setAttribute('data-vite-dev-id', id);\n    document.head.appendChild(style);\n    sheetsMap.set(id, style);\n  }\n  if (style.textContent !== content) {\n    style.textContent = content;\n  }\n};\nexport const removeStyle = (id) => {\n  const style = sheetsMap.get(id) || document.querySelector(`style[data-vite-dev-id=\"${id}\"]`);\n  if (style) {\n    style.remove();\n    sheetsMap.delete(id);\n  }\n};\nexport const injectQuery = (url) => url;\nexport const setupWebSocket = () => {};\n\nif (!window.__vite_plugin_react_preamble_installed__) {\n  window.__vite_plugin_react_preamble_installed__ = true;\n}\n";
var reactPreambleCode = "\n<script type=\"module\">\nimport RefreshRuntime from \"/@react-refresh\";\nRefreshRuntime.injectIntoGlobalHook(window);\nwindow.$RefreshReg$ = () => {};\nwindow.$RefreshSig$ = () => (type) => type;\nwindow.__vite_plugin_react_preamble_installed__ = true;\n</script>\n";
var reactRefreshStubCode = "\nexport const injectIntoGlobalHook = () => {};\nexport const getRefreshReg = () => () => {};\nexport const createSignatureFunctionForTransform = () => (type) => type;\nexport const registerExportsForReactRefresh = () => {};\nexport const validateRefreshBoundaryAndEnqueueUpdate = () => undefined;\nexport const __hmr_import = (modulePath) => import(/* @vite-ignore */ modulePath);\nexport default {\n  injectIntoGlobalHook,\n  getRefreshReg,\n  createSignatureFunctionForTransform,\n  registerExportsForReactRefresh,\n  validateRefreshBoundaryAndEnqueueUpdate,\n  __hmr_import\n};\n";
// 1. 从 HTML 中移除 Vite 注入的 /@vite/client 脚本
var removeViteClient = function () { return ({
    name: 'remove-vite-client',
    apply: 'serve',
    transformIndexHtml: {
        order: 'post',
        handler: function (html) {
            var nextHtml = html
                .replace(/<script type="module" src="\/@vite\/client"><\/script>/g, '')
                .replace(/<script type="module">import RefreshRuntime from "\/@@react-refresh"[\s\S]*?<\/script>/g, '')
                .replace(/<script type="module">import \{ injectIntoGlobalHook \} from "\/@@react-refresh"[\s\S]*?<\/script>/g, '')
                .replace(/<script type="module">import \{ injectIntoGlobalHook \} from "\/@react-refresh"[\s\S]*?<\/script>/g, '');
            if (!nextHtml.includes('__vite_plugin_react_preamble_installed__')) {
                nextHtml = nextHtml.replace('</head>', "".concat(reactPreambleCode, "</head>"));
            }
            return nextHtml;
        }
    }
}); };
// 2. 提供空实现的 /@vite/client 存根
var viteClientStub = function () { return ({
    name: 'vite-client-stub',
    apply: 'serve',
    enforce: 'pre',
    configureServer: function (server) {
        server.middlewares.use(function (req, res, next) {
            var _a, _b;
            if ((_a = req.url) === null || _a === void 0 ? void 0 : _a.startsWith('/@vite/client')) {
                res.statusCode = 200;
                res.setHeader('Content-Type', 'application/javascript');
                res.end(viteClientStubCode);
                return;
            }
            if ((_b = req.url) === null || _b === void 0 ? void 0 : _b.startsWith('/@react-refresh')) {
                res.statusCode = 200;
                res.setHeader('Content-Type', 'application/javascript');
                res.end(reactRefreshStubCode);
                return;
            }
            next();
        });
    },
    load: function (id) {
        if (id.includes('vite/client')) {
            return viteClientStubCode;
        }
        if (id.includes('react-refresh')) {
            return reactRefreshStubCode;
        }
        return null;
    }
}); };
// 3. 将预构建依赖中的 ?. 转为兼容的三元表达式
var transpileOptionalChaining = function () { return ({
    name: 'transpile-optional-chaining',
    enforce: 'pre',
    transform: function (code, id) {
        var isDependencyModule = id.includes('/node_modules/') ||
            id.includes('\\node_modules\\') ||
            id.includes('/.vite/') ||
            id.includes('\\.vite\\');
        if (!isDependencyModule) {
            return null;
        }
        // 忽略 Vue SFC 的 query params（带有 ?vue 的），避免将它们送入 esbuild 的不恰当 loader 导致 JSON parse 错误
        if (id.includes('?vue')) {
            return null;
        }
        if (code.includes('?.')) {
            try {
                var result = transformSync(code, {
                    target: 'es2015',
                    loader: id.endsWith('.tsx') ? 'tsx' : id.endsWith('.ts') ? 'ts' : 'js',
                });
                return {
                    code: result.code,
                    map: result.map
                };
            }
            catch (e) {
                return null;
            }
        }
        return null;
    }
}); };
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
});
