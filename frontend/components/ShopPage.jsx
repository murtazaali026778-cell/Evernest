import React, { useEffect, useState } from "react";
import Product from "./Product";

const ShopPage = ({ page, Products }) => {
  const Act = (e) => {
    setPTR(e);
  };
  const [PTR, setPTR] = useState("new");
  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  });
  return (
    <main className="couples-collection">
      <div className="collection-breadcrumbs">
        <span>Shop</span>

        <span>/</span>
        <span className="current-page">{page}</span>
      </div>

      <h1 className="collection-title">{page}</h1>

      <p className="product-count">{Products.length} Tumblers</p>

      <div className="collection-filters"></div>

      <div className="collection-sort">
        <div className="sort-options">
          <button
           className={PTR === "new" ? "active sort-button" : "sort-button"}
            onClick={() => {
              setPTR("new");
            }}
          >
            Newest
          </button>
          <button
           className={PTR === "lowToHigh" ? "active sort-button" : "sort-button"}
            onClick={() => {
              setPTR("lowToHigh");
            }}
          >
            Price, low to high
          </button>
          <button
          className={PTR === "HighToLow" ? "active sort-button" : "sort-button"}
            onClick={() => {
              setPTR("HighToLow");
            }}
          >
            Price, high to low
          </button>
        </div>
      </div>

      <section
       
  className={Products.length === 0 ? "nope" : "collection-products"}

      >
        {Products.length == 0 ? (
          <div className="nope">No Prduct available at that moment</div>
        ) : (
          Products.map((p) => {
            <Product />;
          })
        )}
      </section>
    </main>
  );
};

export default ShopPage;
