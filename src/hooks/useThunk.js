import { useState, useCallback } from "react";
import { useDispatch } from "react-redux";

export function useThunk(thunkAction) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const dispatch = useDispatch();

  const runThunk = useCallback(
    (arg) => {
      setIsLoading(true);
      setError(null);
      dispatch(thunkAction(arg))
        .unwrap()
        .catch((err) => setError(err))
        .finally(() => setIsLoading(false));
    },
    [dispatch, thunkAction]
  );
  return [runThunk, isLoading, error];
}
