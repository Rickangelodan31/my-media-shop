import { useState } from "react";
import { Link } from "react-router-dom";

export default function SignIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submit = (e: any) => {
    e.preventDefault();
    console.log("Sign In:", email, password);
  };

  return (
    <div className="col-md-4 mx-auto">
      <h2 className="mb-3">Sign In</h2>
      <form onSubmit={submit}>
        <div className="mb-3">
          <input type="email" className="form-control" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
        </div>
        <div className="mb-3">
          <input type="password" className="form-control" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} />
        </div>
        <button className="btn btn-primary w-100" type="submit">Sign In</button>
      </form>
      <p className="mt-2">Don't have an account? <Link to="/signup">Sign Up</Link></p>
    </div>
  );
}
