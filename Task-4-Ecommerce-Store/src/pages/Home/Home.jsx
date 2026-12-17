import { useState, useEffect, useRef } from "react";

import Navbar from "../../components/Navbar/Navbar";
import Hero from "../../components/Hero/Hero";
import Filters from "../../components/Filters/Filters";
import ProductGrid from "../../components/ProductGrid/ProductGrid";
import Pagination from "../../components/Search/Pagination/Pagination";
import MobileBottomNav from "../../components/MobileBottomNav";

import useProducts from "../../hooks/useProducts";
import "./Home.css";

function Home() {
  const { products, loading, error } = useProducts();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("default");
  const [currentPage, setCurrentPage] = useState(1);

  const productsRef = useRef(null);

  useEffect(() => {
  if (search.trim().length >= 2) {
    productsRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }
}, [search]);

useEffect(() => {
  if (category !== "All") {
    setTimeout(() => {
      productsRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 50);
  }
}, [category]);

  useEffect(() => {
    setCurrentPage(1);
  }, [search, category, sort]);

  let filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" ||
      product.category === category;

    return matchesSearch && matchesCategory;
  });

  if (sort === "low-high") {
    filteredProducts.sort((a, b) => a.price - b.price);
  }

  if (sort === "high-low") {
    filteredProducts.sort((a, b) => b.price - a.price);
  }

  const productsPerPage = 8;

  const lastProduct = currentPage * productsPerPage;
  const firstProduct = lastProduct - productsPerPage;

  const currentProducts = filteredProducts.slice(
    firstProduct,
    lastProduct
  );

  const totalPages = Math.ceil(
    filteredProducts.length / productsPerPage
  );

  return (
    <>
     <Navbar
  search={search}
  setSearch={setSearch}
  category={category}
  setCategory={setCategory}
/>

      <Hero />

      <section className="home-category-strip" aria-label="Product categories">
        {['All', ...Array.from(new Set(products.map((product) => product.category))).slice(0, 7)].map((item) => (
          <button
            key={item}
            className={category === item ? "category-chip active" : "category-chip"}
            onClick={() => setCategory(item)}
          >
            {item}
          </button>
        ))}
      </section>

      <main
        id="products"
        ref={productsRef}
        className="home-products-layout"
      >
        <aside className="home-filters">
          <Filters
            category={category}
            setCategory={setCategory}
            sort={sort}
            setSort={setSort}
          />
        </aside>

        <section className="home-products-content">
          <div className="mobile-shop-toolbar">
            <div>
              <span className="mobile-shop-kicker">Shop</span>
              <h2>Featured Products</h2>
            </div>
            <span className="mobile-product-count">
              {filteredProducts.length} items
            </span>
          </div>
          {loading && <h2>Loading Products...</h2>}

          {error && (
            <h2 style={{ color: "red" }}>
              {error}
            </h2>
          )}

          {!loading && !error && (
            <>
              <ProductGrid
                products={currentProducts}
              />

              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                setCurrentPage={setCurrentPage}
              />
            </>
          )}
        </section>
      </main>
      <MobileBottomNav />
    </>
  );
}

export default Home;