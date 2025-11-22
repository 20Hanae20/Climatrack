import { POST } from "../route";
import { NextRequest } from "next/server";

// Mock connectDB and registerUser to avoid real DB interactions
jest.mock("@/lib/db", () => ({ connectDB: jest.fn() }));
jest.mock("@/lib/auth-service", () => ({ registerUser: jest.fn() }));

import { registerUser } from "@/lib/auth-service";

describe("POST /api/auth/register", () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it("should call registerUser and return created user", async () => {
    // Mock registerUser implementation
    (registerUser as unknown as jest.Mock).mockResolvedValue({
      user: {
        _id: "123",
        firstName: "Test",
        lastName: "User",
        email: "test@example.com",
        role: "STUDENT",
      },
      token: "tok",
    });

    // Create a mock FormData
    const formData = new FormData();
    formData.append("firstName", "Test");
    formData.append("lastName", "User");
    formData.append("email", "test@example.com");
    formData.append("password", "password123");
    formData.append("role", "STUDENT");
    const photo = new Blob(["test"], { type: "image/jpeg" });
    formData.append("photo", photo, "test.jpg");

    // Create a mock NextRequest
    const request = new NextRequest("http://localhost/api/auth/register", {
      method: "POST",
      body: formData,
    });

    // Call the route handler
    const response = await POST(request);
    const body = await response.json();

    // Assert the response
    expect(response.status).toBe(200);
    expect(body.user).toHaveProperty("id");
    expect(body.user).toHaveProperty("firstName", "Test");
    expect(body.user).toHaveProperty("lastName", "User");
    expect(body.user).toHaveProperty("email", "test@example.com");
    expect(body.user).toHaveProperty("role", "STUDENT");

    // Ensure registerUser was called with expected payload
    expect(registerUser).toHaveBeenCalled();
  });
});
