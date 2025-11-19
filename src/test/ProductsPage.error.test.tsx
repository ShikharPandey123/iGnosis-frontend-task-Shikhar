import { render, screen, waitFor } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router-dom";
import ProductsPage from "@/pages/ProductsPage";
import { http } from "msw";
import { server } from "@/mocks/server";

test("shows error state when API returns 500", async () => {
  // Override /products to return 500
  server.use(
    http.get('/products', async ({ request }) => {
      return new Response(null, { status: 500 });
    })
  );

  const router = createMemoryRouter([
    { path: "*", element: <ProductsPage /> },
  ]);

  render(
    <RouterProvider
      router={router}
      future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
    />
  );

  await waitFor(() => {
    expect(screen.getByText(/error fetching products/i)).toBeInTheDocument();
  });
});
