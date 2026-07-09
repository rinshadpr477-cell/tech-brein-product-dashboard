"use client";

import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { FaBoxOpen, FaSearch, FaPlus, FaStar, FaUserCircle, FaHome, FaCog, } from "react-icons/fa";

interface Product {
  id: number; title: string; price: number; description: string; category: string; image: string; rating: { rate: number; count: number; };
}

export default function Home() {


  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");
  const [description, setDescription] = useState("");
  const [newCategory, setNewCategory] = useState("electronics");

  const [errors, setErrors] = useState<{
    title?: string;
    price?: string;
    image?: string;
    description?: string;
  }>({});



  useEffect(() => {
    fetchProducts();
  }, []);

  async function fetchProducts() {
    try {
      const res = await axios.get("https://fakestoreapi.com/products");
      setProducts(res.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  }


  const filteredProducts = useMemo(() => {
    let data = [...products];

    // Search
    if (search.trim()) {
      data = data.filter((product) =>
        product.title.toLowerCase().includes(search.toLowerCase())
      );
    }

    // Category
    if (category !== "all") {
      data = data.filter((product) => product.category === category);
    }

    // Sorting
    switch (sort) {
      case "priceLow":
        data.sort((a, b) => a.price - b.price);
        break;
      case "priceHigh":
        data.sort((a, b) => b.price - a.price);
        break;
      case "nameAZ":
        data.sort((a, b) => a.title.localeCompare(b.title));
        break;
      case "nameZA":
        data.sort((a, b) => b.title.localeCompare(a.title));
        break;
    }
    return data;
  }, [products, search, category, sort]);


  function addProduct() {
    const newErrors: typeof errors = {};
    if (!title) newErrors.title = "Title is required";
    if (!price) newErrors.price = "Price is required";
    if (!image) newErrors.image = "Image URL is required";
    if (!description) newErrors.description = "Description is required";
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    const newProduct: Product = {
      id: Date.now(), title, price: Number(price), description, image, category: newCategory, rating: { rate: 5, count: 1, },
    };
    setProducts([newProduct, ...products]);
    setShowModal(false);
    setTitle("");
    setPrice("");
    setImage("");
    setDescription("");
    setErrors({});
  }

  return (
    <>
      <div className="min-h-screen bg-slate-100 flex">
        <aside className="w-64 bg-white shadow-lg hidden md:flex flex-col">
          <div className="p-6 border-b">
            <h1 className="text-2xl font-bold text-blue-600">ProductHub</h1>
          </div>
          <nav className="flex-1 mt-6">
            <button className="w-full flex items-center gap-3 px-6 py-4 hover:bg-blue-50 text-slate-700">
              <FaHome />
              Dashboard
            </button>

            <button className="w-full flex items-center gap-3 px-6 py-4 bg-blue-100 text-blue-700 font-semibold">
              <FaBoxOpen />
              Products
            </button>

            <button className="w-full flex items-center gap-3 px-6 py-4 hover:bg-blue-50 text-slate-700">
              <FaCog />
              Settings
            </button>
          </nav>
        </aside>

        <main className="flex-1">
          <header className="bg-white shadow-sm px-8 py-5 flex justify-between items-center">
            <div>
              <h2 className="text-2xl font-bold">Product Dashboard</h2>
              <p className="text-gray-500 text-sm">
                Manage your products efficiently
              </p>
            </div>

            <FaUserCircle size={38} className="text-slate-600" />
          </header>

          <section className="p-8">
            <div className="bg-white rounded-xl shadow p-6 mb-8">
              <div className="flex flex-col lg:flex-row gap-4">
                <div className="flex-1 relative">
                  <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input type="text" placeholder="Search products..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-full border rounded-lg pl-11 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500" />
                </div>


                <select value={category} onChange={(e) => setCategory(e.target.value)} className="border rounded-lg px-4 py-3">
                  <option value="all">All Categories</option>
                  <option value="electronics">Electronics</option>
                  <option value="jewelery">Jewellery</option>
                  <option value="men's clothing">Men's Clothing</option>
                  <option value="women's clothing">Women's Clothing</option>
                </select>


                <select value={sort} onChange={(e) => setSort(e.target.value)} className="border rounded-lg px-4 py-3">
                  <option value="">Sort By</option>
                  <option value="priceLow">Price Low → High</option>
                  <option value="priceHigh">Price High → Low</option>
                  <option value="nameAZ">Name A-Z</option>
                  <option value="nameZA">Name Z-A</option>
                </select>


                <button onClick={() => setShowModal(true)} className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg flex items-center gap-2">
                  <FaPlus />
                  Add Product
                </button>
              </div>
            </div>


            {loading ? (
              <div className="text-center py-20 text-xl">
                Loading Products...
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredProducts.length === 0 ? (
                  <div className="col-span-full text-center py-16">
                    <h2 className="text-2xl font-semibold">
                      No Products Found
                    </h2>
                  </div>
                ) : (
                  filteredProducts.map((product) => (
                    <div key={product.id} className="bg-white rounded-xl shadow hover:shadow-xl transition overflow-hidden">
                      <div className="h-56 bg-white flex items-center justify-center p-5">
                        <img src={product.image} alt={product.title} className="h-44 object-contain" />
                      </div>

                      <div className="p-5">
                        <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full">
                          {product.category}
                        </span>

                        <h3 className="font-semibold mt-3 line-clamp-2 h-12">
                          {product.title}
                        </h3>

                        <p className="text-gray-500 text-sm mt-2 line-clamp-2 h-10">
                          {product.description}
                        </p>

                        <div className="flex justify-between items-center mt-5">
                          <h2 className="text-2xl font-bold text-blue-600">
                            ${product.price}
                          </h2>

                          <div className="flex items-center gap-1">
                            <FaStar className="text-yellow-500" />
                            <span>{product.rating.rate}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}
          </section>
        </main>
      </div>


      {showModal && (
        <div className="fixed inset-0 bg-black/40 flex justify-center items-center p-4 z-50">
          <div className="bg-white rounded-xl w-full max-w-lg p-6">
            <h2 className="text-2xl font-bold mb-6">Add Product</h2>
            <div className="space-y-4">
              <input type="text" placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} className="w-full border rounded-lg p-3" />
              {errors.title && (
                <p className="text-red-500 text-sm">{errors.title}</p>
              )}
              <input type="number" placeholder="Price" value={price} onChange={(e) => setPrice(e.target.value)} className="w-full border rounded-lg p-3" />
              {errors.price && (
                <p className="text-red-500 text-sm">{errors.price}</p>
              )}
              <input type="text" placeholder="Image URL" value={image} onChange={(e) => setImage(e.target.value)} className="w-full border rounded-lg p-3" />
              {errors.image && (
                <p className="text-red-500 text-sm">{errors.image}</p>
              )}

              <select value={newCategory} onChange={(e) => setNewCategory(e.target.value)} className="w-full border rounded-lg p-3">
                <option value="electronics">Electronics</option>
                <option value="jewelery">Jewellery</option>
                <option value="men's clothing">Men's Clothing</option>
                <option value="women's clothing">Women's Clothing</option>
              </select>

              <textarea rows={4} placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} className="w-full border rounded-lg p-3" />

              {errors.description && (
                <p className="text-red-500 text-sm">{errors.description}</p>
              )}

              <div className="flex justify-end gap-3">
                <button onClick={() => setShowModal(false)} className="px-5 py-2 border rounded-lg">
                  Cancel
                </button>

                <button onClick={addProduct} className="bg-blue-600 text-white px-5 py-2 rounded-lg" >
                  Add
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}