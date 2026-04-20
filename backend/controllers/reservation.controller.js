const { Reservation, Menu, User } = require('../models');

exports.createReservation = async (req, res) => {
  try {
    const { menuId, location, portion, date } = req.body;
    const userId = req.user.id;

    // Check availability
    const menu = await Menu.findByPk(menuId);
    if (!menu || !menu.is_available) {
      return res.status(400).json({ message: 'Menu is not available' });
    }

    const reservation = await Reservation.create({
      userId,
      menuId,
      location,
      portion,
      date,
      status: 'pending'
    });

    res.status(201).json(reservation);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getUserReservations = async (req, res) => {
  try {
    const reservations = await Reservation.findAll({
      where: { userId: req.user.id },
      include: [{ model: Menu, as: 'menu' }]
    });
    res.json(reservations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getAllReservations = async (req, res) => {
  try {
    // Only admins
    const reservations = await Reservation.findAll({
      include: [
        { model: Menu, as: 'menu' },
        { model: User, as: 'user', attributes: ['name', 'email'] }
      ]
    });
    res.json(reservations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateStatus = async (req, res) => {
  try {
    const reservation = await Reservation.findByPk(req.params.id);
    if (!reservation) return res.status(404).json({ message: 'Reservation not found' });
    
    reservation.status = req.body.status;
    await reservation.save();
    res.json(reservation);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
