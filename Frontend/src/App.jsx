import { BrowserRouter, Routes, Route } from 'react-router-dom'
import AppLayout from './components/layout/AppLayout'
import ProtectedRoute from './components/ui/ProtectedRoute'

// Auth
import Login from './pages/Login/Login'

// Dashboard
import Dashboard from './pages/Dashboard'

// Donors
import DonorList  from './pages/Donor/DonorList'
import AddDonor   from './pages/Donor/AddDonor'
import EditDonor  from './pages/Donor/EditDonor'

//Screening
import ScreeningList from './pages/Screening/ScreeningList'
import AddScreening  from './pages/Screening/AddScreening'
import EditScreening from './pages/Screening/EditScreening'

// Placeholder for modules not yet built
import Placeholder from './pages/Placeholder'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public */}
        <Route path="/login" element={<Login />} />

        {/* Protected */}
        <Route path="/*" element={
          <ProtectedRoute>
            <AppLayout>
              <Routes>
                {/* Dashboard */}
                <Route path="/"  element={<Dashboard />} />

                {/* Donors ✅ */}
                <Route path="/donors"            element={<DonorList />} />
                <Route path="/donors/add"        element={<AddDonor />} />
                <Route path="/donors/edit/:id"   element={<EditDonor />} />

                {/* Donor Screening ✅ */}
                <Route path="/screening"          element={<ScreeningList />} />
                <Route path="/screening/add"      element={<AddScreening />} />
                <Route path="/screening/edit/:id" element={<EditScreening />} />

                {/* Blood Collection ⬜ */}
                <Route path="/collection"        element={<Placeholder name="Blood Collection" />} />
                <Route path="/collection/add"    element={<Placeholder name="Add Collection" />} />

                {/* Blood Testing ⬜ */}
                <Route path="/testing"           element={<Placeholder name="Blood Testing" />} />
                <Route path="/testing/add"       element={<Placeholder name="Add Test Record" />} />

                {/* Component Preparation ⬜ */}
                <Route path="/components"        element={<Placeholder name="Component Preparation" />} />
                <Route path="/components/add"    element={<Placeholder name="Add Component" />} />

                {/* Inventory ⬜ */}
                <Route path="/inventory"         element={<Placeholder name="Inventory" />} />
                <Route path="/inventory/transactions" element={<Placeholder name="Transaction Log" />} />

                {/* Hospital Requests ⬜ */}
                <Route path="/requests"          element={<Placeholder name="Hospital Requests" />} />
                <Route path="/requests/add"      element={<Placeholder name="Add Request" />} />
                <Route path="/requests/:id"      element={<Placeholder name="Request Detail" />} />

                {/* Blood Issue ⬜ */}
                <Route path="/issue"             element={<Placeholder name="Blood Issue" />} />
                <Route path="/issue/add"         element={<Placeholder name="Add Issue" />} />

                {/* Blood Camps ⬜ */}
                <Route path="/camps"             element={<Placeholder name="Blood Camps" />} />
                <Route path="/camps/add"         element={<Placeholder name="Add Camp" />} />
                <Route path="/camps/:id"         element={<Placeholder name="Camp Detail" />} />

                {/* Billing ⬜ */}
                <Route path="/billing"           element={<Placeholder name="Billing" />} />
                <Route path="/billing/add"       element={<Placeholder name="Add Invoice" />} />

                {/* Reports ⬜ */}
                <Route path="/reports"           element={<Placeholder name="Reports" />} />

                {/* Hospitals ⬜ */}
                <Route path="/hospitals"         element={<Placeholder name="Hospitals" />} />
                <Route path="/hospitals/add"     element={<Placeholder name="Add Hospital" />} />

                {/* Settings / Admin ⬜ */}
                <Route path="/settings"          element={<Placeholder name="Settings" />} />
                <Route path="/admin/users"       element={<Placeholder name="Users" />} />
                <Route path="/admin/roles"       element={<Placeholder name="Roles & Permissions" />} />
                <Route path="/admin/employees"   element={<Placeholder name="Employees" />} />
                <Route path="/admin/lookups"     element={<Placeholder name="Lookup Values" />} />
              </Routes>
            </AppLayout>
          </ProtectedRoute>
        } />
      </Routes>
    </BrowserRouter>
  )
}
