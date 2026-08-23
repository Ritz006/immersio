export default function Card({ as: Tag = 'div', className = '', children, ...props }) {
  return (
    <Tag className={`rounded-2xl bg-elevated ${className}`} {...props}>
      {children}
    </Tag>
  )
}
