import { supabase } from './supabaseClient'

// ── TAXONOMY ====================================================

export const TaxonomyAPI = {
  getDomains: async () => {
    const { data, error } = await supabase.from('taxonomy_domains').select('*').order('name')
    if (error) console.error('Error fetching domains', error)
    return data || []
  },
  getLenses: async () => {
    const { data, error } = await supabase.from('taxonomy_lenses').select('*').order('name')
    if (error) console.error('Error fetching lenses', error)
    return data || []
  },
  getTypes: async () => {
    const { data, error } = await supabase.from('taxonomy_types').select('*').order('name')
    if (error) console.error('Error fetching types', error)
    return data || []
  },
  addDomain: async (name) => {
    const { data, error } = await supabase.from('taxonomy_domains').insert([{ name }]).select().single()
    if (error) throw error
    return data
  },
  addLens: async (name) => {
    const { data, error } = await supabase.from('taxonomy_lenses').insert([{ name }]).select().single()
    if (error) throw error
    return data
  },
  addType: async (name) => {
    const { data, error } = await supabase.from('taxonomy_types').insert([{ name }]).select().single()
    if (error) throw error
    return data
  }
}

// ── RESOURCES ===================================================

export const StorageAPI = {
  uploadResource: async (file) => {
    const fileExt = file.name.split('.').pop()
    const fileName = `${Math.random().toString(36).substring(2)}_${Date.now()}.${fileExt}`
    const filePath = `uploads/${fileName}`

    const { error: uploadError } = await supabase.storage.from('resources').upload(filePath, file)
    if (uploadError) throw uploadError

    const { data } = supabase.storage.from('resources').getPublicUrl(filePath)
    return data.publicUrl
  }
}

// ── CONTENT =====================================================

export const ContentAPI = {
  // PTLs
  getPTLs: async () => {
    const { data, error } = await supabase
      .from('ptls')
      .select(`
        *,
        domain:taxonomy_domains(name),
        lens:taxonomy_lenses(name),
        type:taxonomy_types(name)
      `)
      .order('created_at', { ascending: false })
    if (error) console.error('Error fetching PTLs', error)
    return data || []
  },
  createPTL: async (ptlData) => {
    const { data, error } = await supabase.from('ptls').insert([ptlData]).select().single()
    if (error) throw error
    return data
  },
  
  // Frameworks
  getFrameworks: async () => {
    const { data, error } = await supabase.from('frameworks').select('*').order('created_at', { ascending: false })
    if (error) console.error('Error fetching frameworks', error)
    return data || []
  },
  createFramework: async (fwData) => {
    const { data, error } = await supabase.from('frameworks').insert([fwData]).select().single()
    if (error) throw error
    return data
  },

  // Experiences
  getExperiences: async () => {
    const { data, error } = await supabase.from('experiences').select('*').order('event_date', { ascending: false })
    if (error) console.error('Error fetching experiences', error)
    return data || []
  },
  createExperience: async (expData) => {
    const { data, error } = await supabase.from('experiences').insert([expData]).select().single()
    if (error) throw error
    return data
  },

  // Pulse Updates
  getPulseUpdates: async () => {
    const { data, error } = await supabase.from('pulse_updates').select('*').order('created_at', { ascending: false })
    if (error) console.error('Error fetching pulse updates', error)
    return data || []
  },
  createPulseUpdate: async (pulseData) => {
    const { data, error } = await supabase.from('pulse_updates').insert([pulseData]).select().single()
    if (error) throw error
    return data
  }
}
