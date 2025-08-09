import { useState } from "react";
import reactLogo from "../assets/react.svg";
import viteLogo from "/vite.svg";
import { Header } from "../components/Header";
import { Box } from "../components/Box";
import { Footer } from "../components/Footer";
import { Button } from "../components/ui/button";
import { ProductCart } from "../components/ProductCart";

const HomePage = () => {
  const [count, setCount] = useState(0);
  const productRow = [
    {
      name: "Baybe Blue",
      price: 10000,
      stock: 0,
      url: "https://images.pexels.com/photos/1937336/pexels-photo-1937336.jpeg",
    },
    {
      name: "Bloody Moon",
      price: 20000,
      stock: 12,
      url: "https://images.pexels.com/photos/45982/pexels-photo-45982.jpeg",
    },
    {
      name: "Free Breeze",
      price: 300000,
      stock: 13,
      url: "https://images.pexels.com/photos/52518/jeans-pants-blue-shop-52518.jpeg",
    },
    {
      name: "Oregano Flex",
      price: 40000,
      stock: 14,
      url: "https://images.pexels.com/photos/1937336/pexels-photo-1937336.jpeg",
    },
  ];

  return (
    <>
      <main className="min-h-[80vh] max-w-screen-md mx-auto px-4 mt-8">
        <div className="pb-20 mx-auto text-center flex flex-col items-center max-w-3xl">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
            Become a trend-setter with us
          </h1>
          <p>
            New era Commerce provides you with the finest clotings and ensures
            your confidence throughout your days
          </p>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {productRow.map((item, index) => {
            return (
              <ProductCart
                key={index}
                name={item.name}
                price={item.price}
                stock={item.stock}
                url={item.url}
              />
            );
          })}
        </div>
      </main>
    </>
  );
};
export default HomePage;
