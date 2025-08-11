import { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { Link } from "react-router-dom";
import { IoIosAdd, IoIosRemove, IoMdNavigate } from "react-icons/io";

export const ProductCart = ({ url, name, price, stock, id }) => {
  //const {url, name, price, stock} = props

  //let quantity = 0
  let maxQty = stock;
  const addToCart = (param) => {
    alert("Add To cart pressed " + param);
  };

  const [order, setOrder] = useState(0);
  // const addToCart = (param)=>{
  //   setMessage("added");
  // }
  const increamentQty = () => {
    if (order < maxQty) {
      setOrder(order + 1);
    }
  };
  const decreamentQty = () => {
    if (order > 0) {
      setOrder(order - 1);
    }
  };

  // useEffect(() => {
  //   alert("component did mount");
  // }, []);
  // useEffect(() => {
  //   alert("component did update");
  // }, [maxQty]);
  // useEffect(() => {
  //   return () => {
  //     alert("component unmount");
  //   };
  // }, []);
  return (
    <>
      <div className="p-4 border rounded-md md:max-w-96 flex flex-col gap-4">
        <Link
          to={"/product/" + id}
          className="aspect-square w-full overflow-hidden"
        >
          <img className="w-full" src={url} alt="product" />
        </Link>
        <Link to={"/product/" + id}>
          <div>
            <p className="text-md">{name}</p>
            <p className="text-xl font-semibold">
              {price.toLocaleString("id-ID")}
            </p>
            <p className="text-muted-foreground text-sm">In Stock: {stock}</p>
          </div>
        </Link>
        <div className="flex flex-col gap-2">
          <div className="flex justify-between items-center">
            <Button
              disabled={order <= 0}
              onClick={decreamentQty}
              size="icon"
              variant="ghost"
            >
              <IoIosRemove className="h-6 w-6" />
            </Button>
            <p className="text-lg font-bold">{order}</p>
            <Button
              disabled={order >= maxQty}
              onClick={increamentQty}
              size="icon"
              variant="ghost"
            >
              <IoIosAdd className="h-6 w-6" />
            </Button>
          </div>
          {/* <Button onClick={()=>addToCart(5)} className="w-full">Add To Cart</Button> */}
          <Button
            disabled={!Boolean(stock)}
            onClick={() => addToCart(order)}
            className="w-full"
          >
            {stock > 0 ? "Add to cart" : "Out of stock"}
          </Button>
        </div>
      </div>
    </>
  );
};
