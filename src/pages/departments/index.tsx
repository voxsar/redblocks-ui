import { useEffect, useState } from "react";
import api from "@/api/axios"; // Import the Axios instance
import { Table, TableHeader, TableBody, TableColumn, TableRow, TableCell } from "@heroui/table";
import DefaultLayout from "@/layouts/default";

export default function IndexDepartment() {
	const [departments, setDepartments] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState("");

	// Fetch users on component mount
	useEffect(() => {
		api.get("/departments") // Adjust endpoint if necessary
			.then((res) => {
				setDepartments(res.data);
				setLoading(false);
			})
			.catch((err) => {
				setError("Failed to load users.");
				setLoading(false);
			});
	}, []);

	return (
		<DefaultLayout>
			<section className="flex flex-col items-center justify-center gap-4 py-8 md:py-10">
				<h2 className="text-xl font-bold">User List</h2>

				{loading && <p>Loading users...</p>}
				{error && <p className="text-red-500">{error}</p>}

				{!loading && !error && (
					<Table aria-label="User list table">
						<TableHeader>
							<TableColumn>NAME</TableColumn>
							<TableColumn>ROLE</TableColumn>
							<TableColumn>STATUS</TableColumn>
						</TableHeader>
						<TableBody>
							{departments.map((department) => (
								<TableRow key={department.id}>
									<TableCell>{department.name}</TableCell>
									<TableCell>{department.isActive}</TableCell>
								</TableRow>
							))}
						</TableBody>
					</Table>
				)}
			</section>
		</DefaultLayout>
	);
}
