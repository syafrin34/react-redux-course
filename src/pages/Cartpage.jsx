import { CartItem } from "@/components/CartItem";
import { SignedInPage } from "@/components/guard/SignedInPage";
import { Button } from "@/components/ui/button";
import {
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
  Card,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { axiosInstance } from "@/lib/axios";
import { fetchCart } from "@/service/cartService";
import { useSelector } from "react-redux";

const CartPage = () => {
  const cartSelector = useSelector((state) => state.cart);
  const userSelector = useSelector((state) => state.user);

  const totalPrice = cartSelector.items.reduce((a, b) => {
    return a + b.quantity * b.product.price;
  }, 0);
  const tax = totalPrice / 10;
  const handleCheckOut = async () => {
    // 1. check if all items are available
    for (let i = 0; i < cartSelector.items.length; i++) {
      const currentCartItem = cartSelector.items[i];
      if (currentCartItem.quantity > currentCartItem.product.stock) {
        alert("One of your items is unavailable");
        return;
      }
    }

    // 2. Post all items to transaction history
    await axiosInstance.post("/transactions", {
      userId: userSelector.id,
      totalPrice: totalPrice,
      tax: tax,
      transactionDate: new Date(),
      items: cartSelector.items,
    });
    alert("Checkout Success");
    // 3 update stock
    cartSelector.items.forEach(async (cartItem) => {
      await axiosInstance.patch("/products/" + cartItem.productId, {
        stock: cartItem.product.stock - cartItem.quantity,
      });
    });

    // 4. delete items in cart
    cartSelector.items.forEach(async (cartItem) => {
      await axiosInstance.delete("/carts/" + cartItem.id);
    });
    fetchCart(userSelector.id);
    alert("checkout success");
  };

  return (
    <SignedInPage>
      <main className="min-h-screen max-w-screen-lg mx-auto px-4 mt-8">
        <h1 className="text-3xl font-bold">My Cart</h1>
        <div className="mt-10">
          <Separator />
          <div className="grid grid-cols-12 gap-8 my-8">
            <div className="col-span-7 gap-6 flex flex-col">
              {cartSelector.items.map((cartItem) => {
                return (
                  <CartItem
                    key={cartItem.id}
                    name={cartItem.product.name}
                    price={cartItem.product.price}
                    imageUrl={cartItem.product.url}
                    quantity={cartItem.quantity}
                    stock={cartItem.product.stock}
                    cartId={cartItem.id}
                  />
                );
              })}
            </div>
            <Card className="col-span-5 bg-gray-50 border-0 h-min">
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex pb-4 justify-between border-b">
                  <span className="text-sm text-muted-foreground">
                    Sub Total
                  </span>
                  <span>
                    Rp.{" "}
                    {cartSelector.items
                      .reduce((a, b) => {
                        return a + b.quantity * b.product.price;
                      }, 0)
                      .toLocaleString("id-ID")}
                  </span>
                </div>
                <div className="flex py-4 justify-between border-b">
                  <span className="text-sm text-muted-foreground">
                    Taxes (10%)
                  </span>
                  <span>
                    Rp.{" "}
                    {(
                      cartSelector.items.reduce((a, b) => {
                        return a + b.quantity * b.product.price;
                      }, 0) / 10
                    ).toLocaleString("id-ID")}{" "}
                  </span>
                </div>
              </CardContent>
              <CardFooter className="flex-col flex gap-6">
                <div className="flex justify-between w-full">
                  <span className="text-muted-foreground font-semibold">
                    Order Total
                  </span>
                  <span className="font-semibold">
                    Rp.{" "}
                    {cartSelector.items.reduce((a, b) => {
                      return a + b.quantity * b.product.price;
                    }, 0) +
                      cartSelector.items.reduce((a, b) => {
                        return a + b.quantity * b.product.price;
                      }, 0) /
                        10}{" "}
                  </span>
                </div>
                <Button onClick={handleCheckOut} className="w-full">
                  Checkout
                </Button>
              </CardFooter>
            </Card>
          </div>
        </div>
      </main>
    </SignedInPage>
  );
};

export default CartPage;
