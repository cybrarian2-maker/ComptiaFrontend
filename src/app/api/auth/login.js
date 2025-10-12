// /app/api/auth/login.js
import { apiUrl } from "../Api.config"; 

// Yeh function user ke credentials (username/password) ko backend pe bhejta hai
export default async function loginUser(formData) {
  try {
    const response = await fetch(`${apiUrl}/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        // Backend ke requirement ke hisab se 'email' ya 'username' use karo
        email: formData.username, 
        password: formData.password,
      }),
    });

    // Agar response status 200 nahi to error throw karo
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    // Response ko JSON me convert karo
    const data = await response.json();
    console.log("Fetched Data:", data);

    return data; // isse loginPage me result mil jayega
  } catch (error) {
    console.error("Error during login:", error);
    throw error; // error ko wapas bhej do taake frontend handle kare
  }
}
