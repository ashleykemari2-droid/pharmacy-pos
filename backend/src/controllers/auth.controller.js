const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const pool = require('../config/db');

const registerUser = async (req, res) => {
  try {
    const {
      full_name,
      email,
      password,
      role
    } = req.body;

    const hashedPassword =
      await bcrypt.hash(password, 10);

    const result = await pool.query(
      `
      INSERT INTO users
      (
        full_name,
        email,
        password_hash,
        role
      )
      VALUES ($1,$2,$3,$4)
      RETURNING
      user_id,
      full_name,
      email,
      role
      `,
      [
        full_name,
        email,
        hashedPassword,
        role
      ]
    );

    res.status(201).json({
      success: true,
      user: result.rows[0]
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      error: error.message
    });

  }
};

const loginUser = async (req, res) => {
  try {

    const {
      email,
      password
    } = req.body;

    const result = await pool.query(
      `
      SELECT *
      FROM users
      WHERE email = $1
      `,
      [email]
    );

    if (result.rows.length === 0) {

      return res.status(400).json({
        success: false,
        message: 'User not found'
      });

    }

    const user = result.rows[0];

    const passwordMatch =
      await bcrypt.compare(
        password,
        user.password_hash
      );

    if (!passwordMatch) {

      return res.status(400).json({
        success: false,
        message: 'Invalid password'
      });

    }

    const token = jwt.sign(
      {
        userId: user.user_id,
        role: user.role
      },
      'supersecretkey',
      {
        expiresIn: '1d'
      }
    );

    res.json({
      success: true,
      token,
      user: {
        id: user.user_id,
        full_name: user.full_name,
        email: user.email,
        role: user.role
      }
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      error: error.message
    });

  }
};

module.exports = {
  registerUser,
  loginUser
};