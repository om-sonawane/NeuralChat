import React from 'react';

const SettingSlider = ({ 
  label, 
  description, 
  value, 
  onChange, 
  min = 0, 
  max = 100, 
  step = 1,
  unit = "",
  disabled = false,
  className = ""
}) => {
  return (
    <div className={`py-3 ${className}`}>
      <div className="flex items-center justify-between mb-3">
        <label className="text-sm font-medium text-card-foreground">
          {label}
        </label>
        <span className="text-sm text-accent font-medium">
          {value}{unit}
        </span>
      </div>
      {description && (
        <p className="text-xs text-muted-foreground mb-4 leading-relaxed">
          {description}
        </p>
      )}
      <div className="relative">
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(parseFloat(e?.target?.value))}
          disabled={disabled}
          className={`
            w-full h-2 bg-muted rounded-organic appearance-none cursor-pointer
            slider-thumb:appearance-none slider-thumb:w-5 slider-thumb:h-5
            slider-thumb:rounded-full slider-thumb:bg-accent slider-thumb:cursor-pointer
            slider-thumb:shadow-cosmic hover:slider-thumb:bg-accent/80
            disabled:opacity-50 disabled:cursor-not-allowed
            transition-all duration-200
          `}
          style={{
            background: `linear-gradient(to right, var(--color-accent) 0%, var(--color-accent) ${((value - min) / (max - min)) * 100}%, var(--color-muted) ${((value - min) / (max - min)) * 100}%, var(--color-muted) 100%)`
          }}
        />
      </div>
    </div>
  );
};

export default SettingSlider;