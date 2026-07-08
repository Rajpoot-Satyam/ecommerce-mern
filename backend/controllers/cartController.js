const db = require("../db");

const getCart = (req, res) => {
    const { userId } = req.params;
    const sql = `SELECT cart.id, products.name, products.price, cart.quantity
                 FROM cart 
                 JOIN products ON cart.product_id = products.id
                 WHERE cart.user_id = ?`;
    db.query(sql, [userId], (err, results) => {
        if(err) return res.status(500).send(err);
        res.json(results);
    });
};

const addToCart = (req, res) => {
    const { user_id, product_id, quantity } = req.body;
    db.query("INSERT INTO cart (user_id, product_id, quantity) VALUES (?, ?, ?)", [user_id, product_id, quantity], (err, result) => {
        if(err) return res.status(500).send(err);
        res.send("Added to cart!");
    });
};

const removeFromCart = (req, res) => {
    const { id } = req.params;
    db.query("DELETE FROM cart WHERE id = ?", [id], (err, result) => {
        if(err) return res.status(500).send(err);
        res.send("Removed from cart!");
    });
};

module.exports = { getCart, addToCart, removeFromCart };
