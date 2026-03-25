import React, { useState } from "react";

function FolderArchitect() {
  const data = {
    Documents: ["Resume.pdf", "Notes.txt"],
    Images: ["photo1.jpg", "photo2.png"],
    Projects: ["ReactApp", "IoTProject"]
  };

  const [selectedFolder, setSelectedFolder] = useState(null);

  return (
    <div style={{
      display: "flex",
      minHeight: "100vh"
    }}>
      
      {/* Sidebar */}
      <div style={{
        width: "250px",
        background: "#2c3e50",
        color: "white",
        padding: "20px"
      }}>
        <h2>📁 Folders</h2>

        {Object.keys(data).map((folder, index) => (
          <div
            key={index}
            onClick={() => setSelectedFolder(folder)}
            style={{
              padding: "10px",
              margin: "10px 0",
              cursor: "pointer",
              background: selectedFolder === folder ? "#34495e" : "transparent"
            }}
          >
            {folder}
          </div>
        ))}
      </div>

      {/* Content */}
      <div style={{ padding: "30px", flex: 1 }}>
        <h2>📄 Files</h2>

        {selectedFolder ? (
          <ul>
            {data[selectedFolder].map((file, i) => (
              <li key={i}>{file}</li>
            ))}
          </ul>
        ) : (
          <p>Select a folder</p>
        )}
      </div>
    </div>
  );
}

export default FolderArchitect;
