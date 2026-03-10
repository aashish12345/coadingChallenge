import {
  Chip,
  IconButton,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import { Product } from "../types/product";

interface ProductTableProps {
  products: Product[];
  onDeleteProduct: (id: number) => void;
  deletingId: number | null;
}

const ProductTable = ({
  products,
  onDeleteProduct,
  deletingId,
}: ProductTableProps) => {
  if (!products.length) {
    return <Typography>No products available.</Typography>;
  }

  return (
    <TableContainer component={Paper} elevation={2}>
      <Table aria-label="products table">
        <TableHead>
          <TableRow>
            <TableCell>ID</TableCell>
            <TableCell>Title</TableCell>
            <TableCell>Description</TableCell>
            <TableCell>Priority</TableCell>
            <TableCell>Status</TableCell>
            <TableCell align="right">Action</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {products.map((product) => (
            <TableRow key={product.id}>
              <TableCell>{product.id}</TableCell>
              <TableCell>{product.title}</TableCell>
              <TableCell>{product.description}</TableCell>
              <TableCell>{product.priority}</TableCell>
              <TableCell>
                <Chip
                  label={product.status ? "Active" : "Inactive"}
                  color={product.status ? "success" : "default"}
                  size="small"
                />
              </TableCell>
              <TableCell align="right">
                <IconButton
                  color="error"
                  aria-label={`Delete product ${product.id}`}
                  onClick={() => onDeleteProduct(product.id)}
                  disabled={deletingId === product.id}
                >
                  <DeleteOutlineIcon fontSize="small" />
                </IconButton>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default ProductTable;
