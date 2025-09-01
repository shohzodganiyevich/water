const {
  getAllCustomer,
  addCustomer,
  updateCustomer,
  deleteCustomer,
  getOneCustomerByID,
} = require("./../controllers/customer.controllers");
const routes = require("express").Router();

routes.get("/", getAllCustomer);
routes.post("/", addCustomer);
routes.patch("/:id", updateCustomer);
routes.delete("/:id", deleteCustomer);
routes.get("/:id", getOneCustomerByID);

module.exports = routes;
