import React from 'react';

/**
 * Primitive Skeleton component
 * @param {string} width - Width of the skeleton item (e.g., '100%', '200px')
 * @param {string} height - Height of the skeleton item
 * @param {string} borderRadius - Border radius of the skeleton item
 * @param {string} className - Additional CSS classes
 * @param {boolean} dark - Whether to use the dark theme skeleton
 * @param {object} style - Inline styles for custom overrides
 */
const Skeleton = ({ 
  width = '100%', 
  height = '200px', 
  borderRadius = 'var(--radius-sm, 12px)', 
  className = '',
  dark = false,
  style = {}
}) => {
  return (
    <div 
      className={`skeleton ${dark ? 'skeleton-dark' : ''} ${className}`}
      style={{ 
        width, 
        height, 
        borderRadius,
        ...style 
      }}
    />
  );
};

export default Skeleton;
