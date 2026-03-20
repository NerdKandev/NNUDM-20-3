let inventoryModel = require('../schemas/inventories');

module.exports = {
    // Tạo inventory mới cho product
    CreateInventory: async function (productId) {
        try {
            let newInventory = new inventoryModel({
                product: productId,
                stock: 0,
                reserved: 0,
                soldCount: 0
            });
            await newInventory.save();
            return newInventory;
        } catch (error) {
            throw new Error("Lỗi khi tạo inventory: " + error.message);
        }
    },

    // Lấy tất cả inventory
    GetAllInventory: async function () {
        try {
            return await inventoryModel
                .find({ isDeleted: false })
                .populate({
                    path: 'product',
                    select: 'title price description images'
                });
        } catch (error) {
            throw new Error("Lỗi khi lấy danh sách inventory: " + error.message);
        }
    },

    // Lấy inventory theo ID (with product join)
    GetInventoryById: async function (id) {
        try {
            let result = await inventoryModel
                .findOne({ _id: id, isDeleted: false })
                .populate({
                    path: 'product',
                    select: 'title price description images category'
                });
            return result;
        } catch (error) {
            throw new Error("Lỗi khi lấy inventory: " + error.message);
        }
    },

    // Lấy inventory theo product ID
    GetInventoryByProductId: async function (productId) {
        try {
            let result = await inventoryModel
                .findOne({ product: productId, isDeleted: false })
                .populate({
                    path: 'product',
                    select: 'title price description images category'
                });
            return result;
        } catch (error) {
            throw new Error("Lỗi khi lấy inventory: " + error.message);
        }
    },

    // Tăng stock
    AddStock: async function (productId, quantity) {
        try {
            if (quantity <= 0) {
                throw new Error("Số lượng phải lớn hơn 0");
            }
            let inventory = await inventoryModel.findOne({ product: productId, isDeleted: false });
            if (!inventory) {
                throw new Error("Inventory không tồn tại cho product này");
            }
            inventory.stock += quantity;
            await inventory.save();
            return inventory;
        } catch (error) {
            throw new Error("Lỗi khi tăng stock: " + error.message);
        }
    },

    // Giảm stock
    RemoveStock: async function (productId, quantity) {
        try {
            if (quantity <= 0) {
                throw new Error("Số lượng phải lớn hơn 0");
            }
            let inventory = await inventoryModel.findOne({ product: productId, isDeleted: false });
            if (!inventory) {
                throw new Error("Inventory không tồn tại cho product này");
            }
            if (inventory.stock < quantity) {
                throw new Error("Không đủ hàng trong kho");
            }
            inventory.stock -= quantity;
            await inventory.save();
            return inventory;
        } catch (error) {
            throw new Error("Lỗi khi giảm stock: " + error.message);
        }
    },

    // Đặt hàng (giảm stock, tăng reserved)
    ReserveStock: async function (productId, quantity) {
        try {
            if (quantity <= 0) {
                throw new Error("Số lượng phải lớn hơn 0");
            }
            let inventory = await inventoryModel.findOne({ product: productId, isDeleted: false });
            if (!inventory) {
                throw new Error("Inventory không tồn tại cho product này");
            }
            if (inventory.stock < quantity) {
                throw new Error("Không đủ hàng trong kho để đặt hàng");
            }
            inventory.stock -= quantity;
            inventory.reserved += quantity;
            await inventory.save();
            return inventory;
        } catch (error) {
            throw new Error("Lỗi khi đặt hàng: " + error.message);
        }
    },

    // Hoàn thành bán hàng (giảm reserved, tăng soldCount)
    CompleteOrder: async function (productId, quantity) {
        try {
            if (quantity <= 0) {
                throw new Error("Số lượng phải lớn hơn 0");
            }
            let inventory = await inventoryModel.findOne({ product: productId, isDeleted: false });
            if (!inventory) {
                throw new Error("Inventory không tồn tại cho product này");
            }
            if (inventory.reserved < quantity) {
                throw new Error("Không đủ hàng đã đặt để hoàn hàng");
            }
            inventory.reserved -= quantity;
            inventory.soldCount += quantity;
            await inventory.save();
            return inventory;
        } catch (error) {
            throw new Error("Lỗi khi hoàn thành bán hàng: " + error.message);
        }
    }
};
