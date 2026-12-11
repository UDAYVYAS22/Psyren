/* ==========================================================================
   Bento Grid Component
   ============================================================================ */

import { cn } from '../../utils/cn';

interface BentoGridProps {
  children: React.ReactNode;
  className?: string;
  columns?: 1 | 2 | 3;
}

export const BentoGrid = ({ children, className, columns = 3 }: BentoGridProps) => {
  return (
    <div
      className={cn(
        'bento-grid grid gap-6',
        'grid-cols-1',
        'md:grid-cols-2',
        'lg:grid-cols-3',
        className
      )}
    >
      {children}
    </div>
  );
};

/* ==========================================================================
   Bento Card (for use within BentoGrid)
   ============================================================================ */

interface BentoCardProps {
  children: React.ReactNode;
  span?: number;
  className?: string;
}

export const BentoCard = ({ children, span = 1, className }: BentoCardProps) => {
  return (
    <div
      className={cn(
        'bento-card glass-card',
        'md:col-span-1',
        'lg:col-span-1',
        className
      )}
      style={{
        gridColumn: `span ${span}`,
      }}
    >
      {children}
    </div>
  );
};

/* ==========================================================================
   Bento Grid Layout Variants
   ============================================================================ */

export const BentoLayout = {
  // Standard 3-column grid
  standard: (children: React.ReactNode) => (
    <BentoGrid>{children}</BentoGrid>
  ),

  // Featured item spanning 2 columns
  featured: (featured: React.ReactNode, others: React.ReactNode) => (
    <BentoGrid>
      <BentoCard span={2} className="md:col-span-2 lg:col-span-2">
        {featured}
      </BentoCard>
      {others}
    </BentoGrid>
  ),

  // Hero section spanning full width
  hero: (hero: React.ReactNode, others: React.ReactNode) => (
    <div className="space-y-6">
      <div className="glass-card p-6 lg:col-span-3">{hero}</div>
      <BentoGrid>{others}</BentoGrid>
    </div>
  ),

  // Two column layout
  twoColumn: (left: React.ReactNode, right: React.ReactNode) => (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="glass-card p-6 lg:col-span-1">{left}</div>
      <div className="glass-card p-6 lg:col-span-1">{right}</div>
    </div>
  ),

  // Three equal columns
  threeColumn: (left: React.ReactNode, center: React.ReactNode, right: React.ReactNode) => (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="glass-card p-6">{left}</div>
      <div className="glass-card p-6">{center}</div>
      <div className="glass-card p-6">{right}</div>
    </div>
  ),
};

/* ==========================================================================
   Responsive Bento Helpers
   ============================================================================ */

export function createBentoItem(
  content: React.ReactNode,
  spans: { mobile?: number; tablet?: number; desktop?: number } = {}
) {
  return (
    <div
      className={cn(
        'glass-card',
        spans.mobile && `col-span-${spans.mobile}`,
        spans.tablet && `md:col-span-${spans.tablet}`,
        spans.desktop && `lg:col-span-${spans.desktop}`
      )}
    >
      {content}
    </div>
  );
}