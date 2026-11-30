import Box from '@mui/material/Box';
import { BRAND } from './theme';

// The LSMS mark: three bars rising from a current level to the required one, the last in teal for the gap closed.
// `reversed` is for dark or blue backgrounds. `showText` adds the wordmark; `tagline` the line under it.
export default function Logo({ size = 32, reversed = false, showText = true, tagline = false, sx }) {
  const low = reversed ? '#FFFFFF' : BRAND.primary;
  const lowOpacity = reversed ? 0.55 : 0.4;
  const high = reversed ? BRAND.secondaryLight : BRAND.secondary;
  return (
    <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: size / 32, ...sx }}>
      <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden={showText ? 'true' : undefined} role={showText ? undefined : 'img'} aria-label={showText ? undefined : 'LSMS'}>
        <rect x="4" y="22" width="8" height="14" rx="2" fill={low} fillOpacity={lowOpacity} />
        <rect x="16" y="14" width="8" height="22" rx="2" fill={low} />
        <rect x="28" y="4" width="8" height="32" rx="2" fill={high} />
      </svg>
      {showText && (
        <Box sx={{ display: 'flex', flexDirection: 'column', lineHeight: 1 }}>
          <Box component="span" sx={{ fontWeight: 800, letterSpacing: '0.04em', fontSize: size * 0.62, color: reversed ? '#FFFFFF' : BRAND.ink }}>
            LSMS
          </Box>
          {tagline && (
            <Box component="span" sx={{ mt: 0.5, fontWeight: 600, letterSpacing: '0.14em', fontSize: Math.max(size * 0.24, 9), color: reversed ? '#CBD5E1' : BRAND.muted, textTransform: 'uppercase' }}>
              Skills &amp; Training Needs
            </Box>
          )}
        </Box>
      )}
    </Box>
  );
}
