import { render, screen } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router-dom";
import ProductsPage from "@/pages/ProductsPage";

test("shows loading initially", () => {
  const router = createMemoryRouter([
    { path: "*", element: <ProductsPage /> },
  ])

  render(
    <RouterProvider
      router={router}
      future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
    />
  );

  expect(screen.getByText(/loading/i)).toBeInTheDocument();
});
