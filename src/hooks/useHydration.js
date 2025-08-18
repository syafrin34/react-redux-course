import { axiosInstance } from "@/lib/axios";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
export const useHydration = () => {
  const dispatch = useDispatch();
  const [isHydrated, setIsHydrated] = useState(false);
  const hydrateAuth = async () => {
    try {
      const currentUser = localStorage.getItem("current-user");
      if (!currentUser) return;
      const response = await axiosInstance.get("/users/" + currentUser);
      dispatch({
        type: "USER_LOGIN",
        payload: {
          username: response.data.username,
          id: response.data.id,
          role: response.data.role,
        },
      });
    } catch (err) {
      console.log(err);
    } finally {
      setIsHydrated(true);
    }
  };
  useEffect(() => {
    hydrateAuth();
  }, []);
  return {
    isHydrated: isHydrated,
  };
};
