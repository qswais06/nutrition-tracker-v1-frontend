import { useState } from "react";
import { Link } from "react-router-dom";

export default function AuthForm({mode}){
    const isLogin = mode === 'login'; // if ive just used islogin=mode then in my conditional statement the answer is always true as isLogin is always a non-empty string not a boolena with true or false

    const [fullName, setFullName]= useState('');
    const [password, setPassword]=useState('');
    const [email,setEmail]=useState('');
    const [checkPassword, setCheckPassword]=useState('');

    const [error, setError]= useState(null);
    const [isSubmitting, setIsSubmitting]= useState(false);


    const handleSubmit = async(e)=>{
        e.preventDefault();
        setError(null); //if user fixes password the old error goes(reset basically)
        if(!isLogin && password !== checkPassword){
            setError("Password Does Not Match");
            return;
        }
        const payload = isLogin
        ? { email, password }
        : { fullName, email, password };

        console.log("Ready to send payload:", payload);
    }

    return(
        <div>
            <h1>
                {isLogin ? 'Welcome Back' : 'Create an Account'}
            </h1>

            <form onSubmit={handleSubmit}>
                {!isLogin && (
                        <div>
                            <label>FullName</label>
                            <input
                                type='text'
                                required
                                value={fullName}
                                onChange={(e)=>setFullName(e.target.value)}
                                placeholder="Qais SWAIS"
                            />
                        </div>
                    )}

                    <div>
                        <label>email</label>
                        <input 
                        type="email"
                        required
                        value={email}
                        onChange={(e)=>setEmail(e.target.value)}
                        placeholder="abc.z@gmail.com"
                        />
                    </div>

                    <div>
                        <label>password</label>
                        <input
                        type="password"
                        required
                        value={password}
                        onChange={(e)=>setPassword(e.target.value)}
                        placeholder="••••••••"
                       />
                    </div>

                    {!isLogin && (
                        <div>
                            <label>Confirm Password</label>
                            <input
                            type="password"
                            required
                            value={checkPassword}
                            onChange={(e)=>setCheckPassword(e.target.value)}
                            placeholder="••••••••"/>
                        </div>
                    )}

                    {error && <p className="text-red-600">{error}</p>}
                    <button type="submit"
                    disabled={isSubmitting}
                    >     
                    {isSubmitting ? "Please wait..." : isLogin ? "Login" : "Register"}
                    </button>
                    
                    

            </form>

            <p>
                {isLogin ? 
                (<>
                    Dont Have an Account?{" "}
                    <Link to="/register" className="font-medium text-blue-600">
                    Register
                    </Link>
                </>    
            
            ):(
                <>
                 Already have an account?{" "}
                 <Link to="/login" className="font-medium text-blue-600">
                 Login
                 </Link>
                </>
                
            )}
            </p>
        </div>
    )
}