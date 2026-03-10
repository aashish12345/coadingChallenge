
import React, { useState } from "react";
import {
  Alert,
  Box,
  Button,
  FormControlLabel,
  Paper,
  Stack,
  Switch,
  TextField,
  Typography,
} from "@mui/material";
import * as api from "../utils/api";

interface AddProductProps {
  onProductCreated?: () => void;
}

const AddProduct = ({ onProductCreated }: AddProductProps) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState(1);
  const [status, setStatus] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const resetForm = () => {
    setTitle("");
    setDescription("");
    setPriority(1);
    setStatus(true);
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setSuccess(null);

    if (!title.trim() || !description.trim() || Number(priority) <= 0) {
      setError("Please add valid title, description and priority.");
      return;
    }

    setLoading(true);
    try {
      const payload = {
        title: title.trim(),
        description: description.trim(),
        priority: Number(priority),
        status,
      };

      const response = await api.post("/createProduct", payload);
      if (!response?.success) {
        throw new Error(response?.message || "Unable to add product.");
      }

      setSuccess("Product added successfully.");
      resetForm();
      if (onProductCreated) {
        onProductCreated();
      }
    } catch (err) {
     setError("Failed to add product. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Paper elevation={2} sx={{ p: 3, mb: 3, borderRadius: 2 }}>
      <Typography variant="h6" sx={{ mb: 2 }}>
        Add Product
      </Typography>

      <Box component="form" onSubmit={handleSubmit}>
        <Stack spacing={2}>
          {!!error && <Alert severity="error">{error}</Alert>}
          {!!success && <Alert severity="success">{success}</Alert>}

          <TextField
            label="Title"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            required
            fullWidth
          />

          <TextField
            label="Description"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            required
            fullWidth
            multiline
            minRows={3}
          />

          <TextField
            label="Priority"
            type="number"
            value={priority}
            onChange={(event) => setPriority(Number(event.target.value))}
            required
            inputProps={{ min: 1 }}
            fullWidth
          />

          <FormControlLabel
            control={
              <Switch
                checked={status}
                onChange={(event) => setStatus(event.target.checked)}
              />
            }
            label={status ? "Status: Active" : "Status: Inactive"}
          />

          <Box>
            <Button type="submit" variant="contained" disabled={loading}>
              {loading ? "Creating..." : "Create Product"}
            </Button>
          </Box>
        </Stack>
      </Box>
    </Paper>
  );
};

export default AddProduct;