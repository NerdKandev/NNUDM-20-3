var express = require('express');
var router = express.Router();
let inventoryController = require('../controllers/inventories');

// GET: Lấy tất cả inventory
// GET /api/v1/inventories
router.get('/', async function (req, res, next) {
    try {
        let inventories = await inventoryController.GetAllInventory();
        res.status(200).send(inventories);
    } catch (error) {
        res.status(400).send({ message: error.message });
    }
});

// GET: Lấy inventory theo ID
// GET /api/v1/inventories/:id
router.get('/:id', async function (req, res, next) {
    try {
        let inventory = await inventoryController.GetInventoryById(req.params.id);
        if (inventory) {
            res.status(200).send(inventory);
        } else {
            res.status(404).send({ message: "Inventory không tồn tại" });
        }
    } catch (error) {
        res.status(400).send({ message: error.message });
    }
});

// POST: Tăng stock
// POST /api/v1/inventories/add-stock
// Body: { productId, quantity }
router.post('/add-stock', async function (req, res, next) {
    try {
        let { productId, quantity } = req.body;
        if (!productId || !quantity) {
            return res.status(400).send({ message: "productId và quantity là bắt buộc" });
        }
        let result = await inventoryController.AddStock(productId, quantity);
        res.status(200).send({
            message: "Tăng stock thành công",
            data: result
        });
    } catch (error) {
        res.status(400).send({ message: error.message });
    }
});

// POST: Giảm stock
// POST /api/v1/inventories/remove-stock
// Body: { productId, quantity }
router.post('/remove-stock', async function (req, res, next) {
    try {
        let { productId, quantity } = req.body;
        if (!productId || !quantity) {
            return res.status(400).send({ message: "productId và quantity là bắt buộc" });
        }
        let result = await inventoryController.RemoveStock(productId, quantity);
        res.status(200).send({
            message: "Giảm stock thành công",
            data: result
        });
    } catch (error) {
        res.status(400).send({ message: error.message });
    }
});

// POST: Đặt hàng (giảm stock, tăng reserved)
// POST /api/v1/inventories/reservation
// Body: { productId, quantity }
router.post('/reservation', async function (req, res, next) {
    try {
        let { productId, quantity } = req.body;
        if (!productId || !quantity) {
            return res.status(400).send({ message: "productId và quantity là bắt buộc" });
        }
        let result = await inventoryController.ReserveStock(productId, quantity);
        res.status(200).send({
            message: "Đặt hàng thành công",
            data: result
        });
    } catch (error) {
        res.status(400).send({ message: error.message });
    }
});

// POST: Hoàn thành bán hàng (giảm reserved, tăng soldCount)
// POST /api/v1/inventories/sold
// Body: { productId, quantity }
router.post('/sold', async function (req, res, next) {
    try {
        let { productId, quantity } = req.body;
        if (!productId || !quantity) {
            return res.status(400).send({ message: "productId và quantity là bắt buộc" });
        }
        let result = await inventoryController.CompleteOrder(productId, quantity);
        res.status(200).send({
            message: "Hoàn thành bán hàng thành công",
            data: result
        });
    } catch (error) {
        res.status(400).send({ message: error.message });
    }
});

module.exports = router;
