const { Payment, User, sequelize } = require('../models');

exports.createPayment = async (req, res) => {
  const t = await sequelize.transaction();
  try {
    const { userId, amount, type, description, date } = req.body;
    
    const payment = await Payment.create({
      userId,
      amount,
      type,
      description,
      date: date || new Date(),
    }, { transaction: t });

    // Update User balance
    const user = await User.findByPk(userId);
    if (type === 'credit') {
      user.balance = parseFloat(user.balance) + parseFloat(amount);
    } else {
      user.balance = parseFloat(user.balance) - parseFloat(amount);
    }
    await user.save({ transaction: t });

    await t.commit();
    res.status(201).json(payment);
  } catch (error) {
    await t.rollback();
    res.status(500).json({ message: error.message });
  }
};

exports.getUserPayments = async (req, res) => {
  try {
    const payments = await Payment.findAll({
      where: { userId: req.user.id },
      order: [['date', 'DESC']]
    });
    res.json(payments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getDailyRevenue = async (req, res) => {
  try {
    const date = req.query.date || new Date().toISOString().split('T')[0];
    const total = await Payment.sum('amount', {
      where: {
        date: date,
        type: 'credit'
      }
    });
    res.json({ date, total: total || 0 });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
