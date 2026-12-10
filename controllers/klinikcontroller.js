const db = require('../models/db');

exports.getUsers = (req, res) => {
  db.query('SELECT * FROM users', (error, results) => {
    if (error) {
      console.error('Error fetching users:', error);
      res.status(500).json({ message: 'Internal Server Error' });
    } else {
      res.json(results);
    }
  });
};

exports.getUserById = (req, res) => {
  const userId = req.params.user_id;
  db.query('SELECT * FROM users WHERE user_id = ?', [userId], (error, results) => {
    if (error) {
      console.error('Error fetching User:', error);
      res.status(500).json({ message: 'Internal Server Error' });
    } else if (results.length === 0) {
      res.status(404).json({ message: 'User not found' });
    } else {
      res.json(results[0]);
    }
  });
};

exports.updateUser = (req, res) => {
  const userId = req.params.user_id;
  const { name, password, role } = req.body;
  db.query(
    'UPDATE users SET name = ?, password = ?, role = ? WHERE user_id = ?',
    [name, password, role, userId],
    (error, results) => {
      if (error) {
        console.error('Error updating user:', error);
        res.status(500).json({ message: 'Internal Server Error' });
      } else if (results.affectedRows === 0) {
        res.status(404).json({ message: 'User not found' });
      } else {
        res.json({ message: 'Updating user Successfully' });
      }
    }
  );
};