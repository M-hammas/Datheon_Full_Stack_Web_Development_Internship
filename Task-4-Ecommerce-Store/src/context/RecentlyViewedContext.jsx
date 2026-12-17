import { createContext, useState } from "react";

export const RecentlyViewedContext = createContext();

function RecentlyViewedProvider({ children }) {
  const [recentlyViewed, setRecentlyViewed] = useState([]);

  const addRecentlyViewed = (product) => {
    console.log("Adding Product:", product);

    setRecentlyViewed((prev) => {
      const filtered = prev.filter(
        (item) => item.id !== product.id
      );

      const updated = [product, ...filtered].slice(0, 6);

      console.log("Updated List:", updated);

      return updated;
    });
  };

  return (
    <RecentlyViewedContext.Provider
      value={{
        recentlyViewed,
        addRecentlyViewed,
      }}
    >
      {children}
    </RecentlyViewedContext.Provider>
  );
}

export default RecentlyViewedProvider;