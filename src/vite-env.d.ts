/// <reference types="vite/client" />

interface Window {
  __wasBgmPausedByMedia?: boolean;
  globalBgm: {
    audio: HTMLAudioElement;
    isPlaying: boolean;
    play: () => void;
    pause: () => void;
  };
}

declare module '*.vue' {
  import type { DefineComponent } from 'vue'

  const component: DefineComponent<Record<string, never>, Record<string, never>, any>
  export default component
}
