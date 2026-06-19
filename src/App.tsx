import { Routes, Route, Navigate } from 'react-router-dom';
import UnderConstruction from './pages/UnderConstruction';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<UnderConstruction />} />
      {/* Future pages can be added here. */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
