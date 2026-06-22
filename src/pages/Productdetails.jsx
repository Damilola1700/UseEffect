import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";

function details() {
  const { id } = useParams();
  const [products, setProducts] = useState([]);
  useEffect(() => {
    fetch(`https://dummyjson.com/products/${id}`)
      .then((response) => response.json())
      .then((data) => {
        console.log(data);
        setProducts(data);
      });
  }, []);

  console.log(products);

  return (
    <>
      <div className="mx-auto w-[70%] bg-slate-50 border border-blue-500 rounded-xl p-6 mt-[50px] mb-[50px]">
        <div>
          <img
            src={products.thumbnail}
            alt=""
            className=" max-w-sm object-cover rounded-lg mx-auto"
          />
        </div>
        <div className="my-6">
          <h1 className="text-2xl font-bold text-blue-600 mb-2">
            {products.title}
          </h1>
          <p className="text-grey-200 mb-4">{products.description}</p>
          <p className="text-xl font-semibold text-grey-400 mb-1">
            Price: ${products.price}
          </p>
          <p className="text-sm text-grey-100 mb-1">Stock: {products.stock}</p>
          <p className="text-sm text-grey-100 capitalize">
            Category: {products.category}
          </p>
        </div>
        <div>
          <Link
            to="/"
            className=" bg-blue-600 hover:bg-blue-700 text-white font-medium px-5 py-2 rounded-lg transition-colors"
          >
            Back to product
          </Link>
        </div>
      </div>
    </>
  );
}
export default details;
