import React, { useState } from "react";

function FileInput() {

  const [file, setFile] = useState(null);

  const handleChange = (e) => {
    setFile(e.target.files[0]);
  };

  return (
    <div>
      <h2>File Input Example</h2>

      <input
        type="file"
        onChange={handleChange}
      />

      {file && (
        <div>
          <h3>Selected File:</h3>
          <p>{file.name}</p>
          <p>Size: {file.size} bytes</p>
        </div>
      )}

    </div>
  );
}

export default FileInput;