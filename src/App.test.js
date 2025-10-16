import { render, screen } from "@testing-library/react";
import App from "./App";
import { AuthProvider } from "./AuthContext";

test("renders learn react link", async () => {
  render(
    <AuthProvider>
      <App />
    </AuthProvider>
  );
  const linkElement = await screen.findByRole("button", { name: /Sign In/i });
  expect(linkElement).toBeInTheDocument();
});
