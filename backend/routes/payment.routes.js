const express = require('express');
const router = express.Router();
const paymentController = require('../controllers/payment.controller');
const auth = require('../middleware/auth.middleware');

router.post('/', auth, paymentController.createPayment);
router.get('/my', auth, paymentController.getUserPayments);
router.get('/revenue', auth, paymentController.getDailyRevenue);

module.exports = router;
