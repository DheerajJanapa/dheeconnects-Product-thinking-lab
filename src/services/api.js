import { supabase } from './supabaseClient'

// ─────────────────────────────────────────────────────────────
// Helper: throw readable errors
// ─────────────────────────────────────────────────────────────
function throwIfError(error, context = '') {
  if (error) {
    const msg = error.message || JSON.stringify(error)
    throw new Error(context ? `[${context}] ${msg}` : msg)
  }
}

// ─────────────────────────────────────────────────────────────
// TAXONOMY API
// ─────────────────────────────────────────────────────────────
export const TaxonomyAPI = {
  getDomains: async () => {
    const { data, error } = await supabase
      .from('taxonomy_domains')
      .select('*')
      .order('name')
    throwIfError(error, 'getDomains')
    return data || []
  },

  getLenses: async () => {
    const { data, error } = await supabase
      .from('taxonomy_lenses')
      .select('*')
      .order('name')
    throwIfError(error, 'getLenses')
    return data || []
  },

  getTypes: async () => {
    const { data, error } = await supabase
      .from('taxonomy_types')
      .select('*')
      .order('name')
    throwIfError(error, 'getTypes')
    return data || []
  },

  addDomain: async (name) => {
    const { data, error } = await supabase
      .from('taxonomy_domains')
      .insert([{ name: name.trim() }])
      .select()
      .single()
    throwIfError(error, 'addDomain')
    return data
  },

  addLens: async (name) => {
    const { data, error } = await supabase
      .from('taxonomy_lenses')
      .insert([{ name: name.trim() }])
      .select()
      .single()
    throwIfError(error, 'addLens')
    return data
  },

  addType: async (name) => {
    const { data, error } = await supabase
      .from('taxonomy_types')
      .insert([{ name: name.trim() }])
      .select()
      .single()
    throwIfError(error, 'addType')
    return data
  },

  updateDomain: async (id, name) => {
    const { data, error } = await supabase
      .from('taxonomy_domains')
      .update({ name: name.trim() })
      .eq('id', id)
      .select()
      .single()
    throwIfError(error, 'updateDomain')
    return data
  },

  updateLens: async (id, name) => {
    const { data, error } = await supabase
      .from('taxonomy_lenses')
      .update({ name: name.trim() })
      .eq('id', id)
      .select()
      .single()
    throwIfError(error, 'updateLens')
    return data
  },

  updateType: async (id, name) => {
    const { data, error } = await supabase
      .from('taxonomy_types')
      .update({ name: name.trim() })
      .eq('id', id)
      .select()
      .single()
    throwIfError(error, 'updateType')
    return data
  },

  deleteDomain: async (id) => {
    const { error } = await supabase
      .from('taxonomy_domains')
      .delete()
      .eq('id', id)
    throwIfError(error, 'deleteDomain')
  },

  deleteLens: async (id) => {
    const { error } = await supabase
      .from('taxonomy_lenses')
      .delete()
      .eq('id', id)
    throwIfError(error, 'deleteLens')
  },

  deleteType: async (id) => {
    const { error } = await supabase
      .from('taxonomy_types')
      .delete()
      .eq('id', id)
    throwIfError(error, 'deleteType')
  },
}

// ─────────────────────────────────────────────────────────────
// STORAGE API
// ─────────────────────────────────────────────────────────────
export const StorageAPI = {
  uploadResource: async (file) => {
    const fileExt = file.name.split('.').pop()
    const fileName = `${Math.random().toString(36).substring(2)}_${Date.now()}.${fileExt}`
    const filePath = `uploads/${fileName}`

    const { error: uploadError } = await supabase.storage
      .from('PTL-assets')
      .upload(filePath, file)
    throwIfError(uploadError, 'uploadResource')

    const { data } = supabase.storage.from('PTL-assets').getPublicUrl(filePath)
    return data.publicUrl
  },
}

// ─────────────────────────────────────────────────────────────
// CONTENT API — PTLs
// ─────────────────────────────────────────────────────────────
export const ContentAPI = {
  getPTLs: async () => {
    const { data, error } = await supabase
      .from('ptls')
      .select(`
        *,
        domain:taxonomy_domains(id, name),
        lens:taxonomy_lenses(id, name),
        type:taxonomy_types(id, name)
      `)
      .order('created_at', { ascending: false })
    throwIfError(error, 'getPTLs')
    return data || []
  },

  createPTL: async (ptlData) => {
    const { data, error } = await supabase
      .from('ptls')
      .insert([ptlData])
      .select()
      .single()
    throwIfError(error, 'createPTL')
    return data
  },

  updatePTL: async (id, ptlData) => {
    const { data, error } = await supabase
      .from('ptls')
      .update(ptlData)
      .eq('id', id)
      .select()
      .single()
    throwIfError(error, 'updatePTL')
    return data
  },

  deletePTL: async (id) => {
    const { error } = await supabase
      .from('ptls')
      .delete()
      .eq('id', id)
    throwIfError(error, 'deletePTL')
  },

  // ── Frameworks ───────────────────────────────────────────
  getFrameworks: async () => {
    const { data, error } = await supabase
      .from('frameworks')
      .select('*')
      .order('created_at', { ascending: false })
    throwIfError(error, 'getFrameworks')
    return data || []
  },

  createFramework: async (fwData) => {
    const { data, error } = await supabase
      .from('frameworks')
      .insert([fwData])
      .select()
      .single()
    throwIfError(error, 'createFramework')
    return data
  },

  updateFramework: async (id, fwData) => {
    const { data, error } = await supabase
      .from('frameworks')
      .update(fwData)
      .eq('id', id)
      .select()
      .single()
    throwIfError(error, 'updateFramework')
    return data
  },

  deleteFramework: async (id) => {
    const { error } = await supabase
      .from('frameworks')
      .delete()
      .eq('id', id)
    throwIfError(error, 'deleteFramework')
  },

  // ── Experiences ──────────────────────────────────────────
  getExperiences: async () => {
    const { data, error } = await supabase
      .from('experiences')
      .select('*')
      .order('created_at', { ascending: false })
    throwIfError(error, 'getExperiences')
    return data || []
  },

  createExperience: async (expData) => {
    const { data, error } = await supabase
      .from('experiences')
      .insert([expData])
      .select()
      .single()
    throwIfError(error, 'createExperience')
    return data
  },

  updateExperience: async (id, expData) => {
    const { data, error } = await supabase
      .from('experiences')
      .update(expData)
      .eq('id', id)
      .select()
      .single()
    throwIfError(error, 'updateExperience')
    return data
  },

  deleteExperience: async (id) => {
    const { error } = await supabase
      .from('experiences')
      .delete()
      .eq('id', id)
    throwIfError(error, 'deleteExperience')
  },

  // ── Pulse Updates ─────────────────────────────────────────
  getPulseUpdates: async () => {
    const { data, error } = await supabase
      .from('pulse_updates')
      .select('*')
      .order('created_at', { ascending: false })
    throwIfError(error, 'getPulseUpdates')
    return data || []
  },

  createPulseUpdate: async (pulseData) => {
    const { data, error } = await supabase
      .from('pulse_updates')
      .insert([pulseData])
      .select()
      .single()
    throwIfError(error, 'createPulseUpdate')
    return data
  },

  updatePulseUpdate: async (id, pulseData) => {
    const { data, error } = await supabase
      .from('pulse_updates')
      .update(pulseData)
      .eq('id', id)
      .select()
      .single()
    throwIfError(error, 'updatePulseUpdate')
    return data
  },

  deletePulseUpdate: async (id) => {
    const { error } = await supabase
      .from('pulse_updates')
      .delete()
      .eq('id', id)
    throwIfError(error, 'deletePulseUpdate')
  },
}
