const express = require('express');
const router = express.Router();
const reservationController = require('../controllers/reservation.controller');
const auth = require('../middleware/auth.middleware');

router.post('/', auth, reservationController.createReservation);
router.get('/my', auth, reservationController.getUserReservations);
router.get('/all', auth, reservationController.getAllReservations);
router.put('/:id/status', auth, reservationController.updateStatus);

module.exports = router;
