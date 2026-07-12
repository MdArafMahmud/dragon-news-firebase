import { Link } from "react-router";


const Register = () => {
  const handleRegister=(e)=>{
    e.preventDefault();
    console.log(e.target);
    const form = e.target;
    const name = form.name.value;
    const photo = form.photo.value;
    const email = form.email.value;
    const password = form.password.value;
    console.log({name, photo,email,password});
  };
  return (
    <div>
      <div className="flex justify-center min-h-screen items-center">
         <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
            <h2 className="font-semibold text-2xl text-center py-5">Register your account</h2>
      <form onSubmit={handleRegister} className="card-body">
        <fieldset className="fieldset">
           <label className="label">Name</label>
          <input name="name" type="text"  className="input" placeholder="Name" required/>
           <label className="label">Photo URL</label>
          <input type="number" className="input" placeholder="12345" />
          <label className="label">Email</label>
          <input type="email" className="input" placeholder="Email" />
          <label className="label">Password</label>
          <input type="password" className="input" placeholder="Password" />
          {/* <div><a className="link link-hover">Forgot password?</a></div> */}
          <button type="submit" className="btn btn-neutral mt-4">Register</button>
        </fieldset>
      </form>
      <h3 className="font-semibold text-center pb-6">Already have an account? <Link className="text-secondary" to="/auth/login">Login</Link></h3>
    </div>
    </div>
    </div>
  );
};

export default Register;