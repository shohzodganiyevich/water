const pool = require("../config/db");

const getAllCustomer = async (req, res) => {
  try {
    const allCustomers = await pool.query(
      `
        SELECT * FROM customers
        `
    );
    res.status(201).json({ message: "All customer", data: allCustomers.rows });
  } catch (error) {
    res.status(401).json({ error: error });
  }
};

const addCustomer = async (req, res) => {
  const { name, phone, email } = req.body;
  try {
    const newCustomers = await pool.query(
      `
        INSERT INTO customers(name,phone,email)
        VALUES($1,$2,$3) RETURNING *
        `,
      [name, phone, email]
    );
    res
      .status(201)
      .json({ message: "New customer added", data: newCustomers.rows });
  } catch (error) {
    res.status(401).json({ error: error });
  }
};

const updateCustomer = async (req, res) => {
  const { id } = req.params;
  const { name, phone, email } = req.body;
  try {
    const editCustomer = await pool.query(
      `
        UPDATE customers SET name=$1, phone=$2, email=$3 WHERE id=$4 RETURNING *
        `,
      [name, phone, email, id]
    );
    res
      .status(201)
      .json({ message: "Customer updated", data: editCustomer.rows });
  } catch (error) {
    res.status(401).json({ error: error });
  }
};

const deleteCustomer = async (req, res) => {
  const { id } = req.params;
  try {
    const delCustomer = await pool.query(
      `
        DELETE FROM customers WHERE id=$1 RETURNING *
        `,
      [id]
    );
    res
      .status(201)
      .json({ message: "Customer deleted", data: delCustomer.rows });
  } catch (error) {
    res.status(401).json({ error: error });
  }
};

const getOneCustomerByID = async (req, res) => {
  const { id } = req.params;
  try {
    const oneCustomer = await pool.query(
      `
        SELECT * FROM customers WHERE id=$1
        `,
      [id]
    );
    res.status(201).json({ message: "One customer", data: oneCustomer.rows });
  } catch (error) {
    res.status(401).json({ error: error });
  }
};

module.exports = {
  getAllCustomer,
  addCustomer,
  updateCustomer,
  deleteCustomer,
  getOneCustomerByID,
};
