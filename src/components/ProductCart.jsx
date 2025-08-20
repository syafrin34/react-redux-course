import { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { Link } from "react-router-dom";
import { IoIosAdd, IoIosRemove, IoMdNavigate } from "react-icons/io";
import { axiosInstance } from "@/lib/axios";
import { useDispatch, useSelector } from "react-redux";
import { AlertCircle } from "lucide-react";
import axios from "axios";
import { fetchCart } from "@/service/cartService";

export const ProductCart = ({ url, name, price, stock, id }) => {
  //const {url, name, price, stock} = props

  //let quantity = 0
  const dispatch = useDispatch();
  let maxQty = stock;
  const userSelector = useSelector((state) => state.user);
  // const fetchCart = async () => {
  //   try {
  //     const cartResponse = await axiosInstance.get("/carts", {
  //       params: {
  //         userId: useSelector.id,
  //         _embed: "product",
  //       },
  //     });
  //     dispatch({ type: "CART_GET", payload: cartResponse.data });
  //   } catch (err) {
  //     console.log(err);
  //   }
  // };
  const addToCart = async (param) => {
    if (!userSelector.id) {
      alert("Please log in first");
      return;
    }
    try {
      const cartResponse = await axiosInstance.get("/carts", {
        params: {
          userId: userSelector.id,
          _embed: "product",
        },
      });

      const existProduct = cartResponse.data.find((cart) => {
        return cart.productId === id;
      });

      if (!existProduct) {
        await axiosInstance.post("/carts", {
          userId: userSelector.id,
          productId: id,
          quantity: order,
        });
      } else {
        if (existProduct.quantity + order > existProduct.product.stock) {
          alert("Quantity is over the stock");
          return;
        }
        await axiosInstance.patch("/carts/" + existProduct.id, {
          quantity: existProduct.quantity + order,
        });
      }
      alert(" item added to cart");

      fetchCart(userSelector.id);
    } catch (err) {
      console.log(err);
    }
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
            disabled={!Boolean(stock) || order < 1}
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
