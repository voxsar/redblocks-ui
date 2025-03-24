import { useEffect, useState } from "react";
import api from "@/api/axios"; // Import the Axios instance
import { Table, TableHeader, TableBody, TableColumn, TableRow, TableCell } from "@heroui/table";
import DefaultLayout from "@/layouts/default";

export default function IndexUser() {
	const [users, setUsers] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState("");

	// Fetch users on component mount
	useEffect(() => {
		api.get("/users") // Adjust endpoint if necessary
			.then((res) => {
				setUsers(res.data);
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
							{users.map((user) => (
								<TableRow key={user.id}>
									<TableCell>{user.name}</TableCell>
									<TableCell>{user.role}</TableCell>
									<TableCell>{user.status}</TableCell>
								</TableRow>
							))}
						</TableBody>
					</Table>
				)}
			</section>
		</DefaultLayout>
	);
}
