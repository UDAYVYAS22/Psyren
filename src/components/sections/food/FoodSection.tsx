/* ==========================================================================
   Food Section
   ============================================================================ */

import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { cn } from '../../../utils/cn';
import { Search, Plus, Filter, Mic, Barcode, X, ChevronDown, ChevronUp, Heart, HeartOff, Edit, Trash2, Clock, Calendar } from 'lucide-react';
import { useFoodStore } from '../../../stores/useFoodStore';
import { useProfileStore } from '../../../stores/useProfileStore';
import { FOOD_DATABASE, searchFood, getFoodById } from '../../../data/foodDatabase';
import { MEAL_TYPES } from '../../../data/constants';
import { GlassCard } from '../../ui/GlassCard';
import { ProgressRing } from '../../ui/ProgressRing';
import { BigButton } from '../../ui/BigButton';
import { Badge } from '../../ui/Badge';
import { Chip } from '../../ui/Chip';
import { Input } from '../../ui/Input';
import { Select } from '../../ui/Select';
import { MealCard, MealSection, DailyMealSummary } from '../../ui/MealCard';
import { MealCard as MealCardUI } from '../../ui/MealCard';
import { Modal } from '../../ui/Modal';
import { useFoodStore } from '../../../stores/useFoodStore';

interface FoodSectionProps {
  className?: string;
}

export const FoodSection = ({ className }: FoodSectionProps) => {
  const { t } = useTranslation();
  const { profile, dailyCalorieGoal } = useProfileStore();
  const {
    logs,
    favoriteIds,
    recentIds,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    addLog,
    updateLog,
    deleteLog,
    addFavorite,
    removeFavorite,
    toggleFavorite,
    getLogsByDate,
    getDailySummary,
    clearLogsByDate,
  } = useFoodStore();

  const [activeMeal, setActiveMeal] = useState<'breakfast' | 'lunch' | 'snack' | 'dinner'>('breakfast');
  const [showSearch, setShowSearch] = useState(false);
  const [showBarcode, setShowBarcode] = useState(false);
  const [showVoice, setShowVoice] = useState(false);
  const [selectedFood, setSelectedFood] = useState<string | null>(null);
  const [customAmount, setCustomAmount] = useState('');
  const [showFavorites, setShowFavorites] = useState(false);
  const [showRecent, setShowRecent] = useState(false);

  const today = new Date().toISOString().split('T')[0];
  const dailySummary = useFoodStore.getState().getDailySummary(today, useProfileStore.getState().dailyCalorieGoal);
  const meals = MEAL_TYPES.map(mt => mt.id);
  const mealItems = meals.map(mealType => ({
    type: mealType,
    items: useFoodStore.getState().getLogsByDateAndMeal(today, mealType),
    totalCalories: useFoodStore.getState().getLogsByDateAndMeal(today, mealType).reduce((sum, item) => sum + item.calories, 0),
  }));

  const calorieProgress = dailySummary.calorieGoal > 0
    ? Math.min(100, Math.round((dailySummary.calories / dailySummary.calorieGoal) * 100))
    : 0;

  const handleAddFood = (foodId: string, mealType: string, portionId: string, grams: number) => {
    const food = getFoodById(foodId);
    if (!food) return;

    const portion = food.portionSizes.find(p => p.id === portionId);
    const portionGrams = portion ? grams : (portion?.grams || 100);
    const multiplier = portionGrams / 100;

    const newLog = {
      foodId: food.id,
      foodName: food.name,
      mealType: mealType as 'breakfast' | 'lunch' | 'snack' | 'dinner',
      portionId,
      portionLabel: portion?.label || 'Custom',
      portionGrams,
      calories: Math.round(food.caloriesPer100g * multiplier),
      protein: Math.round(food.proteinPer100g * multiplier * 10) / 10,
      carbs: Math.round(food.carbsPer100g * multiplier * 10) / 10,
      fat: Math.round(food.fatPer100g * multiplier * 10) / 10,
    };

    addLog(newLog);
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  const filteredFoods = searchFood(searchQuery, selectedCategory);

  return (
    <div className="space-y-6">
      {/* Daily Summary Header */}
      <div className="glass-card p-4">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-xl font-bold text-primary glass-text-wrapper">Today's Nutrition</h2>
            <p className="text-sm text-muted glass-text-wrapper">
              {dailySummary.calories.toLocaleString()} / {dailySummary.calorieGoal.toLocaleString()} kcal
            </p>
          </div>
          <ProgressRing
            progress={Math.min(100, Math.round((dailySummary.calories / dailySummary.calorieGoal) * 100))}
            size={60}
            strokeWidth={6}
            color="calories"
            showPercentage
          />
        </div>

        <div className="grid grid-cols-4 gap-3 text-center">
          <div className="glass-card p-3">
            <p className="text-2xl font-bold font-mono text-primary glass-text-wrapper">{dailySummary.calories.toLocaleString()}</p>
            <p className="text-xs text-muted glass-text-wrapper">Calories</p>
          </div>
          <div className="glass-card p-3">
            <p className="text-2xl font-bold font-mono text-primary glass-text-wrapper">{dailySummary.protein.toFixed(1)}g</p>
            <p className="text-xs text-muted glass-text-wrapper">Protein</p>
          </div>
          <div className="glass-card p-3">
            <p className="text-2xl font-bold font-mono text-primary glass-text-wrapper">{dailySummary.carbs.toFixed(1)}g</p>
            <p className="text-xs text-muted glass-text-wrapper">Carbs</p>
          </div>
          <div className="glass-card p-3">
            <p className="text-2xl font-bold font-mono text-primary glass-text-wrapper">{dailySummary.fat.toFixed(1)}g</p>
            <p className="text-xs text-muted glass-text-wrapper">Fat</p>
          </div>
        </div>
      </div>

      {/* Meal Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {MEAL_TYPES.map((meal) => (
          <button
            key={meal.id}
            type="button"
            onClick={() => setActiveMeal(meal.id)}
            className={cn(
              'meal-tab px-4 py-2 rounded-xl font-medium text-sm whitespace-nowrap transition-all',
              'focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-offset-2 focus-visible:ring-accent-water',
              activeMeal === meal.id
                ? 'bg-accent-water/20 text-accent-water border border-accent-water/30'
                : 'text-muted hover:text-primary hover:bg-glass-bg'
            )}
            aria-current={activeMeal === meal.id ? 'page' : undefined}
          >
            {meal.icon && <span className="mr-1">{meal.icon}</span>}
            {t(`meals.${meal.id}`)}
            <span className="ml-2 px-2 py-0.5 text-xs font-bold rounded-full bg-accent-water/20 text-accent-water">
              {useFoodStore.getState().getLogsByDateAndMeal(today, meal.id).length}
            </span>
          </button>
        ))}
      </div>

      {/* Search & Add Food */}
      <div className="flex gap-2 mb-4">
        <Input
          placeholder={t('food.searchPlaceholder')}
          value={searchQuery}
          onChange={(e) => handleSearch(e.target.value)}
          leftIcon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>}
          clearable
          className="flex-1"
        />
        <button
          type="button"
          onClick={() => setShowSearch(true)}
          className="btn btn-primary px-4"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="mr-2">
            <line x1="12" y1="5" x2="12" y2="19"/>
            <line x1="5" y1="12" x2="19" y2="12"/>
          </svg>
          {t('food.addFood')}
        </button>
      </div>

      {/* Food Search Results */}
      {showSearch && (
        <div className="glass-card p-4 max-h-96 overflow-y-auto">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold text-primary glass-text-wrapper">{t('food.searchResults')}</h3>
            <button type="button" onClick={() => setShowSearch(false)} className="p-1.5 rounded-lg text-muted hover:text-primary hover:bg-glass-bg">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </button>
          </div>

          <div className="flex gap-2 mb-3 flex-wrap">
            {['all', 'indian-staples', 'indian-curries', 'indian-snacks', 'vegetables', 'fruits', 'protein', 'dairy', 'snacks'].map(cat => (
              <Chip
                key={cat}
                variant="filter"
                active={selectedCategory === cat}
                onToggle={(active) => setSelectedCategory(active ? cat : null)}
                label={cat}
              />
            ))}
          </div>

          <div className="space-y-2 max-h-64 overflow-y-auto">
            {filteredFoods.length > 0 ? (
              filteredFoods.map(food => (
                <button
                  key={food.id}
                  type="button"
                  onClick={() => setSelectedFood(food.id)}
                  className="w-full flex items-center gap-3 p-3 rounded-xl text-left hover:bg-glass-bg-hover transition-colors"
                >
                  <div className="w-12 h-12 rounded-xl bg-accent-water/15 flex items-center justify-center flex-shrink-0">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-accent-water">
                      <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/>
                      <path d="M7 2v20"/>
                      <path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h4Z"/>
                    </svg>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-primary truncate glass-text-wrapper">{food.name}</p>
                    <p className="text-sm text-muted glass-text-wrapper">
                      {food.caloriesPer100g} kcal/100g • P: {food.proteinPer100g}g C: {food.carbsPer100g}g F: {food.fatPer100g}g
                    </p>
                  </div>
                  <Badge variant="primary" size="sm">{food.caloriesPer100g} kcal</Badge>
                </button>
              ))
            ) : (
              <div className="text-center py-8 text-muted glass-text-wrapper">
                No foods found. Try a different search.
              </div>
            )}
          </div>
        </div>
      )}

      {/* Selected Food Detail Modal */}
      {selectedFood && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="glass-card max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-4 border-b border-glass-border">
              <h3 className="font-semibold text-primary glass-text-wrapper">{t('food.addFood')}</h3>
              <button type="button" onClick={() => setSelectedFood(null)} className="p-2 rounded-lg text-muted hover:text-primary hover:bg-glass-bg">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
              </button>
            </div>

            <div className="p-4 space-y-4 max-h-[60vh] overflow-y-auto">
              {(() => {
                const food = FOOD_DATABASE.find(f => f.id === selectedFood);
                if (!food) return null;

                return (
                  <div>
                    <div className="flex items-center gap-3">
                      <div className="w-16 h-16 rounded-xl bg-accent-water/15 flex items-center justify-center">
                        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-accent-water">
                          <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/>
                          <path d="M7 2v20"/>
                          <path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h4Z"/>
                        </svg>
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-primary glass-text-wrapper">{food.name}</h3>
                        <p className="text-sm text-muted glass-text-wrapper">{food.caloriesPer100g} kcal/100g</p>
                      </div>
                    </div>

                    <div className="glass-card p-3">
                      <label className="block text-sm font-medium text-primary mb-2 glass-text-wrapper">Portion</label>
                      <div className="flex flex-wrap gap-2">
                        {food.portionSizes.map(portion => (
                          <button
                            key={portion.id}
                            type="button"
                            onClick={() => handleAddFood(food.id, 'breakfast', portion.id, portion.grams)}
                            className="px-3 py-2 rounded-xl text-sm font-medium transition-colors
                              bg-glass-bg border border-glass-border text-primary hover:bg-accent-water/10 hover:border-accent-water/30"
                          >
                            {portion.label} ({portion.grams}g)
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <input
                        type="number"
                        placeholder="Custom grams"
                        className="input flex-1 text-center"
                        min="1"
                        max="2000"
                        onChange={(e) => setCustomAmount(e.target.value)}
                      />
                      <button
                        type="button"
                        onClick={() => handleAddFood(food.id, 'breakfast', 'custom', parseInt(customAmount))}
                        disabled={!customAmount}
                        className="btn btn-primary px-4"
                      >
                        Add
                      </button>
                    </div>
                  </div>
                );
              })()}
            </div>
          </div>
        </div>
      )}

      {/* Meal Sections */}
      <div className="space-y-4">
        {MEAL_TYPES.map(meal => (
          <MealSection
            key={meal.id}
            mealType={meal.id}
            items={useFoodStore.getState().getLogsByDateAndMeal(today, meal.id)}
            totalCalories={useFoodStore.getState().getLogsByDateAndMeal(today, meal.id).reduce((sum, item) => sum + item.calories, 0)}
            calorieGoal={Math.round(dailyCalorieGoal / 4)}
            onRemove={deleteLog}
            onEdit={(item) => {
              // Edit logic
            }}
            onToggleFavorite={toggleFavorite}
            getFavorites={() => favoriteIds}
            showAddButton
            onAddFood={() => {
              setActiveMeal(meal.id);
              setShowSearch(true);
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default FoodSection;