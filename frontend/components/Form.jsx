import logo from '../src/assets/logo.png';
import { Link } from "react-router-dom";
import '../pages/Signup.css'
import { useState } from "react";
const Form = ({handler,setdata,usedFor,mutation,Forward,error,link,data}) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    
    <main className="signup-page">
      <section className="signup-card">

        <div className="brand">
          <div className="brand-icon">
            <img src={logo} fetchPriority='high' /></div>
          <span>Evernest</span>
        </div>

        <div className="signup-header">
        
          <h1>{usedFor}</h1>
          <p>Enter your details to enter as admin.</p>
        </div>

        <form className="signup-form" onSubmit={handler}>

          <div className="input-group">
            <label>Email address</label>
            <input
              type="email"
              placeholder="you@example.com"
              required
              autoComplete="email"
          onChange={(e) => {
      setdata((pre) => ({ ...pre, email: e.target.value }));
    }}
              value={data.email}
            />
          </div>

          <div className="input-group">
            <label>Password</label>

            <div className="password-wrapper">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                required
                autoComplete="new-password"
                onChange={(e) => {
      setdata((pre) => ({ ...pre, password: e.target.value }));
    }}
    value={data.password}
              />

              <button
                type="button"
                className="toggle-password"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>
            <p className="error text-red-500">{mutation.isError && error}</p>
          <button disabled={mutation.isPending} type="submit" className="signup-button">
          {mutation.isPending ? "Loading..." : <>Enter account <span>→</span></> }  
          </button>

        </form>

      

     

        <p className="login-text">
          Already have entered
         <Link to={link}> {Forward}</Link>
        </p>
         
        <p className="terms">
          By continuing, you agree to our Terms & Privacy Policy.
        </p>

      </section>
    </main>
  
  )
}

export default Form
