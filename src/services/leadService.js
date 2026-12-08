import { supabase, isSupabaseConfigured } from '../lib/supabase';

// Local storage fallback key for offline leads
const LOCAL_LEADS_KEY = 'aube_local_leads';

/**
 * Submit a lead captured from AUBE AI consultation or contact form
 */
export const submitLead = async (leadData) => {
  const payload = {
    name: leadData.name || 'Anonymous',
    email: leadData.email || '',
    whatsapp: leadData.whatsapp || leadData.phone || '',
    company: leadData.company || '',
    business_type: leadData.business_type || leadData.businessType || '-',
    project_type: leadData.project_type || leadData.projectType || 'Software Consultation',
    budget_range: leadData.budget_range || leadData.budgetRange || '-',
    timeline: leadData.timeline || '-',
    project_description: leadData.project_description || leadData.message || '',
    ai_summary: leadData.ai_summary || leadData.aiSummary || '',
    recommended_solution: leadData.recommended_solution || leadData.recommendedSolution || '',
    project_complexity: leadData.project_complexity || 'Medium',
    status: 'new'
  };

  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from('leads')
        .insert([payload])
        .select();

      if (error) throw error;
      return { success: true, lead: data[0] };
    } catch (err) {
      console.warn('Supabase lead submit fallback:', err);
    }
  }

  // Local fallback queue
  const existing = JSON.parse(localStorage.getItem(LOCAL_LEADS_KEY) || '[]');
  const newLead = {
    ...payload,
    id: 'lead_local_' + Date.now(),
    created_at: new Date().toISOString()
  };
  existing.unshift(newLead);
  localStorage.setItem(LOCAL_LEADS_KEY, JSON.stringify(existing));

  return { success: true, lead: newLead };
};
