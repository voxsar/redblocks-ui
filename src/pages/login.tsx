
import DefaultLayout from "@/layouts/default";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import  api  from '../api/axios';

const Login = () => {
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [error, setError] = useState("");
	const navigate = useNavigate();
	
	const handleLogin = async (e: any) => {
		
		e.preventDefault();
		setError("");
	
		try {
			api.post('auth/login',
				{ email, password },
				{ withCredentials: true } // Important for sending cookies
			);
			navigate("/users"); // Redirect after successful login
		} catch (err) {
			console.log(e)
			setError("Invalid credentials. Please try again.");
		}
	}

  return (
	<DefaultLayout>
	  <section className="flex flex-col items-center justify-center gap-4 py-8 md:py-10">
		<div className="flex h-screen justify-center items-center bg-gray-100">
			<div className="bg-white p-8 shadow-lg rounded-md w-96">
				<h2 className="text-2xl font-semibold mb-4">Login</h2>
				{error && <p className="text-red-500">{error}</p>}
				<form onSubmit={handleLogin} className="space-y-4">
				<input
					type="email"
					placeholder="Email"
					className="w-full p-2 border rounded"
					value={email}
					onChange={(e) => setEmail(e.target.value)}
					required
				/>
				<input
					type="password"
					placeholder="Password"
					className="w-full p-2 border rounded"
					value={password}
					onChange={(e) => setPassword(e.target.value)}
					required
				/>
				<button type="submit" className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700">
					Login
				</button>
				</form>
			</div>
		</div>
	  </section>
	</DefaultLayout>
  );
}

export default Login