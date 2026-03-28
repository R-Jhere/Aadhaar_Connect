import React from 'react';

export default function AuthStepper({ currentStep = 1 }) {
  const steps = [
    { label: 'Auth', num: 1 },
    { label: 'Verify', num: 2 },
    { label: 'Consent', num: 3 },
    { label: 'Ready', num: 4 },
  ];

  // Progress width out of 100% calculation
  const progressWidth = `${((currentStep - 1) / (steps.length - 1)) * 100}%`;

  return (
    <div className="w-full max-w-xl mx-auto mb-16">
      <div className="flex items-center justify-between relative px-2">
        {/* Background track */}
        <div className="absolute top-1/2 left-0 w-full h-0.5 bg-surface-container-high -translate-y-1/2 z-0"></div>
        {/* Fill track */}
        <div 
          className="absolute top-1/2 left-0 h-0.5 bg-primary -translate-y-1/2 z-0 transition-all duration-500 ease-in-out"
          style={{ width: progressWidth }}
        ></div>
        
        {steps.map((step) => {
          const isCompleted = step.num < currentStep;
          const isCurrent = step.num === currentStep;
          
          return (
            <div key={step.num} className="relative z-10 flex flex-col items-center">
              <div 
                className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs transition-colors duration-300 ${
                  isCompleted 
                    ? 'bg-primary text-on-primary' 
                    : isCurrent 
                      ? 'bg-primary text-on-primary ring-4 ring-primary/20' 
                      : 'bg-surface-container-highest border border-outline-variant/10 text-on-surface-variant'
                }`}
              >
                {step.num}
              </div>
              <span 
                className={`absolute -bottom-6 text-[10px] uppercase tracking-widest font-bold whitespace-nowrap transition-colors duration-300 ${
                  isCurrent || isCompleted ? 'text-primary' : 'text-on-surface-variant'
                }`}
              >
                {step.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
