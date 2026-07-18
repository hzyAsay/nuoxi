import React from 'react'
import ReactDOM from 'react-dom/client'
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom'
import { createApp, App as VueApp } from 'vue'
import HomePage from './views/HomePage'
import RitualPage from './views/RitualPage.vue'
import MaskGallery from './views/MaskGallery.vue'
import TimelinePage from './views/TimelinePage.vue'
import './styles/global.css'
import './index.css'

const publicAsset = (file: string) => `${import.meta.env.BASE_URL}${file.replace(/^\/+/, '')}`

// #region debug-point A:main-entry
const reportDebug = (hypothesisId: string, msg: string, data: Record<string, unknown> = {}) => {
  fetch('http://127.0.0.1:7777/event', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      sessionId: 'local-html-blank',
      runId: 'pre-fix',
      hypothesisId,
      location: 'src/main.tsx',
      msg: `[DEBUG] ${msg}`,
      data,
      ts: Date.now(),
    }),
  }).catch(() => {})
}

reportDebug('A', 'main entry start', {
  href: window.location.href,
  hash: window.location.hash,
  baseUrl: import.meta.env.BASE_URL,
})

window.addEventListener('error', (event) => {
  reportDebug('A', 'window error inside main', {
    message: event.message,
    filename: event.filename,
    lineno: event.lineno,
    colno: event.colno,
  })
})

window.addEventListener('unhandledrejection', (event) => {
  reportDebug('A', 'unhandled rejection inside main', {
    reason: event.reason instanceof Error ? event.reason.message : String(event.reason),
  })
})
// #endregion

// === 全局背景音乐与控制 ===
const initGlobalBgm = () => {
  if (document.getElementById('global-bgm')) return;

  const audio = document.createElement('audio');
  audio.id = 'global-bgm';
  audio.src = publicAsset('bgm-ritual.mp3');
  audio.loop = false;
  audio.volume = 0.5;
  document.body.appendChild(audio);

  const btn = document.createElement('button');
  btn.id = 'global-bgm-btn';
  btn.innerHTML = '🔊';
  btn.style.cssText = `
    position: fixed;
    bottom: 20px;
    right: 20px;
    width: 40px;
    height: 40px;
    border-radius: 50%;
    background: rgba(10, 10, 15, 0.6);
    border: 1px solid rgba(200, 164, 78, 0.3);
    color: #d8b45a;
    font-size: 18px;
    cursor: pointer;
    z-index: 9999;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.3s;
  `;
  document.body.appendChild(btn);

  const syncBgmUi = () => {
    const isPlaying = !audio.paused && !audio.ended;
    if (window.globalBgm) {
      window.globalBgm.isPlaying = isPlaying;
    }
    btn.innerHTML = isPlaying ? '🔊' : '🔈';
    btn.setAttribute('aria-pressed', String(isPlaying));
    btn.title = isPlaying ? '关闭背景音乐' : '开启背景音乐';
  };

  // 我们需要暴露全局的方法供其他组件调用
  window.globalBgm = {
    audio,
    isPlaying: false,
    play: () => {
      return audio.play().then(() => {
        syncBgmUi();
      }).catch(() => {
        syncBgmUi();
      });
    },
    pause: () => {
      audio.pause();
      syncBgmUi();
    }
  };

  audio.addEventListener('play', syncBgmUi);
  audio.addEventListener('pause', syncBgmUi);
  audio.addEventListener('loadeddata', syncBgmUi);
  audio.addEventListener('error', syncBgmUi);

  // 监听循环并处理 2s 跳转
  audio.addEventListener('ended', () => {
    audio.currentTime = 2;
    window.globalBgm.play();
  });

  btn.addEventListener('click', (event) => {
    event.stopPropagation();
    if (!audio.paused && !audio.ended) {
      window.globalBgm.pause();
    } else {
      window.globalBgm.play();
    }
  });

  // 尝试在第一次点击页面时播放
  const tryAutoPlay = () => {
    if (!window.globalBgm.isPlaying) {
      window.globalBgm.play();
    }
    document.removeEventListener('click', tryAutoPlay);
  };
  document.addEventListener('click', tryAutoPlay);

  // 初始化尝试播放，为了保证自动播放我们尽量调用一下（虽然很多浏览器限制，但如果之前有交互就可以播了）
  syncBgmUi();
  window.globalBgm.play();
};

initGlobalBgm();

// === 路由与渲染逻辑 ===
let reactRoot: ReactDOM.Root | null = null;
let vueApp: VueApp | null = null;

const renderRoute = () => {
  let currentRoute = window.location.hash.replace(/^#/, '') || '/';
  const appContainer = document.getElementById('app')!;

  // 根路径是仪式页，保留 `/ritual` 作为兼容别名。
  if (currentRoute === '/' || currentRoute === '/ritual' || currentRoute === '/masks' || currentRoute === '/timeline') {
    // 卸载 React 应用
    if (reactRoot) {
      reactRoot.unmount();
      reactRoot = null;
    }
    
    // 如果 Vue 实例已存在且路由未变（或者我们希望 Vue 内部接管子路由），
    // 理论上可以不重新挂载，但为了简单起见，我们重新挂载
    if (vueApp) {
      vueApp.unmount();
      vueApp = null;
    }

    // 彻底清空内容，移除可能残留的 React 样式或 DOM
    appContainer.innerHTML = '';
    // 移除 body 上可能由 React 组件添加的 className
    document.body.className = '';
    
    const vueRoot = document.createElement('div');
    vueRoot.id = 'vue-ritual-root';
    appContainer.appendChild(vueRoot);
    
    let Component = RitualPage;
    if (currentRoute === '/masks') Component = MaskGallery;
    if (currentRoute === '/timeline') Component = TimelinePage;
    
    vueApp = createApp(Component);
    vueApp.mount(vueRoot);
  } else {
    // 卸载 Vue 应用
    if (vueApp) {
      vueApp.unmount();
      vueApp = null;
    }
    
    // 如果 React 实例不存在，则创建并挂载
    if (!reactRoot) {
      appContainer.innerHTML = '';
      reactRoot = ReactDOM.createRoot(appContainer);
      reactRoot.render(
        <React.StrictMode>
          <HashRouter>
            <Routes>
              <Route path="/home" element={<HomePage />} />
              <Route path="*" element={<Navigate to="/home" replace />} />
            </Routes>
          </HashRouter>
        </React.StrictMode>
      );
    }
    // 如果 React 实例已存在，React Router 会自动处理内部的 hash 变化
  }
};

window.addEventListener('hashchange', renderRoute);
renderRoute();
