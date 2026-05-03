import React from "react";
import { render, RenderOptions } from "@testing-library/react";
import { AppContext } from "./AppContext";
import type { NoteData, User } from "./types";

export const mockUser: User = {
  id: "1",
  username: "testuser",
  email: "test@example.com",
};

export const mockNote: NoteData = {
  id: "note-1",
  title: "Test Note",
  content: "<p>Test content</p>",
  is_completed: false,
  created_at: "2026-02-07T00:00:00Z",
  due_date: "2026-02-10T00:00:00Z",
  author: {
    id: "1",
    username: "testuser",
  },
};

export const mockContextValue = {
  saveUser: jest.fn(),
  user: mockUser,
  setUser: jest.fn(),
  saveJwtToken: jest.fn(),
  loggedIn: true,
  setLoggedIn: jest.fn(),
  logUserOut: jest.fn(),
  notes: [mockNote],
  setNotes: jest.fn(),
  showSideBar: false,
  setShowSideBar: jest.fn(),
  getToken: jest.fn(() => "mock-token"),
};

interface CustomRenderOptions extends Omit<RenderOptions, "wrapper"> {
  contextValue?: typeof mockContextValue;
}

export function renderWithContext(
  ui: React.ReactElement,
  { contextValue = mockContextValue, ...renderOptions }: CustomRenderOptions = {}
) {
  function Wrapper({ children }: { children: React.ReactNode }) {
    return (
      <AppContext.Provider value={contextValue}>{children}</AppContext.Provider>
    );
  }

  return {
    ...render(ui, { wrapper: Wrapper, ...renderOptions }),
    contextValue,
  };
}

export function setupFetchMock(
  response: Record<string, unknown> = { success: true },
  status = 200
) {
  global.fetch = jest.fn(() =>
    Promise.resolve({
      ok: status === 200,
      status,
      json: () => Promise.resolve(response),
    } as Response)
  );
}

export function setupNavigateMock() {
  const mockNavigate = jest.fn();
  jest.mock("react-router-dom", () => ({
    ...jest.requireActual("react-router-dom"),
    useNavigate: () => mockNavigate,
  }));
  return mockNavigate;
}
