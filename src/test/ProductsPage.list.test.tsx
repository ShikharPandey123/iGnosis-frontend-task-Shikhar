import { render, screen, waitFor } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router-dom";
import ProductsPage from "@/pages/ProductsPage";
import { http } from "msw";
import { server } from "@/mocks/server";

const product = {
  id: "test-1",
  name: "Test Product",
  price: 1999,
  category: "Test",
  inStock: true,
  description: "A test product",
  image: "",
};

test("renders product list when API returns items", async () => {
  server.use(
    http.get('/products', async ({ request }) => {
      return new Response(JSON.stringify({ items: [product], page: 1, limit: 10, total: 1 }), {
        headers: { 'Content-Type': 'application/json' },
      });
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
    expect(screen.getByRole('heading', { name: /test product/i })).toBeInTheDocument();
  });
});
