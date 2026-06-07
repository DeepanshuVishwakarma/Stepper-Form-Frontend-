import { useEffect } from "react";
import { useBlocker } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { setPendingNavigation } from "../store/slices/formSlice";

export default function useUnsavedChanges() {
  const hasUnsavedChanges = useSelector((state) => state.form.hasUnsavedChanges);
  const dispatch = useDispatch();

  const blocker = useBlocker(
    ({ currentLocation, nextLocation }) =>
      hasUnsavedChanges &&
      currentLocation.pathname !== nextLocation.pathname,
  );

  useEffect(() => {
    const handler = (event) => {
      if (hasUnsavedChanges) {
        event.preventDefault();
        event.returnValue = "";
      }
    };
    window.addEventListener("beforeunload", handler);
    return () => window.removeEventListener("beforeunload", handler);
  }, [hasUnsavedChanges]);

  useEffect(() => {
    if (blocker.state === "blocked") {
      dispatch(
        setPendingNavigation({
          type: "route",
          proceed: blocker.proceed,
          reset: blocker.reset,
        }),
      );
    }
  }, [blocker.state, blocker.proceed, blocker.reset, dispatch]);

  return { hasUnsavedChanges, blocker };
}
