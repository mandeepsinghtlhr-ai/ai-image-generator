import { useState } from "react";

function App() {
  const [prompt, setPrompt] = useState("");
  const [imageUrl, setImageUrl] = useState("");

  const generateImage = async () => {
    const response = await fetch("http://localhost:5000/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt }),
    });

    const data = await response.json();
    setImageUrl(data.imageUrl);
  };

  return (
    <div style={{ textAlign: "center", padding: "50px" }}>
      <h1>🎨 AI Image Generator</h1>
      <input
        type="text"
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        placeholder="Enter a prompt..."
        style={{ padding: "10px", width: "300px" }}
      />
      <button onClick={generateImage} style={{ marginLeft: "10px", padding: "10px" }}>
        Generate Image
      </button>
      {imageUrl && (
        <div>
          <h2>Result:</h2>
          <img src={imageUrl} alt="Generated" width="400" />
        </div>
      )}
    </div>
  );
}

export default App;
