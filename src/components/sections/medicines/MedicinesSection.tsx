import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { cn } from '../../../utils/cn';
import { Plus, Pill, Clock, CheckCircle, AlertTriangle, Bell, Calendar, Trash2, Edit, Shield } from 'lucide-react';
import { useMedicineStore } from '../../../stores/useMedicineStore';
import { GlassCard } from '../../ui/GlassCard';
import { BigButton } from '../../ui/BigButton';
import { Badge } from '../../ui/Badge';
import { Modal } from '../../ui/Modal';
import { Input } from '../../ui/Input';
import { Select } from '../../ui/Select';
import { Toggle } from '../../ui/Toggle';
import { MEDICINE_FREQUENCIES } from '../../../data/constants';

interface MedicinesSectionProps {
  className?: string;
}

export const MedicinesSection = ({ className }: MedicinesSectionProps) => {
  const { t } = useTranslation();
  const {
    medicines,
    logs,
    addMedicine,
    logMedicineTaken,
    getActiveMedicines,
    getTodaysMedicines,
    getTodaysLogs,
    getMissedDoses,
    updateMedicine,
    deleteMedicine,
  } = useMedicineStore();

  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingMedicine, setEditingMedicine] = useState<typeof medicines[0] | null>(null);

  const [formData, setFormData] = useState({
    name: '',
    dosage: '',
    frequency: 'daily' as const,
    times: ['09:00'],
    daysOfWeek: [] as number[],
    startDate: new Date().toISOString().split('T')[0],
    endDate: '',
    reminderEnabled: true,
    reminderMinutesBefore: 15,
    instructions: '',
    color: '#0D9488',
    shape: 'round' as const,
  });

  const today = new Date().toISOString().split('T')[0];
  const activeMedicines = getActiveMedicines();
  const todaysMedicines = getTodaysMedicines();
  const todaysLogs = getTodaysLogs();
  const missedDoses = getMissedDoses(today);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingMedicine) {
      updateMedicine(editingMedicine.id, formData);
      setShowEditModal(false);
      setEditingMedicine(null);
    } else {
      addMedicine(formData);
      setShowAddModal(false);
    }
    resetForm();
  };

  const handleEdit = (medicine: typeof medicines[0]) => {
    setEditingMedicine(medicine);
    setFormData({
      name: medicine.name,
      dosage: medicine.dosage,
      frequency: medicine.frequency,
      times: medicine.times,
      daysOfWeek: medicine.daysOfWeek || [],
      startDate: medicine.startDate,
      endDate: medicine.endDate || '',
      reminderEnabled: medicine.reminderEnabled,
      reminderMinutesBefore: medicine.reminderMinutesBefore,
      instructions: medicine.instructions || '',
      color: medicine.color || '#0D9488',
      shape: medicine.shape || 'round',
    });
    setShowEditModal(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Delete this medicine?')) {
      deleteMedicine(id);
    }
  };

  const handleTake = (medicineId: string, time: string) => {
    logMedicineTaken(medicineId, today, time, true);
  };

  const handleSkip = (medicineId: string, time: string) => {
    logMedicineTaken(medicineId, today, time, false);
  };

  const getLogStatus = (medicineId: string, time: string) => {
    const log = todaysLogs.find(l => l.medicineId === medicineId && l.time === time);
    return log?.taken ? 'taken' : log?.skipped ? 'skipped' : 'pending';
  };

  const resetForm = () => {
    setFormData({
      name: '',
      dosage: '',
      frequency: 'daily',
      times: ['09:00'],
      daysOfWeek: [],
      startDate: new Date().toISOString().split('T')[0],
      endDate: '',
      reminderEnabled: true,
      reminderMinutesBefore: 15,
      instructions: '',
      color: '#0D9488',
      shape: 'round',
    });
  };

  const hasTodaysMedicines = todaysMedicines.length > 0;
  const hasActiveMedicines = activeMedicines.length > 0;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-primary glass-text-wrapper">Medicines</h2>
          <p className="text-muted glass-text-wrapper">Manage your medications and reminders</p>
        </div>
        <button type="button" onClick={() => { resetForm(); setShowAddModal(true); }} className="btn btn-primary">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="mr-2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          Add Medicine
        </button>
      </div>

      {/* Today's Medicines */}
      {hasTodaysMedicines ? (
        <GlassCard>
          <h3 className="font-semibold text-primary mb-4 glass-text-wrapper">Today's Schedule</h3>
          <div className="space-y-3">
            {todaysMedicines.map(medicine => {
              const status = getLogStatus(medicine.id, medicine.times[0]);
              return (
                <div key={medicine.id} className="flex items-center justify-between p-4 rounded-xl glass-card border border-glass-border">
                  <div className="flex items-center gap-4">
                    <div className={cn(
                      'w-12 h-12 rounded-xl flex items-center justify-center',
                      `bg-${medicine.color}/20`,
                      `text-[${medicine.color}]`
                    )} aria-hidden="true">
                      <Pill className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="font-semibold text-primary glass-text-wrapper">{medicine.name}</p>
                      <p className="text-sm text-muted glass-text-wrapper">{medicine.dosage}</p>
                      <p className="text-xs text-muted glass-text-wrapper">
                        {medicine.times.join(', ')} • {medicine.frequency}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {medicine.times.map(time => {
                      const status = getLogStatus(medicine.id, time);
                      return (
                        <div key={time} className="flex items-center gap-2">
                          <span className="text-sm font-mono text-muted glass-text-wrapper">{time}</span>
                          {status === 'pending' ? (
                            <>
                              <button type="button" onClick={() => logMedicineTaken(medicine.id, today, time, true)} className="btn btn-success px-3 py-1.5 text-sm min-h-[40px]">
                                <CheckCircle className="w-4 h-4 mr-1" /> Taken
                              </button>
                              <button type="button" onClick={() => logMedicineTaken(medicine.id, today, time, false)} className="btn btn-ghost px-3 py-1.5 text-sm min-h-[40px] text-accent-alert">
                                Skip
                              </button>
                            </>
                          ) : status === 'taken' ? (
                            <Badge variant="success" size="sm" dot>Taken</Badge>
                          ) : (
                            <Badge variant="alert" size="sm" dot>Skipped</Badge>
                          )}
                        </div>
                      )
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </GlassCard>
      ) : (
        <GlassCard className="p-8 text-center">
          <Pill className="w-16 h-16 text-muted mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-primary mb-2 glass-text-wrapper">No medicines scheduled today</h3>
          <p className="text-muted glass-text-wrapper mb-4">Add your first medicine to get started</p>
          <button type="button" onClick={() => setShowAddModal(true)} className="btn btn-primary">
            Add Your First Medicine
          </button>
        </GlassCard>
      )}

      {/* All Medicines List */}
      <GlassCard>
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-primary glass-text-wrapper">All Medicines</h3>
          <Badge variant="primary" size="sm">{activeMedicines.length} active</Badge>
        </div>
        <div className="space-y-2">
          {hasActiveMedicines ? (
            <>
              {activeMedicines.map(medicine => (
                <div key={medicine.id} className="flex items-center justify-between p-4 rounded-xl glass-card hover:bg-glass-bg-hover transition-colors">
                  <div className="flex items-center gap-4">
                    <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center', `bg-${medicine.color}/20`, `text-[${medicine.color}]`)} aria-hidden="true">
                      <Pill className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-semibold text-primary glass-text-wrapper">{medicine.name}</p>
                      <p className="text-sm text-muted glass-text-wrapper">{medicine.dosage} • {medicine.times.join(', ')} • {medicine.frequency}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary" size="sm">{medicine.frequency}</Badge>
                    <button type="button" onClick={() => handleEdit(medicine)} className="p-2 rounded-lg text-muted hover:text-primary hover:bg-glass-bg" aria-label="Edit">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5a2.121 2.121 0 0 1 3 3L16.5 10"/></svg>
                    </button>
                    <button type="button" onClick={() => handleDelete(medicine.id)} className="p-2 rounded-lg text-muted hover:text-accent-alert hover:bg-glass-bg" aria-label="Delete">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
                    </button>
                  </div>
                </div>
              ))}
            </>
          ) : (
            <div className="text-center py-8">
              <Pill className="w-12 h-12 text-muted mx-auto mb-3" />
              <p className="text-muted glass-text-wrapper">No medicines added yet</p>
              <button type="button" onClick={() => setShowAddModal(true)} className="btn btn-primary mt-3">Add Medicine</button>
            </div>
          )}
        </div>
      </GlassCard>

      {/* Add/Edit Medicine Modal */}
      {showAddModal || showEditModal ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="glass-card max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-4 border-b border-glass-border sticky top-0 bg-glass-bg/95 backdrop-blur z-10">
              <h3 className="font-semibold text-primary glass-text-wrapper">{editingMedicine ? 'Edit Medicine' : 'Add Medicine'}</h3>
              <button type="button" onClick={() => { setShowAddModal(false); setShowEditModal(false); setEditingMedicine(null); }} className="p-2 rounded-lg text-muted hover:text-primary hover:bg-glass-bg">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-4 space-y-4 max-h-[70vh] overflow-y-auto">
              <div>
                <label className="block text-sm font-medium text-primary mb-2 glass-text-wrapper">Medicine Name *</label>
                <input type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="input" placeholder="e.g., Metformin" required />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-primary mb-2 glass-text-wrapper">Dosage *</label>
                  <input type="text" value={formData.dosage} onChange={e => setFormData({...formData, dosage: e.target.value})} className="input" placeholder="e.g., 500mg" required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-primary mb-2 glass-text-wrapper">Shape</label>
                  <Select value={formData.shape} onChange={v => setFormData({...formData, shape: v})} options={[{value: 'round', label: 'Round'}, {value: 'oval', label: 'Oval'}, {value: 'capsule', label: 'Capsule'}, {value: 'square', label: 'Square'}]} size="sm" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-primary mb-2 glass-text-wrapper">Color</label>
                <input type="color" value={formData.color} onChange={e => setFormData({...formData, color: e.target.value})} className="w-12 h-10 rounded-lg border border-glass-border cursor-pointer" />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-primary mb-2 glass-text-wrapper">Frequency *</label>
                  <Select value={formData.frequency} onChange={v => { setFormData({...formData, frequency: v, daysOfWeek: v === 'weekly' ? [new Date().getDay()] : []}); }} options={MEDICINE_FREQUENCIES.map(f => ({value: f.id, label: f.label}))} size="sm" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-primary mb-2 glass-text-wrapper">Reminder</label>
                  <Toggle checked={formData.reminderEnabled} onChange={v => setFormData({...formData, reminderEnabled: v})} size="sm" label="Enabled" />
                </div>
              </div>

              {formData.frequency === 'weekly' && (
                <div>
                  <label className="block text-sm font-medium text-primary mb-2 glass-text-wrapper">Days of Week</label>
                  <div className="flex flex-wrap gap-2">
                    {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day, i) => (
                      <label key={day} className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-glass-bg border border-glass-border text-sm cursor-pointer hover:bg-glass-bg-hover">
                        <input type="checkbox" checked={formData.daysOfWeek?.includes(i)} onChange={e => setFormData({...formData, daysOfWeek: e.target.checked ? [...(formData.daysOfWeek || []), i] : (formData.daysOfWeek || []).filter(d => d !== i)})} className="w-4 h-4 text-accent-water" />
                        <span className="glass-text-wrapper">{day}</span>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-primary mb-2 glass-text-wrapper">Times *</label>
                <div className="flex flex-wrap gap-2">
                  {formData.times.map((time, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <input type="time" value={time} onChange={e => { const times = [...formData.times]; times[i] = e.target.value; setFormData({...formData, times}); }} className="input flex-1" />
                      {formData.times.length > 1 && <button type="button" onClick={() => { const times = [...formData.times]; times.splice(i, 1); setFormData({...formData, times}); }} className="p-2 rounded-lg text-muted hover:text-accent-alert hover:bg-glass-bg"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button>}
                    </div>
                  ))}
                  <button type="button" onClick={() => setFormData({...formData, times: [...formData.times, '09:00']})} className="btn btn-secondary text-sm">+ Add Time</button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-primary mb-2 glass-text-wrapper">Start Date *</label>
                  <input type="date" value={formData.startDate} onChange={e => setFormData({...formData, startDate: e.target.value})} className="input" required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-primary mb-2 glass-text-wrapper">End Date (optional)</label>
                  <input type="date" value={formData.endDate} onChange={e => setFormData({...formData, endDate: e.target.value})} className="input" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-primary mb-2 glass-text-wrapper">Reminder Minutes Before</label>
                <input type="number" value={formData.reminderMinutesBefore} onChange={e => setFormData({...formData, reminderMinutesBefore: parseInt(e.target.value) || 15})} className="input w-24" min="0" max="1440" />
              </div>

              <div>
                <label className="block text-sm font-medium text-primary mb-2 glass-text-wrapper">Instructions (optional)</label>
                <textarea value={formData.instructions} onChange={e => setFormData({...formData, instructions: e.target.value})} rows={3} className="input" placeholder="e.g., Take with food" />
              </div>

              <div className="flex gap-2 pt-2">
                <button type="button" onClick={() => { setShowAddModal(false); setShowEditModal(false); setEditingMedicine(null); }} className="btn btn-secondary flex-1">Cancel</button>
                <button type="submit" className="btn btn-primary flex-1">Save Medicine</button>
              </div>
            </form>
          </div>
        </div>
      ) : null}
    </div>
  );
};

export default MedicinesSection;