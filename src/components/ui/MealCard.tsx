/* ==========================================================================
   MealCard Component
   ============================================================================ */

import { forwardRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../../utils/cn';
import { X, ChevronDown, ChevronUp, Edit, Trash2, Heart, HeartOff } from 'lucide-react';
import type { LoggedFoodItem, FoodItem } from '../../types';

interface MealCardProps {
  item: LoggedFoodItem;
  onRemove?: (id: string) => void;
  onEdit?: (item: LoggedFoodItem) => void;
  onToggleFavorite?: (foodId: string) => void;
  isFavorite?: boolean;
  showMacros?: boolean;
  compact?: boolean;
  className?: string;
}

export const MealCard = forwardRef<HTMLDivElement, MealCardProps>(
  ({
    item,
    onRemove,
    onEdit,
    onToggleFavorite,
    isFavorite = false,
    showMacros = true,
    compact = false,
    className,
  }, ref) => {
    const [expanded, setExpanded] = useState(!compact);

    const caloriesColor = item.calories > 400 ? 'text-accent-alert' : item.calories > 200 ? 'text-accent-calories' : 'text-primary';

    return (
      <motion.div
        ref={ref}
        className={cn(
          'meal-card glass-card overflow-hidden transition-all duration-200',
          compact && 'p-3',
          !compact && 'p-4',
          className
        )}
        initial={{ opacity: 0, y: 10, height: 0 }}
        animate={{ opacity: 1, y: 0, height: 'auto' }}
        exit={{ opacity: 0, y: -10, height: 0 }}
        layout
      >
        <div className="flex items-start gap-3">
          {/* Food Icon/Color Indicator */}
          <div
            className={cn(
              'flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center',
              'bg-accent-water/15'
            )}
            aria-hidden="true"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-accent-water">
              <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" />
              <path d="M7 2v20" />
              <path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h4Z" />
            </svg>
          </div>

          {/* Main Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between gap-2">
              <div className="flex-1 min-w-0">
                <h4 className="font-semibold text-primary truncate glass-text-wrapper">
                  {item.foodName}
                </h4>
                <p className="text-sm text-muted glass-text-wrapper">
                  {item.portionLabel} ({item.portionGrams}g)
                </p>
              </div>
              <div className="flex items-center gap-1">
                {onToggleFavorite && (
                  <button
                    type="button"
                    onClick={() => onToggleFavorite?.(item.foodId)}
                    className="p-1.5 rounded-lg text-muted hover:text-accent-alert hover:bg-glass-bg transition-colors"
                    aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
                    aria-pressed={isFavorite}
                  >
                    {isFavorite ? (
                      <Heart className="w-5 h-5 fill-current text-accent-alert" aria-hidden="true" />
                    ) : (
                      <HeartOff className="w-5 h-5" aria-hidden="true" />
                    )}
                  </button>
                )}
                {onEdit && (
                  <button
                    type="button"
                    onClick={() => onEdit?.(item)}
                    className="p-1.5 rounded-lg text-muted hover:text-primary hover:bg-glass-bg transition-colors"
                    aria-label="Edit portion"
                  >
                    <Edit className="w-5 h-5" aria-hidden="true" />
                  </button>
                )}
                {onRemove && (
                  <button
                    type="button"
                    onClick={() => onRemove?.(item.id)}
                    className="p-1.5 rounded-lg text-muted hover:text-accent-alert hover:bg-glass-bg transition-colors"
                    aria-label="Remove item"
                  >
                    <Trash2 className="w-5 h-5" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>

            {/* Macros */}
            {showMacros && (
              <div className="mt-2 flex flex-wrap gap-3 text-sm">
                <span className={cn('font-mono font-semibold', caloriesColor, 'glass-text-wrapper')}>
                  {item.calories} kcal
                </span>
                <span className="text-muted glass-text-wrapper">
                  P: {item.protein.toFixed(1)}g
                </span>
                <span className="text-muted glass-text-wrapper">
                  C: {item.carbs.toFixed(1)}g
                </span>
                <span className="text-muted glass-text-wrapper">
                  F: {item.fat.toFixed(1)}g
                </span>
              </div>
            )}

            {/* Expandable Details */}
            <AnimatePresence>
              {expanded && !compact && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-3 pt-3 border-t border-glass-border"
                >
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div className="text-muted glass-text-wrapper">Protein</div>
                    <div className="font-mono font-medium text-primary glass-text-wrapper">{item.protein.toFixed(1)}g</div>
                    <div className="text-muted glass-text-wrapper">Carbs</div>
                    <div className="font-mono font-medium text-primary glass-text-wrapper">{item.carbs.toFixed(1)}g</div>
                    <div className="text-muted glass-text-wrapper">Fat</div>
                    <div className="font-mono font-medium text-primary glass-text-wrapper">{item.fat.toFixed(1)}g</div>
                    <div className="text-muted glass-text-wrapper">Logged</div>
                    <div className="font-mono font-medium text-primary glass-text-wrapper">
                      {new Date(item.loggedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Expand Toggle */}
          {!compact && (
            <button
              type="button"
              onClick={() => setExpanded(!expanded)}
              className="flex-shrink-0 p-1.5 rounded-lg text-muted hover:text-primary hover:bg-glass-bg transition-colors"
              aria-label={expanded ? 'Collapse details' : 'Expand details'}
              aria-expanded={expanded}
            >
              {expanded ? (
                <ChevronUp className="w-5 h-5" aria-hidden="true" />
              ) : (
                <ChevronDown className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          )}
        </div>
      </motion.div>
    );
  }
);

MealCard.displayName = 'MealCard';

/* ==========================================================================
   MealSection (for grouping meals by type)
   ============================================================================ */

interface MealSectionProps {
  mealType: 'breakfast' | 'lunch' | 'snack' | 'dinner';
  items: LoggedFoodItem[];
  totalCalories: number;
  calorieGoal: number;
  onRemove?: (id: string) => void;
  onEdit?: (item: LoggedFoodItem) => void;
  onToggleFavorite?: (foodId: string) => void;
  getFavorites?: () => string[];
  collapsed?: boolean;
  onToggleCollapse?: () => void;
  showAddButton?: boolean;
  onAddFood?: () => void;
  className?: string;
}

const MEAL_ICONS = {
  breakfast: '☀️',
  lunch: '🌤️',
  snack: '🍪',
  dinner: '🌙',
};

const MEAL_LABELS = {
  breakfast: 'Breakfast',
  lunch: 'Lunch',
  snack: 'Snack',
  dinner: 'Dinner',
};

export const MealSection = ({
  mealType,
  items,
  totalCalories,
  calorieGoal,
  onRemove,
  onEdit,
  onToggleFavorite,
  getFavorites,
  collapsed = false,
  onToggleCollapse,
  showAddButton = true,
  onAddFood,
  className,
}: MealSectionProps) => {
  const [isCollapsed, setIsCollapsed] = useState(collapsed);
  const favorites = getFavorites?.() || [];

  const handleToggleCollapse = () => {
    const newCollapsed = !isCollapsed;
    setIsCollapsed(newCollapsed);
    onToggleCollapse?.();
  };

  const isFavorite = (foodId: string) => favorites.includes(foodId);

  const percentage = calorieGoal > 0 ? Math.round((totalCalories / calorieGoal) * 100) : 0;

  return (
    <motion.div
      className={cn('meal-section glass-card overflow-hidden', className)}
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: 'auto' }}
    >
      {/* Section Header */}
      <button
        type="button"
        onClick={handleToggleCollapse}
        className="w-full flex items-center justify-between gap-4 p-4 hover:bg-glass-bg-hover rounded-xl transition-colors"
        aria-expanded={!isCollapsed}
        aria-controls={`${mealType}-items`}
      >
        <div className="flex items-center gap-3 flex-1">
          <span className="text-2xl" aria-hidden="true">{MEAL_ICONS[mealType]}</span>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-primary glass-text-wrapper">{MEAL_LABELS[mealType]}</h3>
            <p className="text-sm text-muted glass-text-wrapper">
              {items.length} item{items.length !== 1 ? 's' : ''} • {totalCalories} kcal
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="text-right">
            <p className="font-mono font-semibold text-primary glass-text-wrapper">{totalCalories} kcal</p>
            <p className="text-xs text-muted glass-text-wrapper">{percentage}% of meal budget</p>
          </div>
          
          <ChevronDown
            className={cn('w-5 h-5 text-muted transition-transform', isCollapsed && 'rotate-180')}
            aria-hidden="true"
          />
        </div>
      </button>

      {/* Items List */}
      <AnimatePresence>
        {!isCollapsed && (
          <motion.div
            id={`${mealType}-items`}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-4 space-y-2">
              {items.length > 0 ? (
                items.map((item) => (
                  <MealCard
                    key={item.id}
                    item={item}
                    onRemove={onRemove}
                    onEdit={onEdit}
                    onToggleFavorite={onToggleFavorite}
                    isFavorite={isFavorite(item.foodId)}
                    showMacros={true}
                  />
                ))
              ) : (
                <div className="py-6 text-center">
                  <p className="text-muted glass-text-wrapper">No items logged yet</p>
                  {showAddButton && onAddFood && (
                    <button
                      type="button"
                      onClick={onAddFood}
                      className="mt-3 btn btn-primary text-sm"
                    >
                      Add Food
                    </button>
                  )}
                </div>
              )}
            </div>

            {/* Add Food Button */}
            {showAddButton && onAddFood && (
              <button
                type="button"
                onClick={onAddFood}
                className="w-full mt-3 btn btn-secondary"
              >
                + Add Food to {MEAL_LABELS[mealType].toLowerCase()}
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

/* ==========================================================================
   DailyMealSummary
   ============================================================================ */

interface DailyMealSummaryProps {
  meals: Record<'breakfast' | 'lunch' | 'snack' | 'dinner', LoggedFoodItem[]>;
  calorieGoal: number;
  onRemove?: (id: string) => void;
  onEdit?: (item: LoggedFoodItem) => void;
  onToggleFavorite?: (foodId: string) => void;
  getFavorites?: () => string[];
  onAddFood?: (mealType: 'breakfast' | 'lunch' | 'snack' | 'dinner') => void;
}

export const DailyMealSummary = ({
  meals,
  calorieGoal,
  onRemove,
  onEdit,
  onToggleFavorite,
  getFavorites,
  onAddFood,
}: DailyMealSummaryProps) => {
  const totalCalories = Object.values(meals).flat().reduce((sum, item) => sum + item.calories, 0);
  const remaining = Math.max(0, calorieGoal - totalCalories);

  return (
    <div className="space-y-4">
      {/* Overall Progress */}
      <div className="glass-card p-4">
        <div className="flex items-center justify-between gap-4 mb-4">
          <div>
            <h3 className="font-semibold text-primary glass-text-wrapper">Today's Nutrition</h3>
            <p className="text-sm text-muted glass-text-wrapper">
              {totalCalories} / {calorieGoal} kcal
            </p>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold font-mono text-primary glass-text-wrapper">{totalCalories}</p>
            <p className="text-sm text-muted glass-text-wrapper">kcal consumed</p>
          </div>
        </div>

        <div className="h-3 bg-glass-bg rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-accent-calories rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${Math.min(100, (totalCalories / calorieGoal) * 100)}%` }}
            transition={{ duration: 1, ease: [0.34, 1.56, 0.64, 1] }}
          />
        </div>

        <div className="flex justify-between text-sm text-muted mt-2 glass-text-wrapper">
          <span>Used: {Math.round((totalCalories / calorieGoal) * 100)}%</span>
          <span>Remaining: {remaining} kcal</span>
        </div>
      </div>

      {/* Meal Sections */}
      <div className="space-y-3">
        {(['breakfast', 'lunch', 'snack', 'dinner'] as const).map((mealType) => (
          <MealSection
            key={mealType}
            mealType={mealType}
            items={meals[mealType]}
            totalCalories={meals[mealType].reduce((sum, item) => sum + item.calories, 0)}
            calorieGoal={Math.round(calorieGoal / 4)} // Rough per-meal budget
            onRemove={onRemove}
            onEdit={onEdit}
            onToggleFavorite={onToggleFavorite}
            getFavorites={getFavorites}
            showAddButton={!!onAddFood}
            onAddFood={() => onAddFood?.(mealType)}
          />
        ))}
      </div>
    </div>
  );
};