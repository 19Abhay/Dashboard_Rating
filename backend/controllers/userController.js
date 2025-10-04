const { Op } = require('sequelize');
const { Store, Rating, User } = require('../models');
const { validationResult } = require('express-validator');

const getStores = async (req, res) => {
  const { search } = req.query;

  try {
    let where = {};
    if (search) {
      where = {
        [Op.or]: [
          { name: { [Op.like]: `%${search}%` } },
          { address: { [Op.like]: `%${search}%` } },
        ],
      };
    }

    const stores = await Store.findAll({
      where,
      include: [
        {
          model: Rating,
          as: 'ratings',
          attributes: ['rating', 'userId'],
        },
      ],
    });

    const storesWithDetails = stores.map(store => {
      const ratings = store.ratings || [];
      const avgRating = ratings.length > 0 ? (ratings.reduce((sum, r) => sum + r.rating, 0) / ratings.length).toFixed(2) : 0;
      const userRating = ratings.find(r => r.userId === req.user.id)?.rating || 0;

      return {
        id: store.id,
        name: store.name,
        address: store.address,
        avgRating,
        userRating,
      };
    });

    res.json(storesWithDetails);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

const rateStore = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { storeId, rating } = req.body;
  const userId = req.user.id;

  try {
    const store = await Store.findByPk(storeId);
    if (!store) {
      return res.status(404).json({ message: 'Store not found' });
    }

    const existingRating = await Rating.findOne({ where: { userId, storeId } });
    if (existingRating) {
      existingRating.rating = rating;
      await existingRating.save();
      res.json({ message: 'Rating updated successfully' });
    } else {
      await Rating.create({ userId, storeId, rating });
      res.status(201).json({ message: 'Rating submitted successfully' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

const createStore = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { name, email, address } = req.body;
  const ownerId = req.user.id;

  try {
    const store = await Store.create({
      name,
      email,
      address,
      ownerId,
    });

    res.status(201).json(store);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  getStores,
  rateStore,
  createStore,
};
