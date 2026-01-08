import { useEffect, useState } from 'react';
import api from '../api/axios';
import { Container, Typography, List, ListItem, ListItemText, TextField, Button, Paper } from '@mui/material';

export default function Products() {
    const [products, setProducts] = useState([]);
    const [newProduct, setNewProduct] = useState({ name: '', price: '', stock: '' });
   
    const [refreshTrigger, setRefreshTrigger] = useState(0);

    
    useEffect(() => {
        
        const loadProducts = async () => {
            try {
                const res = await api.get('/products');
                setProducts(res.data.data);
            } catch (err) {
                console.error("Fetch error:", err);
            }
        };

        loadProducts();
    }, [refreshTrigger]); 
    const handleAdd = async (e) => {
        e.preventDefault();
        try {
            await api.post('/products', newProduct);
            
            
            setRefreshTrigger(prev => prev + 1); 
            
            setNewProduct({ name: '', price: '', stock: '' });
            alert('Product Added');
        } catch (err) {
            console.error("Add error:", err);
            alert('Error adding product');
        }
    };

    return (
        <Container maxWidth="md" sx={{ mt: 4 }}>
            <Paper sx={{ p: 3, mb: 4 }}>
                <Typography variant="h6">Add New Product</Typography>
                <form onSubmit={handleAdd} style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
                    <TextField 
                        label="Name" 
                        size="small" 
                        value={newProduct.name} 
                        onChange={e => setNewProduct({...newProduct, name: e.target.value})} 
                        required 
                    />
                    <TextField 
                        label="Price" 
                        size="small" 
                        type="number" 
                        value={newProduct.price} 
                        onChange={e => setNewProduct({...newProduct, price: e.target.value})} 
                        required 
                    />
                    <TextField 
                        label="Stock" 
                        size="small" 
                        type="number" 
                        value={newProduct.stock} 
                        onChange={e => setNewProduct({...newProduct, stock: e.target.value})} 
                    />
                    <Button type="submit" variant="contained">Add</Button>
                </form>
            </Paper>

            <Typography variant="h4" gutterBottom>Product List</Typography>
            <Paper>
                <List>
                    {products.map((p) => (
                        <ListItem key={p.id} divider>
                            <ListItemText 
                                primary={p.name} 
                                secondary={`Price: $${p.price} | Stock: ${p.stock}`} 
                            />
                        </ListItem>
                    ))}
                </List>
            </Paper>
        </Container>
    );
}