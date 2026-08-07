import { useState } from "react";
import Button from "./Button";
import InputField from "./InputField";

function SettingsForm() {
	const [formData, setFormData] = useState({
		name: "",
		email: "",
		language: "JavaScript",
		experience: "Beginner",
		theme: "Light",
		notification: true,
	});

	function handleChange(e) {
		const { name, value, type, checked } = e.target;

		setFormData({
			...formData,
			[name]: type === "checkbox" ? checked : value,
		});
	}

	function handleSubmit(e) {
		e.preventDefault();

		console.log(formData);

		alert("Settings Saved Successfully!");
	}

	return (
		<form onSubmit={handleSubmit}>
			<InputField
				label="Name"
				name="name"
				value={formData.name}
				onChange={handleChange}
				placeholder="Enter your name"
			/>

			<InputField
				label="Email"
				type="email"
				name="email"
				value={formData.email}
				onChange={handleChange}
				placeholder="Enter your email"
			/>

			<label>Preferred Language</label>

			<select name="language" value={formData.language} onChange={handleChange}>
				<option>JavaScript</option>
				<option>Python</option>
				<option>C++</option>
				<option>Java</option>
			</select>

			<label>Experience Level</label>

			<select
				name="experience"
				value={formData.experience}
				onChange={handleChange}
			>
				<option>Beginner</option>
				<option>Intermediate</option>
				<option>Advanced</option>
			</select>

			<label>Theme</label>

			<select name="theme" value={formData.theme} onChange={handleChange}>
				<option>Light</option>
				<option>Dark</option>
			</select>

			<div style={{ marginTop: "15px" }}>
				<input
					type="checkbox"
					name="notification"
					checked={formData.notification}
					onChange={handleChange}
				/>

				<label style={{ marginLeft: "8px" }}>Enable Notifications</label>
			</div>

			<br />

			<Button text="Save Settings" />
		</form>
	);
}

export default SettingsForm;
