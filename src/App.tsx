import "./App.css";
import { Route, Routes } from "react-router";
import Footer from "./components/Footer/Footer";
import Navigation from "./components/Navigation/Navigation";
import Page from "./components/Page";
import ScrollManager from "./components/ScrollManager";
import NotFound from "./pages/NotFound";
import Portfolio from "./pages/Portfolio";
import ProjectDetails from "./pages/ProjectDetails";

function App() {
  return (
    <div className="app">
      <ScrollManager />
      <Page>
        <Navigation />
        <main>
          <Routes>
            <Route path="/" element={<Portfolio />} />
            <Route path="/projects/:slug" element={<ProjectDetails />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
      </Page>
      <Footer />
    </div>
  );
}

export default App;
