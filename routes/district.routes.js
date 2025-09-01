const {
  getAllDistrict,
  addDistrict,
  updateDistrict,
  deleteDistrict,
  oneDistrictByID,
} = require("../controllers/district.controllers");

const routes = require("express").Router();

routes.get("/", getAllDistrict);
routes.post("/", addDistrict);
routes.patch("/:id", updateDistrict);
routes.delete("/:id", deleteDistrict);
routes.get("/:id", oneDistrictByID);

module.exports = routes;
