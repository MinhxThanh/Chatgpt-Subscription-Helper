import React, { useState, useEffect } from 'react';
import Panel from './Panel';

export default function App() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function handleClickOutside(e) {
      if (visible) {
        const panel = document.querySelector('.plus-panel');
        const fab = document.getElementById('plus-fab-btn');
        if (panel && !panel.contains(e.target) && fab && !fab.contains(e.target)) {
          setVisible(false);
        }
      }
    }
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [visible]);

  return (
    <>
      <div id="plus-fab-btn" className="plus-fab" onClick={e => { e.stopPropagation(); setVisible(v => !v); }}>
        <svg viewBox="0 0 24 24">
          <path d="M12 8c-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4-1.79-4-4-4zm8.94 3A8.994 8.994 0 0 0 13 3.06V1h-2v2.06A8.994 8.994 0 0 0 3.06 11H1v2h2.06A8.994 8.994 0 0 0 11 20.94V23h2v-2.06A8.994 8.994 0 0 0 20.94 13H23v-2h-2.06zM12 19c-3.87 0-7-3.13-7-7s3.13-7 7-7 7 3.13 7 7-3.87 7-7 7z"/>
        </svg>
      </div>
      {visible && <Panel onClose={() => setVisible(false)} />}
    </>
  );
}
