import React, { useState, useEffect } from "react";

function Api() {
    const [products, setProducts] = useState([]);
    const [displayProducts, setDisplayProducts] = useState([]);
    const [categoriesFilter, setCategoriesFilter] = useState([]);
    const [sortType, setSortType] = useState('default');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() = > {
        const fecthProducts = async () => {
            try {
                const response = await fetch('https://fakestoreapi.com/products');
                if(!response.ok) {
                    throw new Error(`Network response was not ok, status: ${response.status}`);
                }
                const data = await response.json();
            }
            setProducts(data);
            setDisplayProducts(data);
            setLoading(false);
        } catch (error) {
            setError(error.message);
            setLoading(false);
        }

        fecthProducts();
    }, [])

    useEffect(() => {
        if(products.length){
            let filteredProducts = [...products];
        }
    })
}
