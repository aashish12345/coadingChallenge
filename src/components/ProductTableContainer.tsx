import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Alert,
  Box,
  CircularProgress,
  Paper,
  Stack,
  TablePagination,
  TextField,
  Typography,
} from "@mui/material";
import ProductTable from "./ProductTable";
import { fetchProductsRequest } from "../store/actions/productActions";
import { RootState } from "../store/reducers/rootReducer";
import { AppDispatch } from "../store";
import * as api from "../utils/api";

interface ProductTableContainerProps {
  reloadTrigger?: number;
}

const ProductTableContainer = ({ reloadTrigger = 0 }: ProductTableContainerProps) => {
  const dispatch = useDispatch<AppDispatch>();
  const { loading, items, error, pagination } = useSelector(
    (state: RootState) => state.products
  );
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [deleteError, setDeleteError] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm.trim());
    }, 500);

    return () => clearTimeout(timer);
  }, [searchTerm]);

  useEffect(() => {
    setPage(0);
  }, [debouncedSearch]);

  useEffect(() => {
    dispatch(
      fetchProductsRequest({
        page: page + 1,
        limit: rowsPerPage,
        search: debouncedSearch,
      })
    );
  }, [dispatch, reloadTrigger, page, rowsPerPage, debouncedSearch]);

  const handleChangePage = (_event: unknown, newPage: number) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setRowsPerPage(Number(event.target.value));
    setPage(0);
  };

  const handleDeleteProduct = async (id: number) => {
    const isConfirmed = window.confirm("Are you sure you want to delete this product?");
    if (!isConfirmed) {
      return;
    }

    setDeleteError(null);
    setDeletingId(id);

    try {
      const response = await api.deleteRec(`/deleteProduct/${id}`);
      if (!response?.success) {
        throw new Error(response?.message || "Unable to delete product.");
      }

      if (items.length === 1 && page > 0) {
        setPage((previous) => previous - 1);
      } else {
        dispatch(
          fetchProductsRequest({
            page: page + 1,
            limit: rowsPerPage,
            search: debouncedSearch,
          })
        );
      }
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Failed to delete product.";
      setDeleteError(message);
    } finally {
      setDeletingId(null);
    }
  };

  if (loading) {
    return (
      <Box className="centered-state">
        <CircularProgress size={28} />
        <Typography>Loading products...</Typography>
      </Box>
    );
  }

  if (error) {
    return <Alert severity="error">{error}</Alert>;
  }

  return (
    <Stack spacing={2}>
      {!!deleteError && <Alert severity="error">{deleteError}</Alert>}

      <TextField
        label="Search products"
        placeholder="Search by id, title, description, priority, status"
        value={searchTerm}
        onChange={(event) => setSearchTerm(event.target.value)}
        fullWidth
      />

      <ProductTable
        products={items}
        onDeleteProduct={handleDeleteProduct}
        deletingId={deletingId}
      />

      <Paper elevation={0}>
        <TablePagination
          component="div"
          count={pagination?.totalItems}
          page={page}
          onPageChange={handleChangePage}
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={handleChangeRowsPerPage}
          rowsPerPageOptions={[5, 10, 20]}
        />
      </Paper>
    </Stack>
  );
};

export default ProductTableContainer;
