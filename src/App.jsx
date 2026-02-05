import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Welcome from "./pages/Welcome";
import AddCustomer from "./pages/AddCustomer";
import ViewCustomers from "./pages/ViewCustomers";
import UpdateCustomer from "./pages/UpdateCustomer";
import DeleteCustomer from "./pages/DeleteCustomer";
import SearchCustomer from "./pages/SearchCustomer";

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-100">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Welcome />} />
            <Route path="/add" element={<AddCustomer />} />
            <Route path="/view" element={<ViewCustomers />} />
            <Route path="/update" element={<UpdateCustomer />} />
            <Route path="/delete" element={<DeleteCustomer />} />
            <Route path="/search" element={<SearchCustomer />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
