import React, { useState } from 'react';
import { Box, Button, Container, Typography } from '@mui/material';
import './App.css';
import AddProduct from './components/addProduct';
import ProductTableContainer from './components/ProductTableContainer';

function App() {
  const [reloadTrigger, setReloadTrigger] = useState(0);
  const [showAddProduct, setShowAddProduct] = useState(false);

  const handleProductCreated = () => {
    setReloadTrigger((previous) => previous + 1);
    setShowAddProduct(false);
  };

  return (
    <div className="App">
      <Container maxWidth="lg">
        <Box className="products-container">
          <Box
            sx={{
              mb: 2,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 2,
            }}
          >
            <Typography variant="h4" component="h1">
              Products
            </Typography>

            <Button
              variant="contained"
              onClick={() => setShowAddProduct((previous) => !previous)}
            >
              {showAddProduct ? 'Show Products' : 'Add Product'}
            </Button>
          </Box>

          {showAddProduct ? (
            <AddProduct onProductCreated={handleProductCreated} />
          ) : (
            <ProductTableContainer reloadTrigger={reloadTrigger} />
          )}
        </Box>
      </Container>
    </div>
  );
}

export default App;
