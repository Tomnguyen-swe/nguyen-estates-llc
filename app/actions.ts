"use server";

export type ContactFormState = {
	status: "idle" | "success" | "error";
	message: string;
};

const initialErrorMessage =
	"We could not send your message. Please try again in a moment.";

function getStringField(formData: FormData, field: string) {
	const value = formData.get(field);
	return typeof value === "string" ? value.trim() : "";
}

export async function sendContactMessage(
	_prevState: ContactFormState,
	formData: FormData,
): Promise<ContactFormState> {
	const name = getStringField(formData, "name");
	const email = getStringField(formData, "email");
	const message = getStringField(formData, "message");

	if (!name || !email || !message) {
		return {
			status: "error",
			message: "Please complete all fields before sending.",
		};
	}

	const endpoint = process.env.SES_EMAIL_API;

	if (!endpoint) {
		return {
			status: "error",
			message: initialErrorMessage,
		};
	}

	try {
		const response = await fetch(endpoint, {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
			},
      body: JSON.stringify({
        name,
        email,
        message,
      }),
		});

		if (!response.ok) {
			return {
				status: "error",
				message: initialErrorMessage,
			};
		}

		return {
			status: "success",
			message: "Thanks. Your message has been sent.",
		};
	} catch {
		return {
			status: "error",
			message: initialErrorMessage,
		};
	}
}
