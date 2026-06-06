import { statusColors } from '../utils/helpers'

// Status pill. If `status` is given, colors are derived automatically;
// otherwise pass explicit `className` colors.
export default function Badge({ status, children, className = '' }) {
  const colors = status ? statusColors(status) : className
  return <span className={`cf-badge ${colors}`}>{children ?? status}</span>
}
