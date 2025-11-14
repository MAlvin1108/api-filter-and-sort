import React, { useState, useEffect, useMemo } from "react";

const API_URL = "https://fakestoreapi.com/products";

function Api() {
  // products: Menyimpan data asli yang di-fetch dari API
  const [products, setProducts] = useState([]);
  // allCategories: Menyimpan daftar unik kategori untuk opsi filter
  const [allCategories, setAllCategories] = useState([]);
  // selectedCategories: Menyimpan kategori yang sedang dipilih (untuk filter)
  const [selectedCategories, setSelectedCategories] = useState([]);
  // sortType: Menyimpan jenis pengurutan yang dipilih
  const [sortType, setSortType] = useState("default");
  // State UI
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Effect untuk mengambil data API sekali saat komponen di-mount
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch(API_URL);
        if (!response.ok) {
          throw new Error(
            `Network response was not ok, status: ${response.status}`
          );
        }
        const data = await response.json();

        // Set produk
        setProducts(data);

        // Ekstrak dan set kategori unik
        const uniqueCategories = [
          ...new Set(data.map((product) => product.category)),
        ];
        setAllCategories(uniqueCategories);
      } catch (err) {
        // Tangani error
        setError(err.message);
      } finally {
        // Apapun hasilnya, hentikan loading
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Logika Filtering dan Sorting
  // useMemo mempermudah perhitungan dependencies
  const displayProducts = useMemo(() => {
    let filteredAndSortedProducts = [...products];

    // 1. Filtering
    if (selectedCategories.length > 0) {
      filteredAndSortedProducts = filteredAndSortedProducts.filter((product) =>
        selectedCategories.includes(product.category)
      );
    }

    // 2. Sorting
    if (sortType !== "default") {
      filteredAndSortedProducts.sort((a, b) => {
        switch (sortType) {
          case "price-asc":
            return a.price - b.price; // Harga termurah ke termahal
          case "price-desc":
            return b.price - a.price; // Harga termahal ke termurah
          case "title-asc":
            return a.title.localeCompare(b.title); // Nama A-Z
          case "title-desc":
            return b.title.localeCompare(a.title) * -1; // Nama Z-A
          default:
            return 0;
        }
      });
    }

    return filteredAndSortedProducts;
  }, [products, selectedCategories, sortType]);

  // Handler untuk mengubah kategori yang dipilih
  const handleCategoryChange = (category) => {
    setSelectedCategories((prev) => {
      if (prev.includes(category)) {
        // Hapus kategori jika sudah ada
        return prev.filter((c) => c !== category);
      } else {
        // Tambahkan kategori jika belum ada
        return [...prev, category];
      }
    });
  };

  // Handler untuk mengubah tipe sorting
  const handleSortChange = (event) => {
    setSortType(event.target.value);
  };

  // Tampilan Loading/Error
  if (loading) {
    return <div className="loading-state">Loading products...</div>;
  }

  if (error) {
    return <div className="error-state">Error fetching data: {error}</div>;
  }

  return (
    <div className="api-page">
      <h1 className="main-title">Katalog Produk</h1>

      {/* Kontrol: Filter dan Sort */}
      <div className="controls-container">
        <div className="filter-section">
          <h3>Filter Berdasarkan Kategori</h3>
          <div className="category-list">
            {allCategories.map((category) => (
              <label key={category} className="category-label">
                <input
                  type="checkbox"
                  value={category}
                  checked={selectedCategories.includes(category)}
                  onChange={() => handleCategoryChange(category)}
                />
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </label>
            ))}
          </div>
        </div>

        <div className="sort-section">
          <h3>Urutkan Berdasarkan</h3>
          <select
            value={sortType}
            onChange={handleSortChange}
            className="sort-select"
          >
            <option value="default">Default</option>
            <option value="price-asc">Harga: Termurah</option>
            <option value="price-desc">Harga: Termahal</option>
            <option value="title-asc">Nama: A-Z</option>
            <option value="title-desc">Nama: Z-A</option>
          </select>
        </div>
      </div>

      {/* Daftar Produk */}
      <div className="product-list">
        {displayProducts.length === 0 ? (
          <p className="no-results">
            Tidak ada produk yang cocok dengan kriteria Anda.
          </p>
        ) : (
          displayProducts.map((product) => (
            <div key={product.id} className="product-card">
              <img
                src={product.image}
                alt={product.title}
                className="product-image"
              />
              <div className="product-info">
                <h2 className="product-title">{product.title}</h2>
                <p className="product-category">
                  {product.category.charAt(0).toUpperCase() +
                    product.category.slice(1)}
                </p>
                <p className="product-price">
                  Rp{" "}
                  {(product.price * 15000)
                    .toFixed(2)
                    .replace(/\B(?=(\d{3})+(?!\d))/g, ",")}
                </p>{" "}
                {/* Asumsi 1 USD = Rp 15.000 */}
                <p className="product-description">
                  {product.description.substring(0, 100)}...
                </p>
                <div className="product-rating">
                  ⭐ {product.rating.rate} ({product.rating.count} reviews)
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Api;
