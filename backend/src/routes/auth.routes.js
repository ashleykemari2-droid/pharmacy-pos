const express = require('express');

const router = express.Router();

const {
  registerUser,
  loginUser
} = require(
  '../controllers/auth.controller'
);

router.get(
  '/register',
  (req, res) => {
    res.json({
      message:
      'Auth route is working'
    });
  }
);

router.post(
  '/register',
  registerUser
);

router.post(
  '/login',
  loginUser
);

module.exports = router;