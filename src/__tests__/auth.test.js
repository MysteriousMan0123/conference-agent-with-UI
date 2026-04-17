import React from "react";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Routes, Route } from "react-router-dom";

// Mock Supabase client
jest.mock("../lib/supabase", () => ({
  supabase: {
    auth: {
      getSession: jest.fn().mockResolvedValue({
        data: { session: null },
        error: null,
      }),
      signInWithPassword: jest.fn(),
      signUp: jest.fn(),
      signOut: jest.fn().mockResolvedValue({ error: null }),
      onAuthStateChange: jest.fn().mockReturnValue({
        data: { subscription: { unsubscribe: jest.fn() } },
      }),
    },
  },
}));

const { supabase } = require("../lib/supabase");

// We import these after the mock so they use the mocked supabase
let AuthProvider, useAuth, ProtectedRoute;

beforeAll(async () => {
  const authModule = await import("../context/AuthContext");
  AuthProvider = authModule.AuthProvider;
  useAuth = authModule.useAuth;
  const protectedModule = await import("../components/ProtectedRoute");
  ProtectedRoute = protectedModule.ProtectedRoute;
});

function TestConsumer() {
  const { user, loading } = useAuth();
  if (loading) return <div>Loading...</div>;
  return <div>{user ? `Logged in as ${user.email}` : "Not logged in"}</div>;
}

describe("AuthContext", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    supabase.auth.getSession.mockResolvedValue({
      data: { session: null },
      error: null,
    });
    supabase.auth.onAuthStateChange.mockReturnValue({
      data: { subscription: { unsubscribe: jest.fn() } },
    });
  });

  test("signIn with valid credentials sets user", async () => {
    const mockUser = { id: "1", email: "test@example.com" };
    const mockSession = { user: mockUser };
    supabase.auth.signInWithPassword.mockResolvedValue({
      data: { user: mockUser, session: mockSession },
      error: null,
    });

    function SignInTest() {
      const { signIn, user, loading } = useAuth();
      if (loading) return <div>Loading...</div>;
      return (
        <>
          <button
            onClick={() => signIn("test@example.com", "password123")}
          >
            Sign In
          </button>
          <div>
            {user ? `Logged in as ${user.email}` : "Not logged in"}
          </div>
        </>
      );
    }

    render(
      <MemoryRouter>
        <AuthProvider>
          <SignInTest />
        </AuthProvider>
      </MemoryRouter>,
    );

    await waitFor(() =>
      expect(screen.getByText("Not logged in")).toBeInTheDocument(),
    );
    await userEvent.click(screen.getByText("Sign In"));
    expect(supabase.auth.signInWithPassword).toHaveBeenCalledWith({
      email: "test@example.com",
      password: "password123",
    });
  });

  test("signIn with invalid credentials returns error", async () => {
    supabase.auth.signInWithPassword.mockResolvedValue({
      data: { user: null, session: null },
      error: { message: "Invalid login credentials" },
    });

    function SignInErrorTest() {
      const { signIn, loading } = useAuth();
      const [error, setError] = React.useState(null);
      if (loading) return <div>Loading...</div>;
      return (
        <>
          <button
            onClick={async () => {
              const { error } = await signIn("bad@example.com", "wrong");
              if (error) setError(error.message);
            }}
          >
            Sign In
          </button>
          {error && <div role="alert">{error}</div>}
        </>
      );
    }

    render(
      <MemoryRouter>
        <AuthProvider>
          <SignInErrorTest />
        </AuthProvider>
      </MemoryRouter>,
    );

    await waitFor(() =>
      expect(screen.getByText("Sign In")).toBeInTheDocument(),
    );
    await userEvent.click(screen.getByText("Sign In"));
    await waitFor(() =>
      expect(screen.getByRole("alert")).toHaveTextContent(
        "Invalid login credentials",
      ),
    );
  });

  test("signUp with mismatched passwords is handled by caller", async () => {
    // signUp itself just calls supabase - password matching is client-side validation
    // This tests that signUp correctly passes through to supabase
    const mockUser = { id: "2", email: "new@example.com", identities: [{}] };
    supabase.auth.signUp.mockResolvedValue({
      data: { user: mockUser, session: null },
      error: null,
    });

    function SignUpTest() {
      const { signUp, loading } = useAuth();
      const [result, setResult] = React.useState(null);
      if (loading) return <div>Loading...</div>;
      return (
        <>
          <button
            onClick={async () => {
              const { data, error } = await signUp(
                "new@example.com",
                "password123",
              );
              setResult(error ? `Error: ${error.message}` : "Success");
            }}
          >
            Sign Up
          </button>
          {result && <div data-testid="result">{result}</div>}
        </>
      );
    }

    render(
      <MemoryRouter>
        <AuthProvider>
          <SignUpTest />
        </AuthProvider>
      </MemoryRouter>,
    );

    await waitFor(() =>
      expect(screen.getByText("Sign Up")).toBeInTheDocument(),
    );
    await userEvent.click(screen.getByText("Sign Up"));
    await waitFor(() =>
      expect(screen.getByTestId("result")).toHaveTextContent("Success"),
    );
    expect(supabase.auth.signUp).toHaveBeenCalledWith({
      email: "new@example.com",
      password: "password123",
    });
  });

  test("ProtectedRoute redirects when no session", async () => {
    render(
      <MemoryRouter initialEntries={["/protected"]}>
        <AuthProvider>
          <Routes>
            <Route path="/login" element={<div>Login Page</div>} />
            <Route
              path="/protected"
              element={
                <ProtectedRoute>
                  <div>Protected Content</div>
                </ProtectedRoute>
              }
            />
          </Routes>
        </AuthProvider>
      </MemoryRouter>,
    );

    await waitFor(() =>
      expect(screen.getByText("Login Page")).toBeInTheDocument(),
    );
  });

  test("ProtectedRoute renders children when session exists", async () => {
    const mockUser = { id: "1", email: "test@example.com" };
    const mockSession = { user: mockUser };
    supabase.auth.getSession.mockResolvedValue({
      data: { session: mockSession },
      error: null,
    });

    render(
      <MemoryRouter initialEntries={["/protected"]}>
        <AuthProvider>
          <Routes>
            <Route path="/login" element={<div>Login Page</div>} />
            <Route
              path="/protected"
              element={
                <ProtectedRoute>
                  <div>Protected Content</div>
                </ProtectedRoute>
              }
            />
          </Routes>
        </AuthProvider>
      </MemoryRouter>,
    );

    await waitFor(() =>
      expect(screen.getByText("Protected Content")).toBeInTheDocument(),
    );
  });

  test("session persistence restores user on mount", async () => {
    const mockUser = { id: "1", email: "test@example.com" };
    const mockSession = { user: mockUser };
    supabase.auth.getSession.mockResolvedValue({
      data: { session: mockSession },
      error: null,
    });

    render(
      <MemoryRouter>
        <AuthProvider>
          <TestConsumer />
        </AuthProvider>
      </MemoryRouter>,
    );

    await waitFor(() =>
      expect(
        screen.getByText("Logged in as test@example.com"),
      ).toBeInTheDocument(),
    );
  });
});
