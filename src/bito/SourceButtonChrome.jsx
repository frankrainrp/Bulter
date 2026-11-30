import { useEffect, useState } from 'react';
import { sourceButtonChromeGeometry } from './sourceButtonGeometry.js';
import './sourceButton.css';

const corners = ['tl', 'tr', 'bl', 'br'];

export function SourceButtonChrome({
  width,
  height,
  inset,
  visualMinHeight,
  focused,
  pressed,
  selected,
  tab = false,
  children,
}) {
  const [stage, setStage] = useState('idle');

  useEffect(() => {
    if (selected) {
      setStage('focused');
      return;
    }
    if (focused) {
      setStage('acquiring');
      const timer = setTimeout(() => setStage('focused'), 680);
      return () => clearTimeout(timer);
    }
    setStage((previous) => (previous === 'idle' ? 'idle' : 'unfocusing'));
    const timer = setTimeout(() => setStage('idle'), 320);
    return () => clearTimeout(timer);
  }, [focused, selected]);

  const {
    bodyHeight,
    cornerLength,
    cornerStroke,
    cornerTravel,
    pressTravel,
  } = sourceButtonChromeGeometry(width, height, inset, visualMinHeight, tab);

  const metrics = {
    '--corner-stroke': `${cornerStroke}px`,
    '--corner-travel': `${cornerTravel}px`,
    '--corner-press': `${pressTravel}px`,
  };

  const hasFocus = selected || focused;
  const stageClasses = [
    hasFocus && 'is-focused',
    focused && !selected && stage === 'acquiring' && 'is-acquiring',
    !hasFocus && stage === 'unfocusing' && 'is-unfocusing',
    pressed && 'is-pressed',
  ]
    .filter(Boolean)
    .join(' ');

  function label(variant, content) {
    return <span className={`dui-source-button__label ${variant}`}>{content}</span>;
  }

  return (
    <span
      className={`dui-source-button butler-source-button ${tab ? 'butler-tab-button' : ''} ${stageClasses}`}
      style={metrics}
      aria-hidden="true"
    >
      {corners.map((corner) => (
        <span
          key={corner}
          className={`dui-source-button__corner ${corner}`}
          style={{ width: cornerLength, height: cornerLength }}
        />
      ))}
      <span
        className="dui-source-button__body"
        style={{
          top: '50%',
          bottom: 'auto',
          height: bodyHeight,
          left: inset,
          right: inset,
          transform: 'translateY(-50%)',
        }}
      >
        <span className="dui-source-button__aurora-stage" aria-hidden="true">
          <span className="dui-aurora-orb orb-1" />
          <span className="dui-aurora-orb orb-2" />
          <span className="dui-aurora-orb orb-3" />
          <span className="dui-aurora-orb orb-4" />
          <span className="dui-aurora-sweep" />
        </span>
        <span className="dui-source-button__press" />
        {label('normal', children(false))}
        {label('focus', children(true))}
        {label('press', children(true))}
      </span>
    </span>
  );
}
