import { useState } from "react";
import BiodataForm from "./components/BiodataForm";
import Preview from "./components/Preview";
import "./App.css";

function App() {
  const [formData, setFormData] = useState({});
  const [template, setTemplate] = useState(1);

  return (
    <div className="container">
      <h1>💍 ShaadiBio Generator</h1>

      <div className="template-switch">
        <button onClick={() => setTemplate(1)}>Template 1</button>
        <button onClick={() => setTemplate(2)}>Template 2</button>
      </div>

      <div className="main">
        <BiodataForm formData={formData} setFormData={setFormData} />
        <Preview formData={formData} template={template} />
      </div>
    </div>
  );
}

export default App;