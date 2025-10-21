import { FaHome, FaStore, FaCog } from "react-icons/fa";

export default function Sidebar() {
  return (
    <div className="sidebar">
      
      <ul>
        <li><FaHome /> Dashboard</li>
        <li><FaStore /> Salons</li>
        <li><FaCog /> Settings</li>
      </ul>
    </div>
  );
}
