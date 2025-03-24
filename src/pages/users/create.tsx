import { Form, Input, Button } from '@heroui/react';
import DefaultLayout from "@/layouts/default";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import  api  from '../../api/axios';

export default function CreateUser() {
	const [email, setEmail] = useState("");
	const [firstName, setFirstName] = useState("");
	const [lastName, setLastName] = useState("");
	const [username, setUsername] = useState("");
	const [error, setError] = useState("");
	const navigate = useNavigate();

	const handleCreateUser = async (e: any) => {

		e.preventDefault();
		setError("");

		try {
			api.post('users',
				{ email, firstName, lastName, username },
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
				{error && <p className="text-red-500">{error}</p>}
				<Form onSubmit={handleCreateUser} className="space-y-4">
					<Input
						isRequired
						name="email"
						defaultValue="miyuru@redblocks.com"
						label="Email"
						labelPlacement="outside"
						placeholder="Enter your Email"
						type="email"
						value={email}
						onChange={(e) => setEmail(e.target.value)}
					/>
					<Input
						isRequired
						name="firstName"
						label="First Name"
						labelPlacement="outside"
						placeholder="Enter your First Name"
						value={firstName}
						onChange={(e) => setFirstName(e.target.value)}
						validate={(value) => {
							if (value.length < 3) {
								return "First Name must be at least 2 characters long";
							}
						}}
					/>
					<Input
						isRequired
						name="lastName"
						label="Last Name"
						labelPlacement="outside"
						placeholder="Enter your Last Name"
						value={lastName}
						onChange={(e) => setLastName(e.target.value)}
						validate={(value) => {
							if (value.length < 3) {
								return "Last Name must be at least 2 characters long";
							}
						}}
					/>
					<Input
						isRequired
						name="username"
						label="Username"
						labelPlacement="outside"
						placeholder="Enter your username"
						value={username}
						onChange={(e) => setUsername(e.target.value)}
						validate={(value) => {
							if (value.length < 3) {
								return "Username must be at least 3 characters long";
							}

							return value === "admin" ? "It cannot be admin" : null;
						}}
					/>
					<Button type="submit" value="Save">Save</Button>
				</Form>
			</section>
		</DefaultLayout>
	)
}