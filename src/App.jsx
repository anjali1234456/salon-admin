import "./App.css";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import SalonTable from "./components/SalonTable";

export default function App() {
  return (
    <div className="dashboard">
      <Sidebar />
      <div className="main">
        <Header />
        <SalonTable />
      </div>
    </div>
  );
}
