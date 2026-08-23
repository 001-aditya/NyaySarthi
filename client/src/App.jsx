import { Routes, Route, Navigate } from "react-router-dom";
import AppLayout from "./components/layout/AppLayout";
import Landing from "./pages/Landing";
import Dashboard from "./pages/Dashboard";
import NewCase from "./pages/NewCase";
import CaseDetails from "./pages/CaseDetails";
import LegalChat from "./pages/LegalChat";
import RTIGenerator from "./pages/RTIGenerator";
import Schemes from "./pages/Schemes";
import AuthorityFinder from "./pages/AuthorityFinder";
import BureaucracyTranslator from "./pages/BureaucracyTranslator";
import Documents from "./pages/Documents";
import SavedCases from "./pages/SavedCases";
import Settings from "./pages/Settings";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route element={<AppLayout />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/case/new" element={<NewCase />} />
        <Route path="/case/:id" element={<CaseDetails />} />
        <Route path="/chat" element={<LegalChat />} />
        <Route path="/rti" element={<RTIGenerator />} />
        <Route path="/schemes" element={<Schemes />} />
        <Route path="/authority" element={<AuthorityFinder />} />
        <Route path="/translate" element={<BureaucracyTranslator />} />
        <Route path="/documents" element={<Documents />} />
        <Route path="/saved" element={<SavedCases />} />
        <Route path="/cases" element={<SavedCases />} />
        <Route path="/settings" element={<Settings />} />
      </Route>
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}