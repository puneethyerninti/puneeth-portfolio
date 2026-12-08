import { memo } from 'preact/compat';
import { useEffect, useRef, useState } from 'preact/hooks';
import { Mail } from 'lucide-preact';
import './ProfileCard.css';

const THEMES = {
  dark: {
    '--pc-frame': 'rgba(20, 20, 18, 0.84)',
    '--pc-frame-edge': 'rgba(242, 238, 229, 0.11)',
    '--pc-frame-highlight': 'rgba(216, 175, 106, 0.2)',
    '--pc-frame-shadow': '0 24px 48px -22px rgba(0, 0, 0, 0.85), 0 8px 20px -10px rgba(0, 0, 0, 0.55)',
    '--pc-tile': 'linear-gradient(180deg, #1b1b18 0%, #0f0f0e 100%)',
    '--pc-tile-edge': 'rgba(242, 238, 229, 0.1)',
    '--pc-tile-highlight': 'rgba(216, 175, 106, 0.16)',
    '--pc-tile-shadow': '0 4px 12px -4px rgba(0, 0, 0, 0.75)',
    '--pc-ink': '#f2eee5',
    '--pc-muted': 'rgba(242, 238, 229, 0.62)',
    '--pc-accent': '#d8af6a',
    '--pc-hover': 'brightness(1.12)',
    '--pc-press': 'brightness(0.86)',
    '--pc-shade': 'rgba(0, 0, 0, 0.44)',
  },
  light: {
    '--pc-frame': 'rgba(238, 233, 222, 0.9)',
    '--pc-frame-edge': 'rgba(22, 20, 17, 0.11)',
    '--pc-frame-highlight': 'rgba(255, 255, 255, 0.92)',
    '--pc-frame-shadow': '0 24px 48px -24px rgba(22, 20, 17, 0.24), 0 8px 20px -12px rgba(22, 20, 17, 0.14)',
    '--pc-tile': 'linear-gradient(180deg, #f7f4ed 0%, #e4ded0 100%)',
    '--pc-tile-edge': 'rgba(22, 20, 17, 0.1)',
    '--pc-tile-highlight': 'rgba(255, 255, 255, 0.9)',
    '--pc-tile-shadow': '0 4px 12px -6px rgba(22, 20, 17, 0.2)',
    '--pc-ink': '#161411',
    '--pc-muted': 'rgba(22, 20, 17, 0.62)',
    '--pc-accent': '#91611e',
    '--pc-hover': 'brightness(0.97)',
    '--pc-press': 'brightness(0.92)',
    '--pc-shade': 'rgba(22, 20, 17, 0.14)',
  },
} as const;

const FOILS = {
  dark: {
    '--pc-blend': 'color-dodge',
    '--pc-holo-filter': 'hue-rotate(0deg)',
    '--pc-sheen': 'rgba(216, 175, 106, 0.22)',
  },
  light: {
    '--pc-blend': 'multiply',
    '--pc-holo-filter': 'invert(1) hue-rotate(180deg)',
    '--pc-sheen': 'rgba(145, 97, 30, 0.1)',
  },
} as const;

const GRAIN = `url("data:image/svg+xml,${encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' width='500' height='500'><filter id='g' x='0' y='0' width='100%' height='100%' color-interpolation-filters='sRGB'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0.55 0 0 0 -0.24 0.55 0 0 0 -0.24 0.55 0 0 0 -0.24 0 0 0 0 1'/></filter><rect width='100%' height='100%' filter='url(#g)'/></svg>",
)}")`;

const DEFAULT_PATTERN = `data:image/svg+xml,${encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' width='64' height='64' viewBox='0 0 64 64'><path d='M0 64L64 0M-16 16L16 -16M48 80L80 48' stroke='white' stroke-opacity='0.28' stroke-width='0.75'/><circle cx='32' cy='32' r='1' fill='white' fill-opacity='0.38'/><path d='M32 27v10M27 32h10' stroke='white' stroke-opacity='0.24' stroke-width='0.65'/></svg>",
)}`;

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

const isDark = (color: string) => {
  const match = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(String(color).trim());
  if (!match) return null;
  const hex = match[1].length === 3 ? match[1].replace(/./g, (digit) => digit + digit) : match[1];
  const [r, g, b] = [0, 2, 4].map((index) => parseInt(hex.slice(index, index + 2), 16) / 255);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b < 0.5;
};

export interface ProfileCardProps {
  avatarUrl?: string;
  iconUrl?: string;
  miniAvatarUrl?: string;
  name?: string;
  title?: string;
  handle?: string;
  status?: string;
  contactText?: string;
  showUserInfo?: boolean;
  onContactClick?: () => void;
  contactHref?: string;
  theme?: 'dark' | 'light' | 'auto';
  backdropColor?: string;
  radius?: number;
  holo?: number;
  glare?: number;
  enableTilt?: boolean;
  tiltStrength?: number;
  parallax?: number;
  enableMobileTilt?: boolean;
  mobileTiltSensitivity?: number;
  intro?: boolean;
  className?: string;
}

const ProfileCard = ({
  avatarUrl = '',
  iconUrl = DEFAULT_PATTERN,
  miniAvatarUrl,
  name = 'Yerninti Puneeth',
  title = 'Full-Stack & Backend Engineer',
  handle = 'puneethyerninti',
  status = 'Visakhapatnam · IN',
  contactText = 'Contact',
  showUserInfo = true,
  onContactClick,
  contactHref = '#contact',
  theme = 'auto',
  backdropColor,
  radius = 10,
  holo = 0.75,
  glare = 0.48,
  enableTilt = true,
  tiltStrength = 12,
  parallax = 10,
  enableMobileTilt = false,
  mobileTiltSensitivity = 5,
  intro = true,
  className = '',
}: ProfileCardProps) => {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const engineRef = useRef<{
    aim: (nx: number, ny: number, on?: boolean) => void;
    release: () => void;
    write: () => void;
  } | null>(null);
  const [docLight, setDocLight] = useState(() =>
    typeof document !== 'undefined' && document.documentElement.classList.contains('light'),
  );

  const settings = { enableTilt, tiltStrength, parallax, mobileTiltSensitivity, intro };
  const settingsRef = useRef(settings);
  settingsRef.current = settings;

  useEffect(() => {
    if (theme !== 'auto') return;
    const sync = () => setDocLight(document.documentElement.classList.contains('light'));
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, [theme]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const size = { width: root.offsetWidth, height: root.offsetHeight };
    const x = { p: 0, v: 0, target: 0 };
    const y = { p: 0, v: 0, target: 0 };
    const light = { p: 0, target: 0 };
    let raf = 0;
    let last = 0;
    let slowUntil = 0;
    let touchId: number | null = null;

    const write = () => {
      const { enableTilt: tiltOn, tiltStrength: strength, parallax: depth } = settingsRef.current;
      const angle = tiltOn && !reduced ? strength : 0;
      const tilt = Math.min(1, Math.hypot(x.p, y.p));
      const style = root.style;
      style.setProperty('--pc-light-x', `${((x.p + 1) * 0.5 * size.width).toFixed(1)}px`);
      style.setProperty('--pc-light-y', `${((y.p + 1) * 0.5 * size.height).toFixed(1)}px`);
      style.setProperty('--pc-pointer-x', `${((x.p + 1) * 50).toFixed(2)}%`);
      style.setProperty('--pc-pointer-y', `${((y.p + 1) * 50).toFixed(2)}%`);
      style.setProperty('--pc-band-x', `${(50 + x.p * 18).toFixed(2)}%`);
      style.setProperty('--pc-band-y', `${(50 + y.p * 18).toFixed(2)}%`);
      style.setProperty('--pc-rotate-x', `${(y.p * angle).toFixed(3)}deg`);
      style.setProperty('--pc-rotate-y', `${(-x.p * angle).toFixed(3)}deg`);
      style.setProperty('--pc-shift-x', `${(x.p * (reduced ? 0 : depth)).toFixed(2)}px`);
      style.setProperty('--pc-shift-y', `${(y.p * (reduced ? 0 : depth)).toFixed(2)}px`);
      style.setProperty('--pc-depth-x', `${(-x.p * (reduced ? 0 : depth * 0.55)).toFixed(2)}px`);
      style.setProperty('--pc-depth-y', `${(-y.p * (reduced ? 0 : depth * 0.55)).toFixed(2)}px`);
      style.setProperty('--pc-reach', tilt.toFixed(4));
      style.setProperty('--pc-tilt', (tilt * light.p).toFixed(4));
      style.setProperty('--pc-active', light.p.toFixed(4));
    };

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000 || 0);
      last = now;
      const slow = now < slowUntil;
      const stiffness = slow ? 24 : 130;
      const damping = slow ? 9 : 16;
      const steps = Math.max(1, Math.ceil(dt / (1 / 120)));
      const h = dt / steps;
      for (let i = 0; i < steps; i++) {
        for (const axis of [x, y]) {
          axis.v += (stiffness * (axis.target - axis.p) - damping * axis.v) * h;
          axis.p += axis.v * h;
        }
      }
      const tau = light.target > light.p ? 0.16 : slow ? 0.9 : 0.45;
      light.p += (light.target - light.p) * (1 - Math.exp(-dt / tau));
      write();
      const moving =
        Math.abs(x.target - x.p) > 0.0005 ||
        Math.abs(y.target - y.p) > 0.0005 ||
        Math.abs(x.v) > 0.0005 ||
        Math.abs(y.v) > 0.0005 ||
        Math.abs(light.target - light.p) > 0.002;
      if (moving) {
        raf = requestAnimationFrame(frame);
      } else {
        x.p = x.target;
        y.p = y.target;
        light.p = light.target;
        write();
        raf = 0;
      }
    };

    const wake = () => {
      if (raf) return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };

    const aim = (nx: number, ny: number, on = true) => {
      x.target = clamp(nx, -1, 1);
      y.target = clamp(ny, -1, 1);
      light.target = on ? 1 : 0;
      slowUntil = 0;
      wake();
    };

    const aimAt = (event: PointerEvent) => {
      const rect = root.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      aim(((event.clientX - rect.left) / rect.width) * 2 - 1, ((event.clientY - rect.top) / rect.height) * 2 - 1);
    };

    const release = () => aim(0, 0, false);

    const onEnter = (event: PointerEvent) => {
      if (event.pointerType === 'mouse') aimAt(event);
    };
    const onMove = (event: PointerEvent) => {
      if (event.pointerType === 'mouse' || event.pointerId === touchId) aimAt(event);
    };
    const onLeave = (event: PointerEvent) => {
      if (event.pointerType === 'mouse') release();
    };
    const onDown = (event: PointerEvent) => {
      if (event.pointerType === 'mouse') return;
      touchId = event.pointerId;
      aimAt(event);
    };
    const onUp = (event: PointerEvent) => {
      if (event.pointerId !== touchId) return;
      touchId = null;
      release();
    };

    root.addEventListener('pointerenter', onEnter);
    root.addEventListener('pointermove', onMove);
    root.addEventListener('pointerleave', onLeave);
    root.addEventListener('pointerdown', onDown);
    root.addEventListener('pointerup', onUp);
    root.addEventListener('pointercancel', onUp);

    const observer = new ResizeObserver(() => {
      size.width = root.offsetWidth;
      size.height = root.offsetHeight;
      write();
    });
    observer.observe(root);

    engineRef.current = { aim, release, write };

    if (settingsRef.current.intro && !reduced) {
      x.p = 0.65;
      y.p = -0.58;
      light.p = 1;
      slowUntil = performance.now() + 1500;
      write();
      wake();
    } else {
      write();
    }

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      root.removeEventListener('pointerenter', onEnter);
      root.removeEventListener('pointermove', onMove);
      root.removeEventListener('pointerleave', onLeave);
      root.removeEventListener('pointerdown', onDown);
      root.removeEventListener('pointerup', onUp);
      root.removeEventListener('pointercancel', onUp);
      engineRef.current = null;
    };
  }, []);

  useEffect(() => {
    engineRef.current?.write();
  }, [enableTilt, tiltStrength, parallax]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || !enableMobileTilt) return;

    let listening = false;
    const onOrientation = (event: DeviceOrientationEvent) => {
      if (event.beta == null || event.gamma == null) return;
      const sensitivity = settingsRef.current.mobileTiltSensitivity;
      engineRef.current?.aim((event.gamma * sensitivity) / 150, ((event.beta - 20) * sensitivity) / 150);
    };
    const listen = () => {
      if (listening) return;
      listening = true;
      window.addEventListener('deviceorientation', onOrientation);
    };
    const onClick = () => {
      const Motion = window.DeviceOrientationEvent as typeof DeviceOrientationEvent & {
        requestPermission?: () => Promise<'granted' | 'denied'>;
      };
      if (Motion && typeof Motion.requestPermission === 'function') {
        Motion.requestPermission()
          .then((state) => {
            if (state === 'granted') listen();
          })
          .catch(() => {});
      } else {
        listen();
      }
    };

    root.addEventListener('click', onClick);
    return () => {
      root.removeEventListener('click', onClick);
      window.removeEventListener('deviceorientation', onOrientation);
    };
  }, [enableMobileTilt]);

  const handleContact = () => {
    if (onContactClick) {
      onContactClick();
      return;
    }
    if (contactHref) {
      const target = document.querySelector(contactHref);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.location.href = contactHref;
      }
    }
  };

  const palette: 'dark' | 'light' = theme === 'auto' ? (docLight ? 'light' : 'dark') : theme === 'light' ? 'light' : 'dark';
  const foil: 'dark' | 'light' = backdropColor
    ? (isDark(backdropColor) ?? palette === 'dark')
      ? 'dark'
      : 'light'
    : palette;
  const backdrop = backdropColor
    ? `linear-gradient(180deg, color-mix(in srgb, ${backdropColor}, #ffffff 12%) 0%, color-mix(in srgb, ${backdropColor}, #000000 18%) 100%)`
    : 'var(--pc-tile)';

  return (
    <div
      ref={rootRef}
      class={`profile-card ${className}`.trim()}
      style={{
        ...THEMES[palette],
        ...FOILS[foil],
        '--pc-radius': `${Math.max(0, radius)}px`,
        '--pc-backdrop': backdrop,
        '--pc-holo': clamp(holo, 0, 1),
        '--pc-glare': clamp(glare, 0, 1),
        '--pc-parallax': `${Math.max(0, parallax)}px`,
        '--pc-grain': GRAIN,
        '--pc-pattern': iconUrl ? `url("${iconUrl}")` : 'linear-gradient(#000, #000)',
        '--pc-pattern-size': iconUrl ? '96px 96px' : '100% 100%',
        '--pc-holo-gain': iconUrl ? 1.15 : 0.75,
        '--pc-holo-detail': iconUrl && foil === 'dark' ? 1 : 0,
      }}
    >
      <div class="profile-card__body">
        <div class="profile-card__tile">
          {avatarUrl && (
            <img
              class="profile-card__photo"
              src={avatarUrl}
              alt={name || ''}
              loading="eager"
              decoding="sync"
              draggable={false}
            />
          )}
          <span class="profile-card__sheen" />
          <span class="profile-card__holo">
            <span class="profile-card__holo-glow" />
            <span class="profile-card__holo-shift" />
          </span>
          <span class="profile-card__sweep" aria-hidden="true" />
          <span class="profile-card__reticle" aria-hidden="true">
            <span class="profile-card__corner profile-card__corner--tl" />
            <span class="profile-card__corner profile-card__corner--tr" />
            <span class="profile-card__corner profile-card__corner--bl" />
            <span class="profile-card__corner profile-card__corner--br" />
          </span>
          {(name || title) && (
            <>
              <span class="profile-card__scrim" />
              <div class="profile-card__info">
                {name && <h3 class="profile-card__name">{name}</h3>}
                {title && <p class="profile-card__title">{title}</p>}
              </div>
            </>
          )}
          <span class="profile-card__tile-rim" />
        </div>

        {showUserInfo && (
          <div class="profile-card__footer">
            {miniAvatarUrl && (
              <span class="profile-card__avatar">
                <img src={miniAvatarUrl} alt="" loading="lazy" draggable={false} />
              </span>
            )}
            <div class="profile-card__meta">
              {handle && <span class="profile-card__handle">@{handle}</span>}
              {status && <span class="profile-card__status">{status}</span>}
            </div>
            {contactText && (
              <button
                type="button"
                class="profile-card__contact"
                onClick={handleContact}
                aria-label={name ? `${contactText} ${name}` : contactText}
              >
                <Mail size={15} strokeWidth={1.8} />
                {contactText}
              </button>
            )}
          </div>
        )}

        <span class="profile-card__glare" />
        <span class="profile-card__shade" />
        <span class="profile-card__specular-rim" />
        <span class="profile-card__rim" />
      </div>
    </div>
  );
};

export default memo(ProfileCard);
