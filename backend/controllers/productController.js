const db = require("../db");

const getProducts = (req, res) => {
    db.query("SELECT * FROM products", (err, results) => {
        if(err) return res.status(500).send(err);
        res.json(results);
    });
};

const addProduct = (req, res) => {
    const { name, description, price, category_id, image_url, stock } = req.body;
    const sql = "INSERT INTO products (name, description, price, category_id, image_url, stock) VALUES (?, ?, ?, ?, ?, ?)";
    db.query(sql, [name, description, price, category_id, image_url, stock], (err, result) => {
        if(err) return res.status(500).send(err);
        res.send("Product added successfully!");
    });
};

module.exports = { getProducts, addProduct };
