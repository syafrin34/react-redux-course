import {useState} from "react";
import { Button } from "./ui/button";
import {IoIosAdd, IoIosRemove, IoMdNavigate} from "react-icons/io";

export const ProductCart = ({url, name, price, stock})=>{
  //const {url, name, price, stock} = props

  //let quantity = 0
  let maxQty = stock
  const addToCart = (param)=>{
    alert("Add To cart pressed " + param);
  }

  const [order, setOrder] = useState(0)
  // const addToCart = (param)=>{
  //   setMessage("added");
  // }
  const increamentQty = ()=>{
    if(order < maxQty){
        setOrder(order + 1)
      }
      
  }
  const decreamentQty = ()=>{
      if (order > 0 ){
        setOrder(order - 1)
      }
      
  }

    return (
        <>
          <div className="p-4 border rounded-md md:max-w-96 flex flex-col gap-4">
          <div className="aspect-square w-full overflow-hidden">
              <img className="w-full" src={url} alt="product" />
          </div>
          <div>
            <p className="text-md">
              { name }
            </p>
            <p className="text-xl font-semibold">{ price.toLocaleString("id-ID") }</p>
            <p className="text-muted-foreground text-sm">In Stock: { stock }</p>
          </div>
          <div className="flex flex-col gap-2">
              <div className="flex justify-between items-center">
                  <Button disabled={order <= 0}onClick={decreamentQty} size="icon" variant="ghost">
                    <IoIosRemove className="h-6 w-6"/>
                  </Button>
                  <p className="text-lg font-bold">{order}</p>
                  <Button disabled={order >= maxQty} onClick={increamentQty} size="icon" variant="ghost">
                    <IoIosAdd className="h-6 w-6"/>
                  </Button>
              </div>
              {/* <Button onClick={()=>addToCart(5)} className="w-full">Add To Cart</Button> */}
              <Button  
              disabled={!Boolean(stock)} 
              onClick={()=>addToCart(order)} 
              className="w-full">
                {
                  stock > 0 ? "Add to cart" : "Out of stock"
                }
                
                </Button>
          </div>

      </div>
        </>
    )
}