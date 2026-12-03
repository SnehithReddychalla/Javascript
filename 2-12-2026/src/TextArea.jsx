import React, { useState } from "react";

function TextArea() {

  const [message, setMessage] = useState("");

  return (
    <div>
      <h2>Text Area Example</h2>

      <textarea
        placeholder="Enter your message"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        rows="5"
        cols="30"
      />

      <h3>Your Message:</h3>
      <p>{message}</p>

    </div>
  );
}

export default TextArea;