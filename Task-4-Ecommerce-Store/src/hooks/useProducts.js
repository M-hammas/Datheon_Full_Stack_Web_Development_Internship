import { useEffect, useState } from "react";
import { getProducts } from "../services/api";

// Cache products globally
let cachedProducts = null;

function useProducts() {
  const [products, setProducts] = useState(cachedProducts || []);
  const [loading, setLoading] = useState(!cachedProducts);
  const [error, setError] = useState("");

  useEffect(() => {
    // Already loaded → don't call API again
    if (cachedProducts) return;

    async function fetchProducts() {
      try {
        const data = await getProducts();

        const formattedProducts = data.map((item) => ({
          id: item.id,
          name: item.title,
          title: item.title,
          description: item.description,
          image: item.image,
          price: Math.round(item.price),
          oldPrice: Math.round(item.price * 1.2),
          rating: {
            rate: Math.round(item.rating.rate),
            count: item.rating.count,
          },
          reviews: item.rating.count,
          category: item.category,
          discount: "-20%",
        }));

        cachedProducts = formattedProducts;
        setProducts(formattedProducts);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
  }, []);

  return {
    products,
    loading,
    error,
  };
}

export default useProducts;