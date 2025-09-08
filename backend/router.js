const express = require('express');
const router = express.Router();
const con = require('./controller/authcontroller');
const prod = require('./controller/productcontroller');
const cart= require('./controller/cartcontroller')
const wishlist= require('./controller/wishlistcontroller')
const order= require('./controller/ordercontroller')
const admin = require('./controller/admincontroller');

router.get('/commerce', (req, res) => { 
  res.send("Hello, Welcome");
});

router.post('/saveorder', con.saveorders);
router.get('/find', con.find);
router.post('/login', con.login);
router.get('/users/:id', con.getUserById);
router.put('/users/:id', con.updateById);
router.delete('/users/:id', con.deleteById);
router.post('/save', prod.upload.single('file'), prod.saveProduct);
router.get('/find2', prod.findProducts);
router.get('/findone/:id', prod.findProductById);
router.put('/update/:id', prod.upload.single('file'), prod.updateProductById);
router.delete('/delete/:id', prod.deleteProductById);
router.get('/cart',cart.getCart);
router.post("/add", cart.addToCart);
router.put("/update", cart.updateCartItem);
router.delete("/remove/:productId", cart.removeFromCart);

router.post("/addwishlist", wishlist.addToWishlist);
router.post("/wishlist/me", wishlist.getWishlist);
router.post("/removewishlist", wishlist.removeFromWishlist);
router.post("/buynow", order.buyNow);        
router.get("/orders", order.orderHistory);
router.post("/admin/login", admin.adminLogin);
router.post('/admin/save', admin.saveAdmin);

module.exports = router;

