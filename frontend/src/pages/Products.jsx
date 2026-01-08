import { useEffect, useState } from 'react';
import api from '../api/axios';
import { Container, Typography, List, ListItem, ListItemText, TextField, Button, Paper } from '@mui/material';

export default function Products() {
    const [products, setProducts] = useState([]);
    const [newProduct, setNewProduct] = useState({ name: '', price: '', stock: '' });
    
    // 1. The Trigger: A simple counter that forces the Effect to re-run
    const [refreshTrigger, setRefreshTrigger] = useState(0);

    // 2. The Logic: Defined strictly INSIDE useEffect
    useEffect(() => {
        // We define the async logic here so it's isolated
        const loadProducts = async () => {
            try {
                const res = await api.get('/products');
                setProducts(res.data.data);
            } catch (err) {
                console.error("Fetch error:", err);
            }
        };

        loadProducts();
    }, [refreshTrigger]); // 3. The Dependency: Only runs on mount OR when trigger changes

    const handleAdd = async (e) => {
        e.preventDefault();
        try {
            await api.post('/products', newProduct);
            
            // 4. The Action: Instead of calling a function, we just flip the switch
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