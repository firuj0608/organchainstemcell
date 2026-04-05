// Blood type compatibility matrix
// Key: recipient blood type, Value: array of compatible donor blood types
const bloodTypeCompatibility = {
  'A+':  ['A+', 'A-', 'O+', 'O-'],
  'A-':  ['A-', 'O-'],
  'B+':  ['B+', 'B-', 'O+', 'O-'],
  'B-':  ['B-', 'O-'],
  'AB+': ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'],
  'AB-': ['A-', 'B-', 'AB-', 'O-'],
  'O+':  ['O+', 'O-'],
  'O-':  ['O-'],
}

export function isBloodTypeCompatible(donorType, recipientType) {
  const compatible = bloodTypeCompatibility[recipientType] || []
  return compatible.includes(donorType)
}

// HLA antigens: A1, A2, B1, B2, C1, C2
export function calculateHLAScore(donorHLA, recipientHLA) {
  if (!donorHLA || !recipientHLA) return 0
  const dParts = donorHLA.split('-')
  const rParts = recipientHLA.split('-')
  let matches = 0
  const total = Math.min(dParts.length, rParts.length, 6)
  for (let i = 0; i < total; i++) {
    if (dParts[i] === rParts[i]) matches++
  }
  return total > 0 ? Math.round((matches / total) * 100) : 0
}

// Calculate full HLA match count out of 6 antigens
export function countHLAMatches(donorHLA, recipientHLA) {
  if (!donorHLA || !recipientHLA) return 0
  const dParts = donorHLA.split('-')
  const rParts = recipientHLA.split('-')
  let matches = 0
  for (let i = 0; i < Math.min(dParts.length, rParts.length); i++) {
    if (dParts[i] === rParts[i]) matches++
  }
  return matches
}

// Location proximity score (0-100)
export function calculateLocationScore(donorLocation, recipientLocation) {
  if (donorLocation === recipientLocation) return 100
  const sameRegion = {
    'New York': ['New Jersey', 'Connecticut', 'Pennsylvania'],
    'Los Angeles': ['San Diego', 'San Francisco', 'Las Vegas'],
    'Chicago': ['Milwaukee', 'Indianapolis', 'Detroit'],
    'Houston': ['Dallas', 'Austin', 'San Antonio'],
    'Miami': ['Orlando', 'Tampa', 'Jacksonville'],
  }
  for (const [city, nearby] of Object.entries(sameRegion)) {
    if (
      (donorLocation === city && nearby.includes(recipientLocation)) ||
      (recipientLocation === city && nearby.includes(donorLocation))
    ) {
      return 70
    }
  }
  return 30
}

// Age compatibility score (younger donors for older recipients, similar age ideal)
export function calculateAgeScore(donorAge, recipientAge) {
  const diff = Math.abs(donorAge - recipientAge)
  if (diff <= 5) return 100
  if (diff <= 10) return 85
  if (diff <= 20) return 65
  if (diff <= 30) return 45
  return 25
}

// Urgency multiplier
const urgencyMultiplier = {
  Critical: 1.3,
  High: 1.15,
  Medium: 1.0,
  Low: 0.85,
}

// Full organ compatibility score
export function calculateOrganCompatibility(donor, recipient) {
  if (!donor || !recipient) return { score: 0, breakdown: {} }

  const bloodCompatible = isBloodTypeCompatible(donor.bloodType, recipient.bloodType)
  if (!bloodCompatible) {
    return {
      score: 0,
      compatible: false,
      breakdown: {
        bloodType: { score: 0, compatible: false },
        hla: { score: 0 },
        location: { score: 0 },
        age: { score: 0 },
      },
      matchQuality: 'Incompatible',
    }
  }

  const bloodScore = 100
  const hlaScore = calculateHLAScore(donor.hlaType, recipient.hlaType)
  const locationScore = calculateLocationScore(donor.location, recipient.location)
  const ageScore = calculateAgeScore(donor.age, recipient.age)

  const rawScore = bloodScore * 0.35 + hlaScore * 0.30 + locationScore * 0.20 + ageScore * 0.15
  const multiplier = urgencyMultiplier[recipient.urgency] || 1.0
  const finalScore = Math.min(Math.round(rawScore * multiplier), 99)

  let matchQuality
  if (finalScore >= 85) matchQuality = 'Excellent'
  else if (finalScore >= 70) matchQuality = 'Good'
  else if (finalScore >= 50) matchQuality = 'Fair'
  else matchQuality = 'Poor'

  return {
    score: finalScore,
    compatible: true,
    breakdown: {
      bloodType: { score: bloodScore, compatible: true },
      hla: { score: hlaScore },
      location: { score: locationScore },
      age: { score: ageScore },
    },
    matchQuality,
  }
}

// Stem cell HLA match quality description
export function getStemCellMatchQuality(hlaScore) {
  if (hlaScore >= 100) return { label: 'Perfect Match', color: 'emerald' }
  if (hlaScore >= 83) return { label: 'Excellent (5/6)', color: 'green' }
  if (hlaScore >= 66) return { label: 'Good (4/6)', color: 'cyan' }
  if (hlaScore >= 50) return { label: 'Moderate (3/6)', color: 'yellow' }
  if (hlaScore >= 33) return { label: 'Fair (2/6)', color: 'orange' }
  return { label: 'Poor Match', color: 'red' }
}

// Rank donors for a given recipient
export function rankDonorsForRecipient(recipient, donors) {
  return donors
    .filter(d => d.status === 'Active' && d.organs && d.organs.includes(recipient.neededOrgan))
    .map(donor => ({
      donor,
      ...calculateOrganCompatibility(donor, recipient),
    }))
    .filter(r => r.compatible)
    .sort((a, b) => b.score - a.score)
}

// Rank stem cell samples for a recipient HLA type
export function rankStemCellsForRecipient(recipientHLA, stemCells) {
  return stemCells
    .filter(s => s.status !== 'Expired')
    .map(sample => ({
      sample,
      hlaScore: calculateHLAScore(sample.hlaType, recipientHLA),
      matchCount: countHLAMatches(sample.hlaType, recipientHLA),
    }))
    .sort((a, b) => b.hlaScore - a.hlaScore)
}
