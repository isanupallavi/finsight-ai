
type SummaryCardProps = {
  title: string
  amount: string
  description: string
}

function SummaryCard({
  title,
  amount,
  description
}: SummaryCardProps) {
  return (
    <div className="summary-card">
      <p>{title}</p>
      <h2>{amount}</h2>
      <span>{description}</span>
    </div>
  )
}

export default SummaryCard
