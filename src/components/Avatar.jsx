import { getInitials, avatarColor } from '../utils/helpers'

// Circular avatar showing a person's initials.
// `name` derives initials + color; `initials`/`color` can override.
export default function Avatar({ name = '', initials, color, size = 'md', className = '' }) {
  const sizes = {
    sm: 'h-8 w-8 text-xs',
    md: 'h-10 w-10 text-sm',
    lg: 'h-16 w-16 text-xl',
    xl: 'h-20 w-20 text-2xl',
  }

  const bg = color ?? avatarColor(name)
  const text = initials ?? getInitials(name)

  return (
    <div
      className={`${sizes[size]} ${bg} ${className} flex items-center justify-center
                  rounded-full font-semibold text-white shrink-0 select-none`}
    >
      {text}
    </div>
  )
}
