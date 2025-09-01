const pool = require("./../config/db");

const getAllWaterProducts = async (req, res) => {
  try {
    const AllWaterProducts = await pool.query(
      `
        SELECT * FROM waterproducts
        `
    );
    res
      .status(201)
      .json({ message: "All water products", data: AllWaterProducts.rows });
  } catch (error) {
    res.status(401).json({ error: error });
  }
};

const addWaterProducts = async (req, res) => {
  const { name, volume_liters, price } = req.body;
  try {
    const newWaterProducts = await pool.query(
      `
        INSERT INTO waterproducts(name,volume_liters,price) VALUES($1,$2,$3) RETURNING *
        `,
      [name, volume_liters, price]
    );
    res
      .status(201)
      .json({ message: "water product added", data: newWaterProducts.rows });
  } catch (error) {
    res.status(401).json({ error: error });
  }
};

const updateWaterProducts = async (req, res) => {
  const { id } = req.params;
  const { name, volume_liters, price } = req.body;
  try {
    const editWaterProducts = await pool.query(
      `
        UPDATE waterproducts SET name=$1, volume_liters=$2, price=$3 WHERE id=$4 RETURNING *
        `,
      [name, volume_liters, price, id]
    );
    res
      .status(201)
      .json({ message: "water product edited", data: editWaterProducts.rows });
  } catch (error) {
    res.status(401).json({ error: error });
  }
};

const deleteWaterProducts = async (req, res) => {
  const { id } = req.params;
  try {
    const delWaterProducts = await pool.query(
      `
        DELETE FROM waterproducts WHERE id=$1 RETURNING *
        `,
      [id]
    );
    res
      .status(201)
      .json({ message: "water product deleted", data: delWaterProducts.rows });
  } catch (error) {
    res.status(401).json({ error: error });
  }
};

const oneWaterProductsByID = async (req, res) => {
  const { id } = req.params;
  try {
    const delWaterProducts = await pool.query(
      `
        SELECT * FROM waterproducts WHERE id=$1
        `,
      [id]
    );
    res
      .status(201)
      .json({ message: "one water product", data: delWaterProducts.rows });
  } catch (error) {
    res.status(401).json({ error: error });
  }
};

module.exports = {
  getAllWaterProducts,
  addWaterProducts,
  updateWaterProducts,
  deleteWaterProducts,
  oneWaterProductsByID
};
