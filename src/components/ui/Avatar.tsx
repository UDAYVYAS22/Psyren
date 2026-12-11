/* ==========================================================================
   Avatar Component
   ============================================================================ */

import { forwardRef, useState } from 'react';
import { cn } from '../../utils/cn';

interface AvatarProps extends React.HTMLAttributes<HTMLDivElement> {
  src?: string;
  alt?: string;
  name?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  shape?: 'circle' | 'square' | 'rounded';
  status?: 'online' | 'offline' | 'busy' | 'away';
  statusPosition?: 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left';
  fallback?: React.ReactNode;
  onError?: (e: React.SyntheticEvent<HTMLImageElement>) => void;
}

const sizeClasses = {
  xs: 'w-6 h-6 text-xs',
  sm: 'w-8 h-8 text-sm',
  md: 'w-10 h-10 text-base',
  lg: 'w-12 h-12 text-lg',
  xl: 'w-16 h-16 text-xl',
  '2xl': 'w-24 h-24 text-2xl',
};

const shapeClasses = {
  circle: 'rounded-full',
  square: 'rounded-none',
  rounded: 'rounded-xl',
};

const statusSizeClasses = {
  xs: 'w-1.5 h-1.5',
  sm: 'w-2 h-2',
  md: 'w-2.5 h-2.5',
  lg: 'w-3 h-3',
  xl: 'w-4 h-4',
  '2xl': 'w-5 h-5',
};

const statusPositionClasses = {
  'bottom-right': 'bottom-0 right-0',
  'bottom-left': 'bottom-0 left-0',
  'top-right': 'top-0 right-0',
  'top-left': 'top-0 left-0',
};

const statusColors = {
  online: 'bg-accent-success',
  offline: 'bg-muted',
  busy: 'bg-accent-alert',
  away: 'bg-amber-500',
};

function getInitials(name: string): string {
  return name
    .split(' ')
    .map(part => part[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

export const Avatar = forwardRef<HTMLDivElement, AvatarProps>(
  ({
    src,
    alt,
    name,
    size = 'md',
    shape = 'circle',
    status,
    statusPosition = 'bottom-right',
    fallback,
    onError,
    className,
    ...props
  }, ref) => {
    const [imageError, setImageError] = useState(false);
    const [imageLoaded, setImageLoaded] = useState(false);

    const handleImageError = (e: React.SyntheticEvent<HTMLImageElement>) => {
      setImageError(true);
      onError?.(e);
    };

    const handleImageLoad = () => {
      setImageLoaded(true);
      setImageError(false);
    };

    const showFallback = !src || imageError || !imageLoaded;
    const initials = name ? getInitials(name) : '?';

    const sizeClass = sizeClasses[size];
    const shapeClass = shapeClasses[shape];
    const statusSizeClass = statusSizeClasses[size];
    const statusPosClass = statusPositionClasses[statusPosition];
    const statusColorClass = statusColors[status || 'offline'];

    return (
      <div
        ref={ref}
        className={cn(
          'avatar relative inline-flex items-center justify-center overflow-hidden',
          'bg-accent-water/20 text-accent-water font-semibold',
          sizeClass,
          shapeClass,
          className
        )}
        {...props}
      >
        {!showFallback && src && (
          <img
            src={src}
            alt={alt || name || 'Avatar'}
            className={cn(
              'absolute inset-0 w-full h-full object-cover transition-opacity',
              imageLoaded ? 'opacity-100' : 'opacity-0'
            )}
            onError={handleImageError}
            onLoad={handleImageLoad}
          />
        )}
        
        {showFallback && (
          <span className="flex items-center justify-center w-full h-full" aria-hidden="true">
            {fallback || initials}
          </span>
        )}

        {status && (
          <span
            className={cn(
              'absolute rounded-full border-2 border-white/80 shadow-sm',
              statusSizeClass,
              statusColorClass,
              statusPosClass
            )}
            aria-label={`Status: ${status}`}
          />
        )}
      </div>
    );
  }
);

Avatar.displayName = 'Avatar';

/* ==========================================================================
   AvatarGroup (for stacked avatars)
   ============================================================================ */

interface AvatarGroupProps {
  avatars: Array<{ src?: string; name?: string; alt?: string }>;
  maxVisible?: number;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  spacing?: number;
  className?: string;
}

export const AvatarGroup = ({
  avatars,
  maxVisible = 5,
  size = 'md',
  spacing = -8,
  className,
}: AvatarGroupProps) => {
  const visibleAvatars = avatars.slice(0, maxVisible);
  const remaining = avatars.length - maxVisible;

  const sizeMap = {
    xs: 'w-6 h-6',
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-12 h-12',
    xl: 'w-16 h-16',
  };

  return (
    <div className={cn('avatar-group flex', className)}>
      {visibleAvatars.map((avatar, index) => {
        return (
          <div
            key={index}
            className="relative"
            style={{ zIndex: visibleAvatars.length - index, marginLeft: index > 0 ? spacing : 0 }}
          >
            <Avatar
              src={avatar.src}
              name={avatar.name}
              alt={avatar.alt}
              size={size}
              className={cn(
                'ring-2 ring-white',
                'transition-transform duration-150 hover:scale-110 hover:z-20'
              )}
            />
          </div>
        );
      })}
      
      {remaining > 0 && (
        <div
          className={cn(
            'flex items-center justify-center font-medium text-muted',
            'border-2 border-white',
            sizeClasses.md,
            'rounded-full'
          )}
          style={{ marginLeft: spacing }}
        >
          +{remaining}
        </div>
      )}
    </div>
  );
};

/* ==========================================================================
   AvatarStack (horizontal stack with overlap)
   ============================================================================ */

interface AvatarStackProps extends AvatarGroupProps {
  maxWidth?: number;
  showCount?: boolean;
}

export const AvatarStack = ({
  avatars,
  maxVisible = 5,
  size = 'md',
  maxWidth,
  showCount = true,
  className,
}: AvatarStackProps) => {
  const visibleAvatars = avatars.slice(0, maxVisible);
  const remaining = avatars.length - maxVisible;

  const sizeClass = sizeClasses[size];

  return (
    <div className={cn('avatar-stack flex items-center', className)} style={{ maxWidth }}>
      <div className="flex" style={{ marginLeft: remaining > 0 ? -8 * (maxVisible - 1) : 0 }}>
        {visibleAvatars.map((avatar, index) => (
          <div
            key={index}
            className="relative"
            style={{ zIndex: visibleAvatars.length - index, marginLeft: index > 0 ? -8 : 0 }}
          >
            <Avatar
              src={avatar.src}
              name={avatar.name}
              alt={avatar.alt}
              size={size}
              className="ring-2 ring-white transition-transform duration-150 hover:scale-110 hover:z-20"
            />
          </div>
        ))}
      </div>
      
      {remaining > 0 && showCount && (
        <div
          className={cn(
            'flex items-center justify-center font-medium text-muted',
            'border-2 border-white',
            sizeClass,
            'rounded-full ml-1'
          )}
        >
          +{remaining}
        </div>
      )}
    </div>
  );
};