import { render, screen, waitFor } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router-dom";
import ProductsPage from "@/pages/ProductsPage";
import { http } from "msw";
import { server } from "@/mocks/server";

test("shows empty state when API returns no products", async () => {
  // Override the /products handler to return an empty result for this test only
  server.use(
    http.get('/products', async ({ request }) => {
      return new Response(JSON.stringify({ items: [], page: 1, limit: 10, total: 0 }), {
        headers: { 'Content-Type': 'application/json' },
      })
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
    expect(screen.getByText(/no products found/i)).toBeInTheDocument();
  });
});
