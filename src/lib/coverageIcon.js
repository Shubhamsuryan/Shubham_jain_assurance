// Maps a coverage name to an icon name from the Icon component's set.
export function coverageIcon(name = '') {
  const n = name.toLowerCase()
  if (n.includes('health') || n.includes('mediclaim') || n.includes('critical')) return 'heart-pulse'
  if (n.includes('nri')) return 'globe'
  if (n.includes('term') || n.includes('life')) return 'umbrella'
  if (n.includes('motor') || n.includes('vehicle') || n.includes('car')) return 'car'
  if (n.includes('home') || n.includes('property')) return 'home'
  if (n.includes('travel') || n.includes('overseas')) return 'plane'
  if (n.includes('cyber')) return 'lock'
  if (n.includes('marine') || n.includes('transit')) return 'ship'
  if (n.includes('fire')) return 'flame'
  if (n.includes('education') || n.includes('child')) return 'graduation'
  if (n.includes('invest') || n.includes('pension') || n.includes('retire') || n.includes('saving')) return 'wallet'
  if (n.includes('liability') || n.includes('mwp') || n.includes('compensation') || n.includes('workmen')) return 'scale'
  if (n.includes('accident')) return 'activity'
  if (n.includes('group')) return 'users'
  if (n.includes('business') || n.includes('corporate')) return 'briefcase'
  return 'shield-check'
}
