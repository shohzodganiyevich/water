const {
  getAllWaterProducts,
  addWaterProducts,
  updateWaterProducts,
  deleteWaterProducts,
  oneWaterProductsByID,
} = require("../controllers/waterproducts.controllers");

const routes = require("express").Router();

routes.get("/", getAllWaterProducts);
routes.post("/", addWaterProducts);
routes.patch("/:id", updateWaterProducts);
routes.delete("/:id", deleteWaterProducts);
routes.get("/:id", oneWaterProductsByID);

module.exports = routes;
