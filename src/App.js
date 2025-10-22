import React,{useState} from "react";
import axios from "axios";  
import './App.css';


function App() {
  const [text, setText] = useState("");
  const [summary, setSummary] = useState("");
  const [file, setFile] = useState(null);
  const [youtubeURL, setYoutubeURL] = useState("");
  const [mode, setMode] = useState("text"); // "text", "file", "youtube"
  const [loading, setLoading] = useState(false);

  const handleSummarize = async () => {
    setLoading(true);
    setSummary("");

    try {
      let response;

      if (mode === "text") {
        if (!text.trim()) {
          return alert("Please enter some text to summarize.");          
        }
        // response = await axios.post("http://localhost:5000/summarize/text", { text });
        const BASE_URL = process.env.REACT_APP_BACKEND_URL || "";
        response = await axios.post(`${BASE_URL}/summarize/text`, { text });

      } 
      else if (mode === "pdf") {
        if (!file) {
          return alert("Please upload a PDF file to summarize.");
        }
        const formData = new FormData();
        formData.append("file", file);
        const BASE_URL = process.env.REACT_APP_BACKEND_URL || "";
        response = await axios.post(`${BASE_URL}/summarize/pdf`, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      } 
      else if (mode === "youtube") {
        if (!youtubeURL.trim()) {
          return alert("Please enter a YouTube video URL to summarize.");
        }
        const BASE_URL = process.env.REACT_APP_BACKEND_URL || "";
        response = await axios.post(`${BASE_URL}/summarize/youtube`, { url: youtubeURL });
      }

      setSummary(response.data.summary);
    } 
    catch (error) {
      console.error("Error during summarization:", error);
      alert("An error occurred while summarizing. Please try again.");
    } 
    finally {
      setLoading(false);
    }
  }

  return (
    <div className="App">
      <h1>🧠 AI Summarizer App (Text,PDF, and youtube)</h1>
      <div className="more-buttons">
        <button className="(mode === 'text' ? 'active' : '')" onClick={() => setMode('text')}>Text</button>
        <button className="(mode === 'pdf' ? 'active' : '')" onClick={() => setMode('pdf')}>PDF</button>
        <button className="(mode === 'youtube' ? 'active' : '')" onClick={() => setMode('youtube')}>YouTube</button>
      </div>

      {mode === "text" && (
        <div className="text-mode">
          <textarea placeholder="Enter Your text to summarize..." rows={10} value={text} onChange={(e) => setText(e.target.value)}></textarea>
        </div>
      )}

      {mode === "pdf" && (
        <div className="pdf-mode">
          <input type="file" accept="application/pdf" onChange={(e) => setFile(e.target.files[0])} />
        </div>
      )}
      
      {mode === "youtube" && (
        <div className="youtube-mode">
          <input type="text" placeholder="Enter Your YouTube video URL..." value={youtubeURL} onChange={(e) => setYoutubeURL(e.target.value)} />
        </div>
      )}
      
      <button onClick={(handleSummarize)} disabled={loading}>
        { loading ? "Summarizing..." : "Summarize" }
      </button>

      {summary && (
        <div className="summary-result">
          <h2>📝Summary:</h2>
          <p>{summary}</p>
        </div>
      )}

    </div>
  );
}

export default App;
