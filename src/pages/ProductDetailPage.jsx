import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { axiosInstance } from "@/lib/axios";
import { useEffect, useState } from "react";
import { IoIosAdd, IoIosRemove } from "react-icons/io";
import { IoHeartOutline } from "react-icons/io5";
import { useParams } from "react-router-dom";

const ProductDetailPage = () => {
  const params = useParams();
  const [product, setProduct] = useState({
    id: 0,
    name: "",
    price: 0,
    stock: 0,
    url: "",
  });
  const [loading, setLoading] = useState(true);
  // 1 dapatin id
  // 2 fetch data by id
  // 3 masukin data ke state
  // tampilin data dari state ke ui
  const fetchProduct = async () => {
    try {
      setLoading(true);
      const response = await axiosInstance.get("/products/" + params.productId);
      // console.log(response.data);
      setProduct(response.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProduct();
  }, []);

  const [quantity, setQuantity] = useState(0);

  return (
    <main className="min-h-screen max-w-screen-lg mx-auto px-4 mt-8">
      <div className="grid grid-cols-2 gap-8">
        {loading ? (
          <Skeleton className="w-full h-[582px]" />
        ) : (
          product.url && (
            <img src={product.url} alt={product.name} className="w-full" />
          )
        )}

        {/* <img src="" alt={product.name} className="w-full" /> */}
        <div className="flex flex-col gap-1 justify-center">
          {loading ? (
            <Skeleton className="w-[200px] h-[32px]" />
          ) : (
            <h1 className="text-xl">{product.name}</h1>
          )}
          {loading ? (
            <Skeleton className="w-[350px] h-[38px]" />
          ) : (
            <h3 className="text-3xl font-bold">
              Rp. {product.price.toLocaleString("id-ID")}
            </h3>
          )}
          {loading ? (
            <Skeleton className="w-[350px] h-[120px] mt-4" />
          ) : (
            <p className="text-sm text-muted-foreground mt-4">
              Lorem ipsum dolor, sit amet consectetur adipisicing elit.
              Mollitia, nihil natus a corrupti quo porro reprehenderit
              necessitatibus architecto illum eaque.
            </p>
          )}

          <div className="flex items-center gap-8 mt-6">
            <Button size="icon" variant="ghost">
              <IoIosRemove className="h-6 w-6" />
            </Button>
            <p className="text-lg font-bold">{quantity}</p>
            <Button size="icon" variant="ghost">
              <IoIosAdd className="h-6 w-6" />
            </Button>
          </div>
          <div className="flex items-center mt-4 gap-4">
            <Button className="w-full" size="lg">
              Add to cart
            </Button>
            <Button size="icon" variant="ghost">
              <IoHeartOutline className="h-6 w-6" />
            </Button>
          </div>
        </div>
      </div>
    </main>
  );
};
export default ProductDetailPage;
