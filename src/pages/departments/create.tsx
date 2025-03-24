import { Form, Input, Button, Select, SelectItem} from '@heroui/react';
import DefaultLayout from "@/layouts/default";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import  api  from '../../api/axios';

export default function CreateDepartment() {
	const [name, setName] = useState("");
	const [isActive, setIsActive] = useState("");
	const [error, setError] = useState("");
	const navigate = useNavigate();

	const handleCreateDepartment = async (e: any) => {

		e.preventDefault();
		setError("");

		try {
			api.post('departments',
				{ name, isActive },
				{ withCredentials: true } // Important for sending cookies
			);
			navigate("/departments"); // Redirect after successful login
		} catch (err) {
			console.log(e)
			setError("Invalid credentials. Please try again.");
		}
	}
	return (
		<DefaultLayout>
			<section className="flex flex-col items-center justify-center gap-4 py-8 md:py-10">
				{error && <p className="text-red-500">{error}</p>}
				<Form onSubmit={handleCreateDepartment} className="space-y-4">
					<Input
						isRequired
						name="name"
						defaultValue="miyuru@redblocks.com"
						label="Department Name"
						labelPlacement="outside"
						placeholder="Enter Department Name"
						type="text"
						value={name}
						onChange={(e) => setName(e.target.value)}
					/>
					<Select
						value={isActive}
						onChange={(e) => setIsActive(e.target.value === "1")} // Convert "1" -> true, "0" -> false
						className="max-w-xs"
						label="Department Active"
					>
						<SelectItem key="1" value="1">Active</SelectItem>
						<SelectItem key="0" value="0">Inactive</SelectItem>
					</Select>
					<Button type="submit" value="Save">Save</Button>
				</Form>
			</section>
		</DefaultLayout>
	)
}