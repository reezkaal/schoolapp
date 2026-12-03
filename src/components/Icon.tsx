import React, { memo } from 'react';
import Svg, { Circle, Path, Rect } from 'react-native-svg';

import { colors } from '@/theme';

export type IconName =
  | 'home'
  | 'users'
  | 'absensi'
  | 'wallet'
  | 'receipt'
  | 'megaphone'
  | 'image'
  | 'clock'
  | 'bell'
  | 'settings'
  | 'plus'
  | 'search'
  | 'filter'
  | 'calendar'
  | 'chevronLeft'
  | 'chevronDown'
  | 'eye'
  | 'eyeOff';

interface IconProps {
  name: IconName;
  size?: number;
  color?: string;
}

const STROKE_WIDTH = 1.75;

function IconComponent({
  name,
  size = 24,
  color = colors.neutral.textPrimary,
}: IconProps) {
  const common = {
    stroke: color,
    strokeWidth: STROKE_WIDTH,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    fill: 'none',
  };

  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      {name === 'home' && (
        <Path
          {...common}
          d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-9.5z"
        />
      )}
      {name === 'users' && (
        <>
          <Circle {...common} cx="9" cy="8" r="3.2" />
          <Path {...common} d="M3.5 19.5c0-2.8 2.5-4.5 5.5-4.5s5.5 1.7 5.5 4.5" />
          <Circle {...common} cx="16.5" cy="9" r="2.5" />
          <Path {...common} d="M16.5 15c2.2 0 4 1.2 4 3.5" />
        </>
      )}
      {name === 'absensi' && (
        <>
          <Rect {...common} x="5" y="4" width="14" height="17" rx="2.5" />
          <Path {...common} d="M9 4V3h6v1M9 13l2 2 4-4" />
        </>
      )}
      {name === 'wallet' && (
        <>
          <Rect {...common} x="3" y="6" width="18" height="13" rx="2.5" />
          <Path {...common} d="M16 12.5h5v-2h-5a1 1 0 0 0 0 2z" />
          <Path {...common} d="M6 6V5a2 2 0 0 1 2-2h9" />
        </>
      )}
      {name === 'receipt' && (
        <>
          <Path {...common} d="M6 3h12v18l-3-2-3 2-3-2-3 2V3z" />
          <Path {...common} d="M9 8h6M9 12h6M9 16h4" />
        </>
      )}
      {name === 'megaphone' && (
        <>
          <Path {...common} d="M4 11v2a2 2 0 0 0 2 2h2l7 4V5L8 9H6a2 2 0 0 0-2 2z" />
          <Path {...common} d="M18 9.5a3.5 3.5 0 0 1 0 5" />
        </>
      )}
      {name === 'image' && (
        <>
          <Rect {...common} x="3" y="4" width="18" height="16" rx="2.5" />
          <Circle {...common} cx="8.5" cy="9.5" r="1.5" />
          <Path {...common} d="M21 16l-5-5-6 6-2.5-2.5L3 19" />
        </>
      )}
      {name === 'clock' && (
        <>
          <Circle {...common} cx="12" cy="12" r="9" />
          <Path {...common} d="M12 7v5l3 2" />
        </>
      )}
      {name === 'bell' && (
        <>
          <Path
            {...common}
            d="M6 10a6 6 0 1 1 12 0c0 4 1.5 5.5 2 6H4c.5-.5 2-2 2-6z"
          />
          <Path {...common} d="M10 19a2 2 0 0 0 4 0" />
        </>
      )}
      {name === 'settings' && (
        <>
          <Circle {...common} cx="12" cy="12" r="3" />
          <Path
            {...common}
            d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"
          />
        </>
      )}
      {name === 'plus' && <Path {...common} d="M12 5v14M5 12h14" />}
      {name === 'search' && (
        <>
          <Circle {...common} cx="11" cy="11" r="6.5" />
          <Path {...common} d="M16 16l4.5 4.5" />
        </>
      )}
      {name === 'filter' && (
        <Path {...common} d="M4 5h16l-6 7.5V19l-4-2v-4.5L4 5z" />
      )}
      {name === 'calendar' && (
        <>
          <Rect {...common} x="3" y="5" width="18" height="16" rx="2.5" />
          <Path {...common} d="M8 3v4M16 3v4M3 10h18" />
        </>
      )}
      {name === 'chevronLeft' && <Path {...common} d="M15 6l-6 6 6 6" />}
      {name === 'chevronDown' && <Path {...common} d="M6 9l6 6 6-6" />}
      {name === 'eye' && (
        <>
          <Path {...common} d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6z" />
          <Circle {...common} cx="12" cy="12" r="2.5" />
        </>
      )}
      {name === 'eyeOff' && (
        <>
          <Path {...common} d="M3 3l18 18" />
          <Path
            {...common}
            d="M10.6 6.2A10.7 10.7 0 0 1 12 6c6.5 0 10 6 10 6a17.6 17.6 0 0 1-3.2 3.9M6.6 6.6C4 8.3 2 12 2 12s3.5 6 10 6c1.6 0 3-.3 4.2-.9"
          />
        </>
      )}
    </Svg>
  );
}

export const Icon = memo(IconComponent);
