import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function Products() {
  const [products, setProducts] = useState([]);
  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((response) => response.json())
      .then((data) => {
        console.log(data);
        setProducts(data.products);
      });
  }, []);

  return (
    <table className="mx-auto mt-[30px] mb-[50px] w-[70%] border-collapse border border-blue-500 text-left">
      <thead>
        <tr className="bg-blue-600 text-white">
          <th className="border border-blue-500 p-3">ID</th>
          <th className="border border-blue-500 p-3">Product Name</th>
          <th className="border border-blue-500 p-3">Product Price</th>
          <th className="border border-blue-500 p-3">Quantity</th>
          <th className="border border-blue-500 p-3">Details</th>
        </tr>
      </thead>
      <tbody>
        {products.map((product) => (
          <tr key={product.id} className="hover:bg-gray-100 transition-colors">
            <td className="border border-blue-500 p-3">{product.id}</td>
            <td className="border border-blue-500 p-3">{product.title}</td>
            <td className="border border-blue-500 p-3">${product.price}</td>
            <td className="border border-blue-500 p-3">{product.stock}</td>
            <td className="border border-blue-500 p-3">
              <Link
                to={`/products/${product.id}`}
                className="text-blue-600 hover:text-blue-800 hover:underline font-medium"
              >
                View details
              </Link>
            </td>
          </tr>
        ))}
      </tbody>
    </table>

    
  );
}

export default Products;
