/* ==========================================================================
   Wellness Wallet Section
   ============================================================================ */

import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { cn } from '../../../utils/cn';
import { ShoppingCart, Dumbbell, Pill, Hospital, MoreHorizontal, Plus, Trash2, Edit, Filter, Download, Calendar, DollarSign, TrendingUp, TrendingDown } from 'lucide-react';
import { useWellnessWalletStore } from '../../../stores/useWellnessWalletStore';
import { GlassCard } from '../../ui/GlassCard';
import { ProgressRing } from '../../ui/ProgressRing';
import { BigButton } from '../../ui/BigButton';
import { Badge } from '../../ui/Badge';
import { Modal } from '../../ui/Modal';
import { Input } from '../../ui/Input';
import { Select } from '../../ui/Select';
import { SPEND_CATEGORIES } from '../../../data/constants';

interface WellnessWalletSectionProps {
  className?: string;
}

export const WellnessWalletSection = ({ className }: WellnessWalletSectionProps) => {
  const { t } = useTranslation();
  const {
    entries,
    monthlyBudgets,
    currentMonth,
    getMonthlyBudget,
    getEntriesByMonth,
    getEntriesByCategory,
    addEntry,
    setMonthlyBudget,
  } = useWellnessWalletStore();

  const [showAddModal, setShowAddModal] = useState(false);
  const [showBudgetModal, setShowBudgetModal] = useState(false);
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [filterMonth, setFilterMonth] = useState<string>(new Date().toISOString().split('T')[0].substring(0, 7));
  const [showExport, setShowExport] = useState(false);

  const [formData, setFormData] = useState({
    category: 'groceries' as 'groceries' | 'gym' | 'supplements' | 'medical' | 'other',
    amount: '',
    description: '',
    date: new Date().toISOString().split('T')[0],
  });

  const budget = getMonthlyBudget(filterMonth);
  const monthEntries = getEntriesByMonth(filterMonth);
  const budgetProgress = budget.totalBudget > 0 ? (budget.spent / budget.totalBudget) * 100 : 0;

  const categoryTotals: Record<string, number> = {};
  monthEntries.forEach(entry => {
    categoryTotals[entry.category] = (categoryTotals[entry.category] || 0) + entry.amount;
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const amountInPaise = Math.round(parseFloat(formData.amount) * 100);
    if (amountInPaise > 0) {
      useWellnessWalletStore.getState().addEntry({
        ...formData,
        amount: amountInPaise,
      });
      setFormData({ ...formData, amount: '', description: '' });
      setShowAddModal(false);
    }
  };

  const handleBudgetSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Budget setting logic would go here
    setShowBudgetModal(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-primary glass-text-wrapper">Wellness Wallet</h2>
          <p className="text-muted glass-text-wrapper">Track your wellness spending</p>
        </div>
        <div className="flex gap-2">
          <button type="button" onClick={() => setShowBudgetModal(true)} className="btn btn-secondary">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="mr-2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            Set Budget
          </button>
          <button type="button" onClick={() => setShowAddModal(true)} className="btn btn-primary">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="mr-2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            Add Expense
          </button>
        </div>
      </div>

      {/* Budget Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <GlassCard className="p-5 text-center">
          <div className="text-3xl font-bold font-mono text-primary glass-text-wrapper mb-1">
            {budget.totalBudget > 0 ? (budget.totalBudget / 100).toLocaleString() : '--'}
          </div>
          <p className="text-sm text-muted glass-text-wrapper">Monthly Budget</p>
          <ProgressRing progress={Math.min(100, budgetProgress)} size={50} strokeWidth={6} color="water" showPercentage />
        </GlassCard>

        <GlassCard className="p-5 text-center">
          <div className="text-3xl font-bold font-mono text-primary glass-text-wrapper mb-1">
            {(budget.spent / 100).toLocaleString()}
          </div>
          <p className="text-sm text-muted glass-text-wrapper">Spent</p>
          <p className="text-xs text-muted glass-text-wrapper mt-1">{budgetProgress.toFixed(0)}% of budget</p>
        </GlassCard>

        <GlassCard className="p-5 text-center">
          <div className="text-3xl font-bold font-mono text-primary glass-text-wrapper mb-1">
            {(budget.remaining / 100).toLocaleString()}
          </div>
          <p className="text-sm text-muted glass-text-wrapper">Remaining</p>
          <Badge variant={budget.remaining >= 0 ? 'success' : 'alert'} size="sm" dot>
            {budget.remaining >= 0 ? 'Under budget' : 'Over budget'}
          </Badge>
        </GlassCard>

        <GlassCard className="p-5 text-center">
          <div className="text-3xl font-bold font-mono text-primary glass-text-wrapper mb-1">
            {(budget.spent / 100 / new Date().getDate()).toFixed(0)}
          </div>
          <p className="text-sm text-muted glass-text-wrapper">Daily Average</p>
          <p className="text-xs text-muted glass-text-wrapper mt-1">Projected: {(budget.spent / 100 / new Date().getDate() * 30).toFixed(0)}/month</p>
        </GlassCard>
      </div>

      {/* Budget Ring & Category Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <GlassCard>
          <h3 className="font-semibold text-primary mb-4 glass-text-wrapper">Budget Overview</h3>
          <div className="flex items-center justify-center">
            <ProgressRing
              progress={Math.min(100, budgetProgress)}
              size={140}
              strokeWidth={12}
              color="water"
              showPercentage
              label="Budget Used"
            />
          </div>
          <div className="mt-4 grid grid-cols-2 gap-4 text-center">
            <div>
              <p className="text-2xl font-bold font-mono text-primary glass-text-wrapper">{(budget.totalBudget / 100).toLocaleString()}</p>
              <p className="text-sm text-muted glass-text-wrapper">Total Budget</p>
            </div>
            <div>
              <p className="text-2xl font-bold font-mono text-primary glass-text-wrapper">{(budget.remaining / 100).toLocaleString()}</p>
              <p className="text-sm text-muted glass-text-wrapper">Remaining</p>
            </div>
          </div>
        </GlassCard>

        <GlassCard>
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-primary glass-text-wrapper">Category Breakdown</h3>
            <Select value={filterCategory} onChange={setFilterCategory} options={[{value: 'all', label: 'All'}, ...SPEND_CATEGORIES.map(c => ({value: c.id, label: c.label}))]} size="sm" className="w-40" />
          </div>
          <div className="space-y-3">
            {SPEND_CATEGORIES
              .filter(c => filterCategory === 'all' || c.id === filterCategory)
              .filter(c => (categoryTotals[c.id] || 0) > 0 || budget.categories[c.id].budget > 0)
              .map(category => {
                const spent = categoryTotals[category.id] || 0;
                const budgeted = budget.categories[category.id].budget;
                const progress = budgeted > 0 ? (spent / budgeted) * 100 : 0;
                return (
                  <div key={category.id} className="flex items-center gap-4 p-3 rounded-xl glass-card">
                    <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center', `bg-${category.color}/20`, `text-${category.color}`)} aria-hidden="true">
                      <category.icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-primary glass-text-wrapper truncate">{category.label}</p>
                      <div className="flex items-center gap-2 text-sm">
                        <span className="font-mono font-medium text-primary glass-text-wrapper">{(spent / 100).toLocaleString()}</span>
                        <span className="text-muted glass-text-wrapper">/</span>
                        <span className="text-muted glass-text-wrapper">{(budgeted / 100).toLocaleString()}</span>
                      </div>
                      <div className="h-2 bg-glass-bg rounded-full overflow-hidden mt-1 flex-1 max-w-xs">
                        <div className="h-full rounded-full" style={{ backgroundColor: category.color, width: `${Math.min(100, progress)}%` }} />
                      </div>
                    </div>
                    <span className={cn('text-sm font-medium', progress > 100 ? 'text-accent-alert' : 'text-primary', 'glass-text-wrapper')}>
                      {progress.toFixed(0)}%
                    </span>
                  </div>
                );
              })}
          </div>
        </GlassCard>
      </div>

      {/* Recent Expenses */}
      <GlassCard>
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-primary glass-text-wrapper">Recent Expenses</h3>
          <div className="flex items-center gap-2">
            <Select value={filterMonth} onChange={setFilterMonth} options={[
              {value: new Date().toISOString().split('T')[0].substring(0, 7), label: 'This Month'},
              ...Array.from({length: 12}, (_, i) => {
                const date = new Date();
                date.setMonth(date.getMonth() - i);
                return {value: date.toISOString().split('T')[0].substring(0, 7), label: date.toLocaleDateString('en-US', {month: 'long', year: 'numeric'})};
              })
            ]} size="sm" className="w-48" />
          </div>
        </div>

        <div className="space-y-2 max-h-96 overflow-y-auto">
          {monthEntries.length > 0 ? (
            monthEntries
              .slice()
              .sort((a, b) => b.date.localeCompare(a.date))
              .map((entry) => {
                const category = SPEND_CATEGORIES.find((c) => c.id === entry.category);
                return (
                  <div key={entry.id} className="flex items-center justify-between p-3 rounded-xl glass-card hover:bg-glass-bg-hover transition-colors">
                    <div className="flex items-center gap-3">
                      <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center', `bg-${category?.color}/20`, `text-${category?.color}`)} aria-hidden="true">
                        {category?.icon}
                      </div>
                      <div>
                        <p className="font-medium text-primary glass-text-wrapper">{entry.description || category?.label}</p>
                        <p className="text-sm text-muted glass-text-wrapper">{entry.date} • {category?.label}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-mono font-semibold text-primary glass-text-wrapper">{(entry.amount / 100).toLocaleString()}</span>
                      <div className="flex items-center gap-1">
                        <button type="button" onClick={() => { /* edit */ }} className="p-1.5 rounded-lg text-muted hover:text-primary hover:bg-glass-bg"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5a2.121 2.121 0 0 1 3 3L16.5 10"/></svg></button>
                        <button type="button" onClick={() => { /* delete */ }} className="p-1.5 rounded-lg text-muted hover:text-accent-alert hover:bg-glass-bg"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg></button>
                      </div>
                    </div>
                  </div>
                );
              })
          ) : (
            <div className="text-center py-8">
              <p className="text-muted glass-text-wrapper">No expenses this month</p>
              <button type="button" onClick={() => setShowAddModal(true)} className="btn btn-primary mt-3">Add Expense</button>
            </div>
          )}
        </div>
      </GlassCard>

      {/* Add Expense Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="glass-card max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-4 border-b border-glass-border sticky top-0 bg-glass-bg/95 backdrop-blur z-10">
              <h3 className="font-semibold text-primary glass-text-wrapper">Add Expense</h3>
              <button type="button" onClick={() => setShowAddModal(false)} className="p-2 rounded-lg text-muted hover:text-primary hover:bg-glass-bg">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-4 space-y-4 max-h-[70vh] overflow-y-auto">
              <div>
                <label className="block text-sm font-medium text-primary mb-2 glass-text-wrapper">Category</label>
                <Select value={formData.category} onChange={v => setFormData({...formData, category: v as any})} options={SPEND_CATEGORIES.map(c => ({value: c.id, label: c.label}))} size="md" />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-primary mb-2 glass-text-wrapper">Amount</label>
                  <input type="number" value={formData.amount} onChange={e => setFormData({...formData, amount: e.target.value})} className="input" placeholder="0.00" step="0.01" min="0.01" required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-primary mb-2 glass-text-wrapper">Date</label>
                  <input type="date" value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} className="input" required />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-primary mb-2 glass-text-wrapper">Description (optional)</label>
                <input type="text" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} className="input" placeholder="e.g., Weekly groceries" />
              </div>

              <div className="flex gap-2 pt-2">
                <button type="button" onClick={() => setShowAddModal(false)} className="btn btn-secondary flex-1">Cancel</button>
                <button type="submit" className="btn btn-primary flex-1">Add Expense</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Budget Modal */}
      {showBudgetModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="glass-card max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-4 border-b border-glass-border">
              <h3 className="font-semibold text-primary glass-text-wrapper">Set Monthly Budget</h3>
              <button type="button" onClick={() => setShowBudgetModal(false)} className="p-2 rounded-lg text-muted hover:text-primary hover:bg-glass-bg">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
              </button>
            </div>

            <form onSubmit={handleBudgetSubmit} className="p-4 space-y-4 max-h-[70vh] overflow-y-auto">
              <div>
                <label className="block text-sm font-medium text-primary mb-2 glass-text-wrapper">Total Monthly Budget</label>
                <input type="number" placeholder="0.00" className="input" step="0.01" min="0" />
              </div>

              <div className="space-y-3">
                <h4 className="font-semibold text-primary glass-text-wrapper">Category Budgets</h4>
                {SPEND_CATEGORIES.map(category => (
                  <div key={category.id} className="flex items-center gap-3 p-3 rounded-xl glass-card">
                    <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center', `bg-${category.color}/20`, `text-${category.color}`)} aria-hidden="true">
                      {category.icon}
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-primary glass-text-wrapper">{category.label}</p>
                      <p className="text-sm text-muted glass-text-wrapper">Set budget limit</p>
                    </div>
                    <input type="number" placeholder="0.00" className="input w-24 text-right" step="0.01" min="0" />
                  </div>
                ))}
              </div>

              <div className="flex gap-2 pt-2">
                <button type="button" onClick={() => setShowBudgetModal(false)} className="btn btn-secondary flex-1">Cancel</button>
                <button type="submit" className="btn btn-primary flex-1">Save Budget</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default WellnessWalletSection;