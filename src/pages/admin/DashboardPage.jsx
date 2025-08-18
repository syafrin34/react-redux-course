import DashboardLayout from "@/components/layout/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
} from "@/components/ui/pagination";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { axiosInstance } from "@/lib/axios";

import { ChevronLeft, ChevronRight, Edit, Ellipsis, Trash } from "lucide-react";
import { useEffect, useState } from "react";
import { IoAdd } from "react-icons/io5";
import { Link, useSearchParams } from "react-router-dom";
import { check } from "zod";

const DashboardPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [hasNextPage, settHasNextPage] = useState(true);
  const [searchItem, setSearchItem] = useState("");
  const [selectedId, setSelectedId] = useState([]);
  const handleNextPage = () => {
    searchParams.set("page", Number(searchParams.get("page")) + 1);
    setSearchParams(searchParams);
  };

  const handlePreviousPage = () => {
    searchParams.set("page", Number(searchParams.get("page")) - 1);
    setSearchParams(searchParams);
  };

  const fetchProduct = async () => {
    try {
      const response = await axiosInstance.get("/products", {
        params: {
          // _limit: 5,
          _per_page: 3,
          _page: Number(searchParams.get("page")),
          name: searchParams.get("search"),
        },
      });
      settHasNextPage(Boolean(response.data.next));
      setProducts(response.data.data);
    } catch (err) {}
  };

  const searchProduct = () => {
    if (searchItem) {
      searchParams.set("search", searchItem);
      setSearchParams(searchParams);
    } else {
      searchParams.delete("search");
      setSearchParams(searchParams);
    }
  };
  //  const handleDeleteProduct = async (productId) => {
  //code sebelumnya di refactor
  // const shouldDelete = confirm("Are you sure to delete this product ?");
  // if (!shouldDelete) return;
  // try {
  //   await axiosInstance.delete("/products/" + productId);
  //   alert("Product deleted");
  //   fetchProduct();
  // } catch (err) {
  //   console.log(err);
  // }
  // }
  const handleDeleteProduct = async () => {
    const shouldDelete = confirm(
      `Are you sure want to delete ${selectedId.length}  products`
    );
    if (!shouldDelete) return;
    const deletePromises = selectedId.map((productId) => {
      return axiosInstance.delete("/products/" + productId);
    });

    try {
      await Promise.all(deletePromises);
      alert(`Successfully delete ${selectedId.length} products!`);
      searchParams.set("page", Number(1));
      setSearchParams(searchParams);
      setSelectedId([]);
    } catch (err) {
      console.log(err);
    }
  };

  const handleOnCheckedProduct = (productId, checked) => {
    if (checked) {
      const prevSelectedId = [...selectedId];
      prevSelectedId.push(productId);
      setSelectedId(prevSelectedId);
      // setSelectedId([ ...selectedId, productId])
    } else {
      const productIndex = selectedId.findIndex((id) => {
        return (id = productId);
      });
      const prevSelectedId = [...selectedId];
      prevSelectedId.splice(productIndex, 1);
      setSelectedId(prevSelectedId);
    }
  };
  useEffect(() => {
    if (searchParams.get("page")) {
      fetchProduct();
    }
  }, [searchParams.get("page"), searchParams.get("search")]);
  useEffect(() => {
    if (!searchParams.get("page")) {
      searchParams.set("page", 1);
      setSearchParams(searchParams);
    }
  }, []);
  return (
    <DashboardLayout
      title="Product Management"
      description="managing our product"
      rightSection={
        <div className="flex gap-2">
          {selectedId.length ? (
            <Button variant="destructive" onClick={handleDeleteProduct}>
              Delete Products
            </Button>
          ) : null}

          <Link to="/admin/products/create">
            <Button>
              <IoAdd className="h-6 w-6 mr-2" />
              Add Product
            </Button>
          </Link>
        </div>
      }
    >
      <div className="mb-6">
        <Label>Search Product Name</Label>
        <div className="flex gap-4">
          <Input
            value={searchItem}
            onChange={(e) => setSearchItem(e.target.value)}
            className="max-w-[400px]"
            placeholder="Search Product Name"
          />
          <Button onClick={searchProduct}>Search</Button>
        </div>
      </div>
      <Table className="p-4 border rounded-md">
        <TableHeader>
          <TableRow>
            <TableHead></TableHead>
            <TableHead>ID</TableHead>
            <TableHead>Product Name</TableHead>
            <TableHead>Price</TableHead>
            <TableHead>Stock</TableHead>
            <TableHead></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {products.map((product) => {
            return (
              <TableRow>
                <TableCell>
                  <Checkbox
                    onCheckedChange={(checked) =>
                      handleOnCheckedProduct(product.id, checked)
                    }
                    checked={selectedId.includes(product.id)}
                  />
                </TableCell>
                <TableCell>{product.id}</TableCell>
                <TableCell>{product.name}</TableCell>
                <TableCell>
                  Rp {product.price.toLocaleString("id-ID")}
                </TableCell>
                <TableCell>{product.stock}</TableCell>
                <TableCell>
                  {/* <div className="flex gap-4"> */}
                  <Link to={"/admin/products/edit/" + product.id}>
                    <Button variant="ghost" size="icon">
                      {/* <Ellipsis className="w-6 h-6" /> */}
                      <Edit className="w-6 h-6" />
                    </Button>
                  </Link>
                  {/* <Button
                      onClick={() => handleDeleteProduct(product.id)}
                      variant="destructive"
                      size="icon"
                    >
                      <Trash className="w-6 h-6" />
                    </Button> */}
                  {/* </div> */}
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
      <Pagination className="mt-8">
        <PaginationContent>
          <PaginationItem>
            <Button
              disabled={searchParams.get("page") == 1}
              onClick={handlePreviousPage}
              variant="ghost"
            >
              <ChevronLeft className="w-6 h-6 mr-2" />
              Previous
            </Button>
          </PaginationItem>
          <PaginationItem className="mx-8 font-semibold">
            Page {searchParams.get("page")}
          </PaginationItem>
          <PaginationItem>
            <Button
              disabled={!hasNextPage}
              onClick={handleNextPage}
              variant="ghost"
            >
              Next
              <ChevronRight className="w-6 h-6 mr-2" />
            </Button>
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </DashboardLayout>
  );
};
export default DashboardPage;
