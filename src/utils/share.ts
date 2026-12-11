/* ==========================================================================
   Share Utilities
   ============================================================================ */

interface ShareData {
  title?: string;
  text?: string;
  url?: string;
}

interface ShareOptions {
  files?: File[];
  onSuccess?: () => void;
  onError?: (error: Error) => void;
}

/**
 * Check if Web Share API is supported
 */
export function isShareSupported(): boolean {
  return 'share' in navigator;
}

/**
 * Check if file sharing is supported
 */
export function isFileShareSupported(): boolean {
  return isShareSupported() && 'canShare' in navigator && navigator.canShare({ files: [] });
}

/**
 * Share data using Web Share API
 */
export async function share(data: ShareData, options: ShareOptions = {}): Promise<boolean> {
  const { onSuccess, onError } = options;

  if (!isShareSupported()) {
    // Fallback: copy to clipboard
    const text = `${data.title || ''}\n${data.text || ''}\n${data.url || ''}`;
    try {
      await navigator.clipboard.writeText(text);
      onSuccess?.();
      return true;
    } catch {
      onError?.(new Error('Clipboard not available'));
      return false;
    }
  }

  try {
    await navigator.share(data);
    onSuccess?.();
    return true;
  } catch (error) {
    if ((error as Error).name === 'AbortError') {
      // User cancelled
      return false;
    }
    onError?.(error as Error);
    
    // Fallback to clipboard
    const text = `${data.title || ''}\n${data.text || ''}\n${data.url || ''}`;
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      return false;
    }
  }
}

/**
 * Share weekly summary card
 */
export async function shareWeeklySummary(
  summary: {
    weekStart: string;
    caloriesAvg: number;
    waterAvg: number;
    workoutsCount: number;
    sleepAvg: number;
    moodAvg: number;
    highlights: string[];
  },
  options: ShareOptions = {}
): Promise<boolean> {
  const date = new Date(summary.weekStart).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  
  const text = `📊 My Weekly Health Summary (${date})

🔥 Calories: ${summary.caloriesAvg.toLocaleString()} kcal/day
💧 Water: ${Math.round(summary.waterAvg / 1000 * 10) / 10}L/day
💪 Workouts: ${summary.workoutsCount} sessions
😴 Sleep: ${summary.sleepAvg.toFixed(1)} hrs/night
😊 Mood: ${summary.moodAvg.toFixed(1)}/5

${summary.highlights.map(h => `✨ ${h}`).join('\n')}

Shared from Psyren - Your health, simplified.`;

  return share({
    title: 'My Weekly Health Summary',
    text,
    url: window.location.origin,
  }, options);
}

/**
 * Share achievement/badge
 */
export async function shareAchievement(
  badge: {
    name: string;
    description: string;
    icon: string;
  },
  options: ShareOptions = {}
): Promise<boolean> {
  const text = `🏆 Achievement Unlocked: ${badge.name}!

${badge.description}

Shared from Psyren - Your health, simplified.`;

  return share({
    title: `Achievement: ${badge.name}`,
    text,
    url: window.location.origin,
  }, options);
}

/**
 * Share progress milestone
 */
export async function shareProgress(
  milestone: {
    type: 'weight' | 'streak' | 'workout' | 'water' | 'sleep';
    value: string;
    description: string;
  },
  options: ShareOptions = {}
): Promise<boolean> {
  const icons = {
    weight: '⚖️',
    streak: '🔥',
    workout: '💪',
    water: '💧',
    sleep: '😴',
  };

  const text = `${icons[milestone.type]} ${milestone.description}

${milestone.value}

Shared from Psyren - Your health, simplified.`;

  return share({
    title: `Progress: ${milestone.type.charAt(0).toUpperCase() + milestone.type.slice(1)} Milestone`,
    text,
    url: window.location.origin,
  }, options);
}

/**
 * Share app referral
 */
export async function shareApp(options: ShareOptions = {}): Promise<boolean> {
  const text = `🌟 I'm using Psyren to track my health - calories, water, workouts, sleep & more!

It's simple, beautiful, and works for everyone. Try it out!

${window.location.origin}`;

  return share({
    title: 'Psyren - Your Health, Simplified',
    text,
    url: window.location.origin,
  }, options);
}

/**
 * Generate shareable image (canvas-based)
 */
export async function generateShareImage(
  data: {
    type: 'summary' | 'achievement' | 'progress';
    title: string;
    subtitle?: string;
    metrics: { label: string; value: string; color?: string }[];
    theme?: 'light' | 'dark';
  }
): Promise<Blob | null> {
  // Create canvas
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  // Dimensions
  const width = 800;
  const height = 1000;
  canvas.width = width;
  canvas.height = height;

  // Theme colors
  const isDark = data.theme === 'dark';
  const bgColor = isDark ? '#0F172A' : '#F8FAFC';
  const textColor = isDark ? '#F8FAFC' : '#0F172A';
  const accentColor = '#0D9488';
  const cardBg = isDark ? '#1E293B' : '#FFFFFF';

  // Background
  ctx.fillStyle = bgColor;
  ctx.fillRect(0, 0, width, height);

  // Title
  ctx.fillStyle = textColor;
  ctx.font = 'bold 36px Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(data.title, width / 2, 80);

  // Subtitle
  if (data.subtitle) {
    ctx.fillStyle = '#64748B';
    ctx.font = '20px Inter, sans-serif';
    ctx.fillText(data.subtitle, width / 2, 120);
  }

  // Metrics cards
  const cardWidth = 320;
  const cardHeight = 140;
  const startX = (width - (cardWidth * 2 + 40)) / 2;
  const startY = 180;

  data.metrics.forEach((metric, index) => {
    const col = index % 2;
    const row = Math.floor(index / 2);
    const x = startX + col * (cardWidth + 40);
    const y = startY + row * (cardHeight + 30);

    // Card background
    ctx.fillStyle = cardBg;
    ctx.shadowColor = 'rgba(0,0,0,0.1)';
    ctx.shadowBlur = 10;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 4;
    roundRect(ctx, x, y, cardWidth, cardHeight, 16);
    ctx.fill();
    ctx.shadowColor = 'transparent';

    // Metric value
    ctx.fillStyle = metric.color || accentColor;
    ctx.font = 'bold 48px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(metric.value, x + cardWidth / 2, y + 60);

    // Metric label
    ctx.fillStyle = '#64748B';
    ctx.font = '18px Inter, sans-serif';
    ctx.fillText(metric.label, x + cardWidth / 2, y + 100);
  });

  // Footer
  ctx.fillStyle = '#94A3B8';
  ctx.font = '16px Inter, sans-serif';
  ctx.fillText('Shared from Psyren', width / 2, height - 40);

  // Convert to blob
  return new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(blob), 'image/png', 1);
  });
}

/**
 * Download share image
 */
export async function downloadShareImage(
  data: Parameters<typeof generateShareImage>[0],
  filename = 'psyren-share.png'
): Promise<void> {
  const blob = await generateShareImage(data);
  if (blob) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  }
}

/**
 * Share image file
 */
export async function shareImageFile(
  blob: Blob,
  filename = 'psyren-share.png',
  options: ShareOptions = {}
): Promise<boolean> {
  const file = new File([blob], filename, { type: 'image/png' });
  
  if (isFileShareSupported()) {
    try {
      await navigator.share({ files: [file] });
      return true;
    } catch {
      // Fall through to fallback
    }
  }

  // Fallback: download
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
  
  return true;
}

/* ==========================================================================
   Helper Functions
   ============================================================================ */

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number
) {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + width - radius, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
  ctx.lineTo(x + width, y + height - radius);
  ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  ctx.lineTo(x + radius, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

/* ==========================================================================
   Social Media Specific Sharing
   ============================================================================ */

export function shareToTwitter(text: string, url?: string): void {
  const tweetText = encodeURIComponent(text + (url ? ` ${url}` : ''));
  window.open(`https://twitter.com/intent/tweet?text=${tweetText}`, '_blank');
}

export function shareToFacebook(url: string): void {
  window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank');
}

export function shareToWhatsApp(text: string, url?: string): void {
  const message = encodeURIComponent(text + (url ? ` ${url}` : ''));
  window.open(`https://wa.me/?text=${message}`, '_blank');
}

export function shareToLinkedIn(url: string, title: string, summary: string): void {
  const params = new URLSearchParams({
    url,
    title,
    summary,
  });
  window.open(`https://www.linkedin.com/sharing/share-offsite/?${params.toString()}`, '_blank');
}

export function shareViaEmail(subject: string, body: string): void {
  const mailto = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  window.location.href = mailto;
}