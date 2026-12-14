"use client";

import React from "react";
import "./star-wars-toggle-switch.css";

export interface StarWarsSwitchProps {
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  size?: number;
  ariaLabel?: string;
  title?: string;
  className?: string;
}

export function Switch({
  checked,
  onChange,
  size = 16,
  ariaLabel = "Toggle theme",
  title,
  className = "",
}: StarWarsSwitchProps) {
  return (
    <label
      className={`bb8-toggle ${className}`.trim()}
      style={{ "--toggle-size": `${size}px` } as React.CSSProperties}
      title={title}
    >
      <input
        className="bb8-toggle__checkbox"
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange?.(e.target.checked)}
        aria-label={ariaLabel}
      />
      <div className="bb8-toggle__container">
        <div className="bb8-toggle__scenery">
          <div className="bb8-toggle__star" />
          <div className="bb8-toggle__star" />
          <div className="bb8-toggle__star" />
          <div className="bb8-toggle__star" />
          <div className="bb8-toggle__star" />
          <div className="bb8-toggle__star" />
          <div className="bb8-toggle__star" />
          <div className="tatto-1" />
          <div className="tatto-2" />
          <div className="gomrassen" />
          <div className="hermes" />
          <div className="chenini" />
          <div className="bb8-toggle__cloud" />
          <div className="bb8-toggle__cloud" />
          <div className="bb8-toggle__cloud" />
        </div>
        <div className="bb8">
          <div className="bb8__head-container">
            <div className="bb8__antenna" />
            <div className="bb8__antenna" />
            <div className="bb8__head" />
          </div>
          <div className="bb8__body" />
        </div>
        <div className="artificial__hidden">
          <div className="bb8__shadow" />
        </div>
      </div>
    </label>
  );
}

export default Switch;
