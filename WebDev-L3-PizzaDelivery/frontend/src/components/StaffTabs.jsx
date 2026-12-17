import { NavLink } from 'react-router-dom'
import './StaffTabs.css'

function StaffTabs() {
  return (
    <div className="staff-tabs">
      <NavLink to="/staff" end>Orders</NavLink>
      <NavLink to="/staff/stock">Stock</NavLink>
    </div>
  )
}

export default StaffTabs