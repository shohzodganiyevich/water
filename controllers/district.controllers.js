const pool = require("./../config/db");

const getAllDistrict = async (req, res) => {
  try {
    const AllDistricts = await pool.query(
      `
            SELECT * FROM districts
            `
    );
    res.status(201).json({ message: "All districts", data: AllDistricts.rows });
  } catch (error) {
    res.status(401).json({ error: error });
  }
};

const addDistrict = async (req, res) => {
  const { name } = req.body;
  try {
    const newDistricts = await pool.query(
      `
            INSERT INTO districts(name) VALUES ($1) RETURNING *
            `,
      [name]
    );
    res
      .status(201)
      .json({ message: "New district added", data: newDistricts.rows });
  } catch (error) {
    res.status(401).json({ error: error });
  }
};

const updateDistrict = async (req, res) => {
  const { id } = req.params;
  const { name } = req.body;
  try {
    const editDistricts = await pool.query(
      `
            UPDATE districts SET name=$1 WHERE id=$2 RETURNING *
            `,
      [name, id]
    );
    res
      .status(201)
      .json({ message: "A district edited", data: editDistricts.rows });
  } catch (error) {
    res.status(401).json({ error: error });
  }
};

const deleteDistrict = async (req, res) => {
  const { id } = req.params;
  try {
    const delDistricts = await pool.query(
      `
            DELETE FROM districts WHERE id=$1 RETURNING *
            `,
      [id]
    );
    res
      .status(201)
      .json({ message: "A district deleted", data: delDistricts.rows });
  } catch (error) {
    res.status(401).json({ error: error });
  }
};

const oneDistrictByID = async (req, res) => {
  const { id } = req.params;
  try {
    const oneDistricts = await pool.query(
      `
            SELECT * FROM districts WHERE id=$1
            `,
      [id]
    );
    res
      .status(201)
      .json({ message: "A district", data: oneDistricts.rows });
  } catch (error) {
    res.status(401).json({ error: error });
  }
};

module.exports = {
  getAllDistrict,
  addDistrict,
  updateDistrict,
  deleteDistrict,
  oneDistrictByID
};
