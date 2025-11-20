const KEY = 'fitpro_dummy_v1'

export function load() {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return {
      workouts: [],
      nutrition: [],
      water: [],
      sleep: [],
      goals: [],
      profile: { weight: null, height: null, age: null, sex: 'male', steps: 0 }
    }
    return JSON.parse(raw)
  } catch (e) {
    console.error('load', e)
    return { workouts: [], nutrition: [], water: [], sleep: [], goals: [], profile: { weight: null, height: null, age: null, sex: 'male', steps: 0 } }
  }
}

export function save(data) {
  try {
    localStorage.setItem(KEY, JSON.stringify(data))
  } catch (e) { console.error('save', e) }
}
