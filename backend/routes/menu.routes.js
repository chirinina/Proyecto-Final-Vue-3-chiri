const express = require('express');
const router = express.Router();
const menuController = require('../controllers/menu.controller');
const auth = require('../middleware/auth.middleware');

router.get('/', menuController.getAllMenus);
router.get('/:id', menuController.getMenuById);
router.post('/', auth, menuController.createMenu);
router.put('/:id', auth, menuController.updateMenu);
router.delete('/:id', auth, menuController.deleteMenu);

module.exports = router;
