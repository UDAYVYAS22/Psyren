/* ==========================================================================
   Insights Section
   ============================================================================ */

import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { cn } from '../../../utils/cn';
import { Lightbulb, Share2, Download, ChevronDown, ChevronUp, Calendar, Clock, TrendingUp, TrendingDown, Target, Award, Sparkles, FileText } from 'lucide-react';
import { useInsightsStore } from '../../../stores/useInsightsStore';
import { useProfileStore } from '../../../stores/useProfileStore';
import { useFoodStore } from '../../../stores/useFoodStore';
import { useWaterStore } from '../../../stores/useWaterStore';
import { useWorkoutStore } from '../../../stores/useWorkoutStore';
import { useSleepStore } from '../../../stores/useSleepStore';
import { useMoodStore } from '../../../stores/useMoodStore';
import { GlassCard } from '../../ui/GlassCard';
import { ProgressRing } from '../../ui/ProgressRing';
import { BigButton } from '../../ui/BigButton';
import { Badge } from '../../ui/Badge';
import { Modal } from '../../ui/Modal';
import { SMART_SUGGESTIONS } from '../../../data/insightsTemplates';

// Suggestion Type Icons
const SuggestionIcons = {
  water: (
    <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/>
  ),
  food: (
    <>
      <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/>
      <path d="M7 2v20"/>
      <path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h4Z"/>
    </>
  ),
  workout: (
    <>
      <path d="M22 12h-4l-3 9h6v6"/>
      <path d="M22 12l-3-9h6v6"/>
      <path d="M14 12l-3-9h6v6"/>
      <path d="M14 12h-4l-3 9h6v6"/>
    </>
  ),
  sleep: (
    <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/>
  ),
  mood: (
    <>
      <circle cx="12" cy="12" r="10"/>
      <path d="M8 14s1.5 2 4 2 4-2 4-2"/>
      <line x1="9" y1="9" x2="9.01" y2="9"/>
      <line x1="15" y1="9" x2="15.01" y2="9"/>
    </>
  ),
  medicine: (
    <>
      <path d="M12 2L2 7l10 5 10-5-10-5z"/>
      <path d="M2 17l10 5 10-5"/>
      <path d="M2 12l10 5 10-5"/>
    </>
  ),
  general: (
    <>
      <circle cx="12" cy="12" r="10"/>
      <line x1="12" y1="16" x2="12" y2="12"/>
      <line x1="12" y1="8" x2="12.01" y2="8"/>
    </>
  ),
};

interface InsightsSectionProps {
  className?: string;
}

export const InsightsSection = ({ className }: InsightsSectionProps) => {
  const { t } = useTranslation();
  const { profile } = useProfileStore();
  const { weeklySummary, generateSummary } = useInsightsStore();

  const [showShare, setShowShare] = useState(false);
  const [selectedPeriod, setSelectedPeriod] = useState<'week' | 'month' | 'year'>('week');
  const [expandedInsights, setExpandedInsights] = useState<string[]>([]);

  // Mock data for demo
  const insights = [
    {
      id: 'water-improved',
      type: 'improvement',
      title: 'Water intake improved',
      description: 'You drank 15% more water this week compared to last week. Great job staying hydrated!',
      metric: 'water',
      value: 1850,
      change: 15,
    },
    {
      id: 'workout-streak',
      type: 'achievement',
      title: 'Workout streak',
      description: 'You\'ve worked out 5 days in a row! Keep the momentum going.',
      metric: 'workout',
      value: 5,
      change: 100,
    },
    {
      id: 'calorie-pattern',
      type: 'pattern',
      title: 'Weekend calorie spike',
      description: 'You tend to eat 300 more calories on weekends. Consider planning lighter meals.',
      metric: 'calories',
      value: 300,
      change: 20,
    },
    {
      id: 'sleep-consistency',
      type: 'improvement',
      title: 'Better sleep schedule',
      description: 'Your bedtime has become more consistent this week. Your body will thank you!',
      metric: 'sleep',
      value: 7.5,
      change: 10,
    },
  ];

  const suggestions = SMART_SUGGESTIONS.slice(0, 4);

  const handleExport = () => {
    // Export logic would go here
  };

  const handleShare = () => {
    setShowShare(true);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-primary glass-text-wrapper">Insights</h2>
          <p className="text-muted glass-text-wrapper">Your personalized health analysis</p>
        </div>
        <div className="flex gap-2">
          <button type="button" onClick={handleExport} className="btn btn-secondary">
            <Download className="w-4 h-4 mr-2" /> Export
          </button>
          <button type="button" onClick={handleShare} className="btn btn-primary">
            <Share2 className="w-4 h-4 mr-2" /> Share
          </button>
        </div>
      </div>

      {/* Period Selector */}
      <div className="flex gap-2 mb-6">
        {['week', 'month', 'year'].map(period => (
          <button
            key={period}
            type="button"
            onClick={() => setSelectedPeriod(period as 'week' | 'month' | 'year')}
            className={cn(
              'px-4 py-2 rounded-xl font-medium transition-colors',
              selectedPeriod === period
                ? 'bg-accent-water/20 text-accent-water'
                : 'text-muted hover:text-primary hover:bg-glass-bg'
            )}
          >
            {period.charAt(0).toUpperCase() + period.slice(1)}
          </button>
        ))}
      </div>

      {/* Weekly Summary Card */}
      <GlassCard className="p-5">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h2 className="text-xl font-bold text-primary glass-text-wrapper">Weekly Summary</h2>
            <p className="text-sm text-muted glass-text-wrapper">Week of {new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</p>
          </div>
          <Badge variant="success" size="sm" dot>Updated today</Badge>
        </div>

        <p className="text-muted glass-text-wrapper mb-4 leading-relaxed">
          You drank more water this week. Great job! Your average daily intake was 1.85L, up 15% from last week. 
          You completed 4 workouts, burning approximately 1,200 calories. 
          Your sleep improved - you averaged 7.2 hours per night, up from 6.8 hours last week.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
          <div className="glass-card p-3 text-center">
            <p className="text-2xl font-bold font-mono text-primary glass-text-wrapper">1.85L</p>
            <p className="text-xs text-muted glass-text-wrapper">Avg Water</p>
          </div>
          <div className="glass-card p-3 text-center">
            <p className="text-2xl font-bold font-mono text-primary glass-text-wrapper">4</p>
            <p className="text-xs text-muted glass-text-wrapper">Workouts</p>
          </div>
          <div className="glass-card p-3 text-center">
            <p className="text-2xl font-bold font-mono text-primary glass-text-wrapper">7.2h</p>
            <p className="text-xs text-muted glass-text-wrapper">Avg Sleep</p>
          </div>
          <div className="glass-card p-3 text-center">
            <p className="text-2xl font-bold font-mono text-primary glass-text-wrapper">2,150</p>
            <p className="text-xs text-muted glass-text-wrapper">Avg Calories</p>
          </div>
        </div>

        <div className="flex gap-2">
          <button type="button" onClick={handleShare} className="btn btn-primary flex-1">
            <Share2 className="w-4 h-4 mr-2" /> Share Summary
          </button>
          <button type="button" className="btn btn-secondary">
            <Download className="w-4 h-4 mr-2" /> Export Data
          </button>
        </div>
      </GlassCard>

      {/* Key Insights */}
      <GlassCard>
        <h3 className="font-semibold text-primary mb-4 glass-text-wrapper">Key Insights</h3>
        <div className="space-y-3">
          {insights.map(insight => (
            <div key={insight.id} className="glass-card p-4">
              <div className="flex items-start gap-3">
                <div className={cn(
                  'w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0',
                  insight.type === 'improvement' && 'bg-accent-success/20 text-accent-success',
                  insight.type === 'achievement' && 'bg-accent-workout/20 text-accent-workout',
                  insight.type === 'pattern' && 'bg-accent-calories/20 text-accent-calories',
                )} aria-hidden="true">
                  {insight.type === 'improvement' && <TrendingUp className="w-5 h-5 text-accent-success" />}
                  {insight.type === 'achievement' && <Award className="w-5 h-5 text-accent-workout" />}
                  {insight.type === 'pattern' && <Target className="w-5 h-5 text-accent-calories" />}
                  {insight.type === 'improvement' && insight.metric === 'sleep' && <Sparkles className="w-5 h-5 text-accent-success" />}
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-primary glass-text-wrapper">{insight.title}</h4>
                  <p className="text-sm text-muted glass-text-wrapper mt-1">{insight.description}</p>
                  <div className="mt-2 flex items-center gap-3 text-sm">
                    <span className="text-muted glass-text-wrapper">{insight.metric}: {insight.value}</span>
                    {insight.change > 0 && (
                      <span className="text-accent-success font-medium flex items-center gap-1">
                        <TrendingUp className="w-3 h-3" /> +{insight.change}%
                      </span>
                    )}
                    {insight.change < 0 && (
                      <span className="text-accent-alert font-medium flex items-center gap-1">
                        <TrendingDown className="w-3 h-3" /> {insight.change}%
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </GlassCard>

      {/* Smart Suggestions */}
      <GlassCard>
        <h3 className="font-semibold text-primary mb-4 glass-text-wrapper">Smart Suggestions</h3>
        <div className="space-y-3">
          {suggestions.map(suggestion => (
            <div key={suggestion.id} className="glass-card p-4 flex items-start gap-3">
              <div className={cn(
                'w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0',
                suggestion.type === 'water' && 'bg-accent-water/20 text-accent-water',
                suggestion.type === 'food' && 'bg-accent-calories/20 text-accent-calories',
                suggestion.type === 'workout' && 'bg-accent-workout/20 text-accent-workout',
                suggestion.type === 'sleep' && 'bg-accent-sleep/20 text-accent-sleep',
                suggestion.type === 'mood' && 'bg-accent-mood/20 text-accent-mood',
                suggestion.type === 'medicine' && 'bg-accent-medicine/20 text-accent-medicine',
                suggestion.type === 'general' && 'bg-accent-water/20 text-accent-water',
              )} aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
                  {suggestion.type === 'water' && SuggestionIcons.water}
                  {suggestion.type === 'food' && SuggestionIcons.food}
                  {suggestion.type === 'workout' && SuggestionIcons.workout}
                  {suggestion.type === 'sleep' && SuggestionIcons.sleep}
                  {suggestion.type === 'mood' && SuggestionIcons.mood}
                  {suggestion.type === 'medicine' && SuggestionIcons.medicine}
                  {suggestion.type === 'general' && SuggestionIcons.general}
                </svg>
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-primary glass-text-wrapper">{suggestion.title}</h4>
                <p className="text-sm text-muted glass-text-wrapper mt-1">{suggestion.description}</p>
                <button type="button" className="mt-2 text-sm font-medium text-accent-water hover:underline">
                  {suggestion.actionText}
                </button>
              </div>
            </div>
          ))}
        </div>
      </GlassCard>

      {/* Achievements This Week */}
      <GlassCard>
        <h3 className="font-semibold text-primary mb-4 glass-text-wrapper">Achievements This Week</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { icon: Target, label: 'Calorie Goal', value: '4/7 days', color: 'accent-calories' },
            { icon: Droplet, label: 'Water Goal', value: '6/7 days', color: 'accent-water' },
            { icon: Dumbbell, label: 'Workouts', value: '4 sessions', color: 'accent-workout' },
            { icon: Moon, label: 'Sleep Goal', value: '5/7 nights', color: 'accent-sleep' },
          ].map((achievement, i) => (
            <GlassCard key={i} className="p-4 text-center">
              <div className={cn('w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-2', `bg-${achievement.color}/20`, `text-${achievement.color}`)} aria-hidden="true">
                <achievement.icon className="w-6 h-6" />
              </div>
              <p className="font-semibold text-primary glass-text-wrapper">{achievement.label}</p>
              <p className="text-sm text-muted glass-text-wrapper">{achievement.value}</p>
            </GlassCard>
          ))}
        </div>
      </GlassCard>
    </div>
  );
};

export default InsightsSection;