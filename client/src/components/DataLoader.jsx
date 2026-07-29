import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchTransactions } from "../features/transactions/transactionSlice.js";
import { fetchTable2 } from "../features/transactions/table2Slice.js";
import { fetchTable3 } from "../features/transactions/table3Slice.js";
import { fetchTable4 } from "../features/transactions/table4Slice.js";
import { fetchTable5 } from "../features/transactions/table5Slice.js";

export default function DataLoader({ children }) {
  const dispatch = useDispatch();
  const { isAuthenticated } = useSelector((state) => state.auth);

  const status1 = useSelector((state) => state.transactions.status);
  const status2 = useSelector((state) => state.table2.status);
  const status3 = useSelector((state) => state.table3.status);
  const status4 = useSelector((state) => state.table4.status);
  const status5 = useSelector((state) => state.table5.status);

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isAuthenticated) {
      const isAnyIdle =
        status1 === "idle" ||
        status2 === "idle" ||
        status3 === "idle" ||
        status4 === "idle" ||
        status5 === "idle";

      if (isAnyIdle) {
        setLoading(true);
        Promise.all([
          dispatch(fetchTransactions()).unwrap(),
          dispatch(fetchTable2()).unwrap(),
          dispatch(fetchTable3()).unwrap(),
          dispatch(fetchTable4()).unwrap(),
          dispatch(fetchTable5()).unwrap(),
        ])
          .then(() => {
            setLoading(false);
          })
          .catch((err) => {
            console.error("Failed to load initial data in DataLoader:", err);
            setLoading(false);
          });
      }
    }
  }, [isAuthenticated, dispatch, status1, status2, status3, status4, status5]);

  const isCurrentlyFetching =
    loading ||
    status1 === "loading" ||
    status2 === "loading" ||
    status3 === "loading" ||
    status4 === "loading" ||
    status5 === "loading" ||
    status1 === "idle" ||
    status2 === "idle" ||
    status3 === "idle" ||
    status4 === "idle" ||
    status5 === "idle";

  if (isCurrentlyFetching) {
    return (
      <div className="auth-loading-screen">
        <div className="auth-loading-inner">
          <div className="auth-loading-spinner" />
          <p className="auth-loading-text">Loading expenses...</p>
        </div>
      </div>
    );
  }

  return children;
}
