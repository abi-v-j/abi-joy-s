import React, { useEffect, useState } from 'react';

interface GlitchTextProps {
  text: string;
  trigger?: boolean;
  scrambleSpeed?: number;
  className?: string;
}

const CHARS = '!<>-_\\/[]{}—=+*^?#________';

export const GlitchText: React.FC<GlitchTextProps> = ({ 
  text, 
  trigger = true, 
  scrambleSpeed = 35,
  className = ""
}) => {
  const [displayText, setDisplayText] = useState(text);

  useEffect(() => {
    if (!trigger) return;

    let iteration = 0;
    const interval = setInterval(() => {
      setDisplayText(prev =>
        text
          .split("")
          .map((letter, index) => {
            if (index < iteration) {
              return text[index];
            }
            return CHARS[Math.floor(Math.random() * CHARS.length)];
          })
          .join("")
      );

      if (iteration >= text.length) {
        clearInterval(interval);
      }

      iteration += 1 / 3; 
    }, scrambleSpeed);

    return () => clearInterval(interval);
  }, [text, trigger, scrambleSpeed]);

  return <span className={className}>{displayText}</span>;
};