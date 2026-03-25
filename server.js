const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3000;

// Enable CORS so our frontend can fetch data
app.use(cors());

// Mock Data (Moved from frontend)
const products = [
    {
        id: '001',
        image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&q=80&w=400',
        brand: 'Nike',
        name: 'Men Black T-Shirt',
        price: 895,
        original_price: 1999,
        discount: 55,
        rating: 4.5,
        reviews: 24
    },
    {
        id: '002',
        image: 'https://images.unsplash.com/photo-1551488852-080175b6a710?auto=format&fit=crop&q=80&w=400',
        brand: 'Roadster',
        name: 'Women Floral Dress',
        price: 1259,
        original_price: 3499,
        discount: 64,
        rating: 4.2,
        reviews: 890
    },
    {
        id: '003',
        image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&q=80&w=400',
        brand: 'H&M',
        name: 'Cotton Classic Fit',
        price: 799,
        original_price: 999,
        discount: 20,
        rating: 4.8,
        reviews: 1400
    },
    {
        id: '004',
        image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&q=80&w=400',
        brand: 'Levis',
        name: 'Men Slim Fit Jeans',
        price: 2199,
        original_price: 3999,
        discount: 45,
        rating: 4.3,
        reviews: 120
    },
    {
        id: '005',
        image: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&q=80&w=400',
        brand: 'Zara',
        name: 'Black Textured Shirt',
        price: 1890,
        original_price: 2590,
        discount: 27,
        rating: 4.0,
        reviews: 56
    },
    {
        id: '006',
        image: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&q=80&w=400',
        brand: 'Puma',
        name: 'Running Shoes X-1',
        price: 3499,
        original_price: 6999,
        discount: 50,
        rating: 4.6,
        reviews: 3200
    },
    {
        id: '007',
        image: 'https://images.unsplash.com/photo-1515347619252-60a6bf4fffce?auto=format&fit=crop&q=80&w=400',
        brand: 'Mango',
        name: 'Summer Breeze Top',
        price: 1450,
        original_price: 2200,
        discount: 34,
        rating: 4.1,
        reviews: 210
    },
    {
        id: '008',
        image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&q=80&w=400',
        brand: 'Highlander',
        name: 'Checkered Casual Shirt',
        price: 549,
        original_price: 1449,
        discount: 62,
        rating: 3.8,
        reviews: 45
    }
];

// Serve static files from the current directory
app.use(express.static('.'));

// GET All Products
app.get('/api/products', (req, res) => {
    // Simulate network delay
    setTimeout(() => {
        res.json(products);
    }, 500);
});

// GET Single Product
app.get('/api/products/:id', (req, res) => {
    const product = products.find(p => p.id === req.params.id);
    if (product) {
        res.json(product);
    } else {
        res.status(404).json({ message: 'Product not found' });
    }
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
