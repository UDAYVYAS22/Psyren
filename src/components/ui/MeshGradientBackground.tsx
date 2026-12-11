/* ==========================================================================
   Mesh Gradient Background Component
   ============================================================================ */

import { useEffect, useRef } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useSettingsStore } from '../../stores/useSettingsStore';
import { cn } from '../../utils/cn';

interface MeshGradientBackgroundProps {
  className?: string;
  intensity?: 'subtle' | 'normal' | 'vibrant';
  className?: string;
}

export const MeshGradientBackground = ({
  className,
  intensity = 'normal',
}: MeshGradientBackgroundProps) => {
  const reducedMotion = useReducedMotion();
  const { theme } = useSettingsStore();
  const containerRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<number>();

  // Theme-based gradient colors
  const themeGradients: Record<string, { from: string; via: string; to: string }> = {
    aurora: { from: '#8B5CF6', via: '#06B6D4', to: '#F97316' },
    sunset: { from: '#F97316', via: '#F43F5E', to: '#FBBF24' },
    ocean: { from: '#0D9488', via: '#06B6D4', to: '#3B82F6' },
    midnight: { from: '#8B5CF6', via: '#6366F1', to: '#475569' },
  };

  const colors = themeGradients[theme] || themeGradients.aurora;

  // Intensity multipliers
  const intensityOpacity = {
    subtle: 0.2,
    normal: 0.4,
    vibrant: 0.6,
  };

  useEffect(() => {
    if (reducedMotion) return;

    const container = containerRef.current;
    if (!container) return;

    let animationFrame: number;
    let time = 0;

    const animate = () => {
      time += 0.003;
      
      // Create dynamic blob positions
      const blob1X = 50 + Math.sin(time * 0.3) * 20;
      const blob1Y = 30 + Math.cos(time * 0.2) * 15;
      const blob2X = 50 + Math.sin(time * 0.25 + 2) * 25;
      const blob2Y = 70 + Math.cos(time * 0.15 + 1) * 20;
      const blob3X = 50 + Math.sin(time * 0.2 + 4) * 15;
      const blob3Y = 50 + Math.cos(time * 0.1 + 3) * 25;

      // Apply to CSS custom properties
      container.style.setProperty('--blob1-x', `${blob1X}%`);
      container.style.setProperty('--blob1-y', `${blob1Y}%`);
      container.style.setProperty('--blob2-x', `${blob2X}%`);
      container.style.setProperty('--blob2-y', `${blob2Y}%`);
      container.style.setProperty('--blob3-x', `${blob3X}%`);
      container.style.setProperty('--blob3-y', `${blob3Y}%`);

      animationFrame = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      if (animationFrame) {
        cancelAnimationFrame(animationFrame);
      }
    };
  }, [reducedMotion, theme]);

  // Don't render if reduced motion and we want static
  if (reducedMotion) {
    return (
      <div
        ref={containerRef}
        className={cn(
          'mesh-gradient-bg-static fixed inset-0 -z-10',
          'bg-gradient-to-br',
          `from-[${colors.from}] via-[${colors.via}] to-[${colors.to}]`,
          className
        )}
        style={{ opacity: intensityOpacity[intensity] }}
        aria-hidden="true"
      />
    );
  }

  return (
    <div
      ref={containerRef}
      className={cn(
        'mesh-gradient-bg fixed inset-0 -z-10',
        className
      )}
      aria-hidden="true"
      style={{
        background: `linear-gradient(135deg, ${colors.from}, ${colors.via}, ${colors.to})`,
        backgroundSize: '400% 400%',
        opacity: intensityOpacity[intensity],
      }}
    >
      {/* Blob 1 */}
      <div
        className="absolute rounded-full opacity-50 blur-[120px]"
        style={{
          width: '600px',
          height: '600px',
          left: 'var(--blob1-x, 50%)',
          top: 'var(--blob1-y, 30%)',
          background: colors.from,
          filter: 'blur(120px)',
          transform: 'translate(-50%, -50%)',
          pointerEvents: 'none',
        }}
        aria-hidden="true"
      />

      {/* Blob 2 */}
      <div
        className="absolute rounded-full opacity-50 blur-[120px]"
        style={{
          width: '500px',
          height: '500px',
          left: 'var(--blob2-x, 50%)',
          top: 'var(--blob2-y, 70%)',
          background: colors.via,
          filter: 'blur(120px)',
          transform: 'translate(-50%, -50%)',
          pointerEvents: 'none',
        }}
        aria-hidden="true"
      />

      {/* Blob 3 */}
      <div
        className="absolute rounded-full opacity-50 blur-[120px]"
        style={{
          width: '400px',
          height: '400px',
          left: 'var(--blob3-x, 50%)',
          top: 'var(--blob3-y, 50%)',
          background: colors.to,
          filter: 'blur(120px)',
          transform: 'translate(-50%, -50%)',
          pointerEvents: 'none',
        }}
        aria-hidden="true"
      />
    </div>
  );
};

/* ==========================================================================
   MeshGradientBackground with CSS Animation (fallback)
   ============================================================================ */

interface CSSMeshGradientProps {
  theme?: 'aurora' | 'sunset' | 'ocean' | 'midnight';
  intensity?: 'subtle' | 'normal' | 'vibrant';
  className?: string;
}

export const CSSMeshGradientBackground = ({
  theme = 'aurora',
  intensity = 'normal',
  className,
}: CSSMeshGradientProps) => {
  const themeGradients: Record<string, string> = {
    aurora: 'linear-gradient(135deg, #8B5CF6, #06B6D4, #F97316)',
    sunset: 'linear-gradient(135deg, #F97316, #F43F5E, #FBBF24)',
    ocean: 'linear-gradient(135deg, #0D9488, #06B6D4, #3B82F6)',
    midnight: 'linear-gradient(135deg, #8B5CF6, #6366F1, #475569)',
  };

  const intensityOpacity = {
    subtle: 0.2,
    normal: 0.4,
    vibrant: 0.6,
  };

  return (
    <div
      className={cn(
        'css-mesh-gradient fixed inset-0 -z-10',
        'bg-gradient-to-br',
        'bg-[length:400%_400%]',
        'animate-mesh-gradient',
        className
      )}
      style={{
        background: `linear-gradient(135deg, var(--mesh-from), var(--mesh-via), var(--mesh-to))`,
        opacity: 0.4,
      }}
      aria-hidden="true"
    >
      <div
        className="css-mesh-gradient"
        style={{
          background: `linear-gradient(135deg, var(--mesh-from), var(--mesh-via), var(--mesh-to))`,
          backgroundSize: '400% 400%',
          animation: 'mesh-gradient 20s ease infinite',
        }}
        aria-hidden="true"
      />
    </div>
  );
};

/* ==========================================================================
   Animated Gradient Text
   ============================================================================ */

interface GradientTextProps {
  children: React.ReactNode;
  className?: string;
  colors?: string[];
  duration?: number;
}

export const GradientText = ({
  children,
  className,
  colors = ['#8B5CF6', '#06B6D4', '#F97316', '#10B981'],
  duration = 8,
}: { children: React.ReactNode; className?: string; colors?: string[]; duration?: number }) => {
  return (
    <span
      className={cn(
        'gradient-text inline-block',
        'bg-clip-text text-transparent',
        'animate-gradient-text',
        className
      )}
      style={{
        background: `linear-gradient(90deg, ${colors.join(', ')})`,
        backgroundSize: '400% 400%',
        animationDuration: `${duration}s`,
      }}
    >
      {children}
    </span>
  );
};

/* ==========================================================================
   Gradient Border
   ============================================================================ */

interface GradientBorderProps {
  children: React.ReactNode;
  className?: string;
  colors?: string[];
  width?: number;
  radius?: number;
}

export const GradientBorder = ({
  children,
  className,
  colors = ['#8B5CF6', '#06B6D4', '#F97316'],
  width = 2,
  radius = 16,
}: { children: React.ReactNode; className?: string; colors?: string[]; width?: number; radius?: number }) => {
  return (
    <div
      className="relative inline-block"
      style={{
        borderRadius: radius,
        background: `linear-gradient(135deg, ${colors.join(', ')})`,
        padding: width,
      }}
    >
      <div
        className={cn('rounded-[calc(var(--radius)-2px)] bg-[var(--bg-primary)]', 'p-4')}
        style={{
          borderRadius: radius - width,
        }}
      >
        {children}
      </div>
    </div>
  );
};

/* ==========================================================================
   Shimmer Effect
   ============================================================================ */

interface ShimmerProps {
  children: React.ReactNode;
  className?: string;
  color?: string;
  speed?: number;
}

export const Shimmer = ({
  children,
  className,
  color = 'rgba(255,255,255,0.3)',
  speed = 2,
}: ShimmerProps) => {
  return (
    <div
      className={cn('relative overflow-hidden', className)}
      style={{
        background: `linear-gradient(90deg, transparent, ${color}, transparent)`,
        backgroundSize: '200% 100%',
        animation: `shimmer ${1.5 / (speed || 1)}s infinite`,
      }}
    >
      {children}
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
      ` }} />
    </div>
  );
};