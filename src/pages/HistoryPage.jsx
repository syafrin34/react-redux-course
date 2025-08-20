import { SignedInPage } from "@/components/guard/SignedInPage";
import { HistoryItem } from "@/components/HistoryItem";
import { format } from "date-fns";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { axiosInstance } from "@/lib/axios";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";

const HistoryPage = () => {
  const [transactions, setTransactions] = useState([]);
  const userSelector = useSelector((state) => state.user);
  const fetchTransactionHistory = async () => {
    try {
      const historyResponse = await axiosInstance.get("/transactions", {
        params: {
          userId: userSelector.id,
        },
      });
      setTransactions(historyResponse.data);
    } catch (err) {
      console.log(err);
    }
  };
  useEffect(() => {
    fetchTransactionHistory();
  }, []);
  return (
    <SignedInPage>
      <main className="min-h-screen max-w-screen-lg mx-auto px-4 mt-8">
        <h1 className="text-3xl font-bold">My orders</h1>
        <div className="flex flex-col mt-8 gap-24">
          {transactions.map((trans) => {
            return (
              <HistoryItem
                id={trans.id}
                totalPrice={trans.totalPrice}
                tax={trans.tax}
                transactionDate={format(
                  new Date(trans.transactionDate),
                  "dd MMM yyyy"
                )}
                items={trans.items}
              />
            );
          })}
        </div>
      </main>
    </SignedInPage>
  );
};

export default HistoryPage;
