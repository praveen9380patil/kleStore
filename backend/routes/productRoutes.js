const express = require('express');
const router = express.Router();

const {
    getAllProducts,
    getMyProducts,
    getProductById,
    addProduct,
    updateProduct,
    deleteProduct,
    toggleLikeProduct,
    getwishlistProduct
} = require('../controllers/productconrollers');

const { protectAuth } = require('../middleware/auth');

router.get('/', getAllProducts);
router.get('/my', protectAuth, getMyProducts);
router.get('/wishlist', protectAuth, getwishlistProduct);
router.get('/:id', protectAuth, getProductById);
router.post('/', protectAuth, addProduct);
router.patch('/:id', protectAuth, updateProduct);
router.delete('/:id', protectAuth, deleteProduct);
router.post('/:id/like', protectAuth, toggleLikeProduct);

module.exports = router;