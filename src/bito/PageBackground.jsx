import { useEffect, useRef } from 'react';
import { mountAuroraPageBackground } from './vendor/background.js';
import './vendor/background.css';

export function PageBackground() {
  const host = useRef(null);
  useEffect(() => {
    if (host.current?.parentElement) mountAuroraPageBackground(host.current.parentElement);
  }, []);

  return <div ref={host} className="dui-background" data-testid="page-background" aria-hidden="true" />;
}
