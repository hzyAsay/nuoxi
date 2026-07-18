import { useEffect, useRef } from 'react';
import { createApp } from 'vue';
import RitualPage from './RitualPage.vue';

export default function RitualPageWrapper() {
  const containerRef = useRef<HTMLDivElement>(null);
  const appRef = useRef<any>(null);

  useEffect(() => {
    if (containerRef.current && !appRef.current) {
      appRef.current = createApp(RitualPage);
      appRef.current.mount(containerRef.current);
    }

    return () => {
      if (appRef.current) {
        appRef.current.unmount();
        appRef.current = null;
      }
    };
  }, []);

  return <div ref={containerRef} style={{ width: '100%', height: '100vh' }} />;
}
