import { useState } from "react";

function Login() {
  const [isLogin, setIsLogin] = useState(false);

  return (
    <div>
      <h2>
        {isLogin ? "Welcome Harshal 👋" : "Please Login"}
      </h2>

      <button onClick={() => setIsLogin(!isLogin)}>
        {isLogin ? "Logout" : "Login"}
      </button>
    </div>
  );
}

export default Login;
