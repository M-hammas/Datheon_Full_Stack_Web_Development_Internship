import "./Filters.css";

function Filters({
  category,
  setCategory,
  sort,
  setSort,
}) {
  return (
    <aside className="filters">
      <h2>Filters</h2>

      <div className="filter-group">
        <label>Category</label>

        <select
          value={category}
          onChange={(e) =>
            setCategory(e.target.value)
          }
        >
          <option value="All">All Products</option>

          <option value="electronics">
            Electronics
          </option>

          <option value="jewelery">
            Jewelry
          </option>

          <option value="men's clothing">
            Men's Clothing
          </option>

          <option value="women's clothing">
            Women's Clothing
          </option>
        </select>
      </div>

      <div className="filter-group">
        <label>Sort By</label>

        <select
          value={sort}
          onChange={(e) =>
            setSort(e.target.value)
          }
        >
          <option value="default">
            Default
          </option>

          <option value="low-high">
            Price: Low → High
          </option>

          <option value="high-low">
            Price: High → Low
          </option>
        </select>
      </div>
    </aside>
  );
}

export default Filters;