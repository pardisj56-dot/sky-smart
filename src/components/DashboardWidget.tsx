type Props = {
  title: string
  value: string
}

export default function DashboardWidget({title,value}:Props){
  return (
    <div className="p-4 bg-white rounded-lg shadow-sm">
      <div className="text-sm text-gray-500">{title}</div>
      <div className="mt-2 text-2xl font-semibold">{value}</div>
      <div className="mt-3 h-2 bg-gray-100 rounded-full overflow-hidden">
        <div className="h-full bg-gradient-to-r from-purple to-primary" style={{width: value.includes('%')?value: '40%'}}></div>
      </div>
    </div>
  )
}
