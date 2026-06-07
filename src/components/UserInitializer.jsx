import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import useHttp from "../hooks/useHttp";
import { API } from "../service/apis";
import { setUser, clearUser } from "../store/slices/userSlice";
import Spinner from "./Spinner";

export default function UserInitializer({ children }) {
  const dispatch = useDispatch();
  const { isInitialized } = useSelector((state) => state.user);
  const { isLoading, sendRequest } = useHttp();

  const userId = useSelector((state) => state.user.userId);

  useEffect(() => {
    if (isInitialized && userId) return;

    const initUser = async () => {
      try {
        const data = await sendRequest({
          url: API.createUser,
          method: "POST",
          body: { name: "Guest User" },
        });
        dispatch(
          setUser({
            userId: data.user.id,
            userName: data.user.name,
          }),
        );
      } catch {
        dispatch(clearUser());
      }
    };

    initUser();
  }, [isInitialized, userId, dispatch]);

  if (!userId && (isLoading || !isInitialized)) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Spinner />
      </div>
    );
  }

  return children;
}
