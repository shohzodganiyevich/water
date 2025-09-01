const routes = require("express").Router();
const customerRoutes = require("./customer.routes");
const districtRoutes = require("./district.routes");
const waterProductRoutes = require("./waterproducts.routes");

routes.use("/customer", customerRoutes);
routes.use("/district", districtRoutes);
routes.use("/waterproduct", waterProductRoutes);

module.exports = routes;
