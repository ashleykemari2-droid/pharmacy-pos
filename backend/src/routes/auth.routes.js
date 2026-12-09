const express = require('express');
const router = express.Router();

const {
  registerUser
} = require('../controllers/auth.controller');

router.get('/register', (req, res) => {
  res.json({
    message: 'Auth route is working'
  });
});

router.post('/register', registerUser);

module.exports = router;

const jwt = require('jsonwebtoken');

const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const result = await pool.query(
      'SELECT * FROM users WHERE email = $1',
      [email]
    );

    if (result.rows.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'User not found'
      });
    }

    const user = result.rows[0];

    const passwordMatch = await bcrypt.compare(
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