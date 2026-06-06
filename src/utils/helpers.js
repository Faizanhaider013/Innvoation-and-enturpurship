// ============================================================
// Small helper utilities used across the app.
// ============================================================

// Format a Date as e.g. "Saturday, 6 June 2026"
export function formatLongDate(date = new Date()) {
  return date.toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

// Get up to two initials from a full name, e.g. "Ahmed Khan" -> "AK"
export function getInitials(name = '') {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? '')
    .join('')
}

// Format a number as Pakistani Rupees, e.g. 71000 -> "Rs. 71,000"
export function formatRupees(amount) {
  return `Rs. ${amount.toLocaleString('en-PK')}`
}

// Map a status string to badge color tokens (text + bg) per design system.
export function statusColors(status) {
  switch (status) {
    case 'In Progress':
      return 'text-[#0D9488] bg-[#CCFBF1]'
    case 'Waiting':
      return 'text-[#92400E] bg-[#FEF3C7]'
    case 'Done':
    case 'Dispensed':
      return 'text-[#166534] bg-[#DCFCE7]'
    default:
      return 'text-[#64748B] bg-gray-100'
  }
}

// Deterministic avatar background color from a name (for variety)
const AVATAR_COLORS = [
  'bg-[#1B3A6B]',
  'bg-[#0D9488]',
  'bg-purple-600',
  'bg-blue-600',
  'bg-orange-500',
  'bg-rose-500',
]
export function avatarColor(name = '') {
  let sum = 0
  for (let i = 0; i < name.length; i++) sum += name.charCodeAt(i)
  return AVATAR_COLORS[sum % AVATAR_COLORS.length]
}
