import React from 'react';

type FreeGlowTextProps = {
  children?: React.ReactNode;
  className?: string;
};

/** Glowing highlight for the word "Free" in Ambulance Seva headings. */
const FreeGlowText: React.FC<FreeGlowTextProps> = ({
  children = 'Free',
  className = '',
}) => (
  <span className={`text-free-glow ${className}`.trim()}>{children}</span>
);

export default FreeGlowText;

/** Renders "Free Ambulance Seva" with glowing Free when title matches. */
export function withFreeGlow(title: string): React.ReactNode {
  if (!title.startsWith('Free ')) return title;
  return (
    <>
      <FreeGlowText />
      {title.slice(4)}
    </>
  );
}
