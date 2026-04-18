const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();
const PORT = 3000;

app.use(express.json());
// Serve static files from the current directory
app.use(express.static(__dirname));

const DB_FILE = path.join(__dirname, 'database.json');

// Default data structure
const defaultData = {
    products: [
        { 
            id: '1', 
            name: 'Neon-X Neural Processor', 
            price: 1299.99, 
            stock: 4, 
            category: 'Processors',
            description: 'The ultimate neural processor for high-speed computing and deep learning tasks. Features 64 cores and advanced quantum tunneling architecture. Engineered for maximum efficiency under heavy workloads.',
            images: [
                'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                'https://images.unsplash.com/photo-1518770660439-4636190af475?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                'https://images.unsplash.com/photo-1555680202-c86f0e12f086?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
            ]
        },
        { 
            id: '2', 
            name: 'Quantum Display Hub', 
            price: 499.00, 
            stock: 8, 
            category: 'Displays',
            description: 'A 4K OLED holographic display hub that synchronizes with your entire setup. Offers an immersive visual experience with ultra-low latency.',
            images: [
                'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                'https://images.unsplash.com/photo-1542393545-10f5cde2c810?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                'https://images.unsplash.com/photo-1586952518485-11b180e92764?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
            ]
        },
        { 
            id: '3', 
            name: 'CyberArchitect GPU v4', 
            price: 899.50, 
            stock: 15, 
            category: 'Graphics',
            description: 'Next-generation graphics card with built-in ray tracing and AI upscaling. Built for cyber-chic aesthetics and extreme performance.',
            images: [
                'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                'https://images.unsplash.com/photo-1591488320449-011701bb6704?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                'https://images.unsplash.com/photo-1510519138131-5f45d4d162f8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                'https://images.unsplash.com/photo-1531297172867-4f54ed09cd66?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
            ]
        }
    ],
    orders: [
        { id: 'ORD-001', user: 'j.doe@example.com', total: 1299.99, status: 'Shipped', date: '2026-04-10', items: [{id: '1', qty: 1}] },
        { id: 'ORD-002', user: 'cyber.punk@net.com', total: 848.99, status: 'Processing', date: '2026-04-17', items: [{id: '2', qty: 1}] }
    ],
    users: [],
    messages: [],
    cart: {},
    admin_availability: 'Mon-Fri 9AM-5PM'
};

// Initialize DB
if (!fs.existsSync(DB_FILE)) {
    fs.writeFileSync(DB_FILE, JSON.stringify(defaultData, null, 2));
}

function readDB() {
    return JSON.parse(fs.readFileSync(DB_FILE, 'utf8'));
}

function writeDB(data) {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
}

// Basic API Routes to get/set entire state keys (for simplicity given current frontend architecture)
app.get('/api/state/:key', (req, res) => {
    const db = readDB();
    const key = req.params.key;
    res.json(db[key] !== undefined ? db[key] : null);
});

app.post('/api/state/:key', (req, res) => {
    const db = readDB();
    const key = req.params.key;
    db[key] = req.body.value;
    writeDB(db);
    res.json({ success: true });
});

// Start Server
app.listen(PORT, () => {
    console.log(`\n=========================================`);
    console.log(`🚀 CyberArchitect Server Running!`);
    console.log(`🌐 Local Website URL: http://localhost:${PORT}`);
    console.log(`=========================================\n`);
});
