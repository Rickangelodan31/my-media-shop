import { useState } from "react";
import { sendMessage } from "../lib/api";

export default function MessageBox() {
  const [text, setText] = useState("");
  const [status, setStatus] = useState("");

  const submit = async () => {
    await sendMessage(text);
    setStatus("Sent!");
    setText("");
  };

  return (
    <div className="card p-3">
      <textarea className="form-control mb-2" placeholder="Ask a question..." value={text} onChange={e => setText(e.target.value)} />
      <div className="d-flex justify-content-between">
        <small className="text-muted">{status}</small>
        <button className="btn btn-primary" onClick={submit}>Send</button>
      </div>
    </div>
  );
}
