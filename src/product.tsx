import axios from 'axios';
import React, { useEffect, useState } from 'react';

interface ProductType {
    id: number;
    title: string;
    description: string;
    price: number;
    rating: number;
    category: string;
    thumbnail: string;
}

const Product = () => {
    const [products, setProducts] = useState<ProductType[]>([]);
    const [loading, setLoading] = useState<boolean>(true);

    const fetchData = async () => {
        try {
            const response = await axios.get(
                'https://dummyjson.com/products'
            );
            setProducts(response.data.products);
        } catch (error) {
            console.error('Error fetching products:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    if (loading) {
        return (
            <div className="text-center mt-5">
                <h3>Loading Products...</h3>
            </div>
        );
    }

    return (
        <div className="container py-5">
            <h1 className="text-center mb-5"> Product Store</h1>

            <div className="row">
                {products.map((product) => (
                    <div
                        className="col-lg-4 col-md-6 mb-4"
                        key={product.id}
                    >
                        <div className="card h-100 shadow-sm">
                            <img
                                src={product.thumbnail}
                                className="card-img-top"
                                alt={product.title}
                                style={{
                                    height: '250px',
                                    objectFit: 'cover'
                                }}
                            />

                            <div className="card-body d-flex flex-column">
                                <h5 className="card-title">
                                    {product.title}
                                </h5>

                                <p className="text-muted">
                                    Category: {product.category}
                                </p>

                                <p className="card-text">
                                    {product.description.substring(0, 80)}...
                                </p>

                                <div className="mt-auto">
                                    <h4 className="text-success">
                                        ${product.price}
                                    </h4>

                                    <p>
                                         Rating: {product.rating}
                                    </p>

                                    <button className="btn btn-primary w-100">
                                        View Details
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Product;