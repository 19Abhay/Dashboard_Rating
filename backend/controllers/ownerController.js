const { Store, Rating, User } = require('../models');

const getMyStores = async (req, res) => {
  try {
    const stores = await Store.findAll({
      where: { ownerId: req.user.id },
      include: [
        {
          model: Rating,
          as: 'ratings',
          include: [
            {
              model: User,
              as: 'user',
              attributes: ['name', 'email'],
            },
          ],
        },
      ],
    });

    const storesWithDetails = stores.map(store => {
      const ratings = store.ratings || [];
      const avgRating = ratings.length > 0 ? (ratings.reduce((sum, r) => sum + r.rating, 0) / ratings.length).toFixed(2) : 0;

      return {
        id: store.id,
        name: store.name,
        address: store.address,
        avgRating,
        ratings: ratings.map(r => ({
          id: r.id,
          rating: r.rating,
          user: r.user,
          createdAt: r.createdAt,
        })),
      };
    });

    res.json(storesWithDetails);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

const getMyStoreRatings = async (req, res) => {
  try {
    const stores = await Store.findAll({
      where: { ownerId: req.user.id },
      include: [
        {
          model: Rating,
          as: 'ratings',
          include: [
            {
              model: User,
              as: 'user',
              attributes: ['name', 'email'],
            },
          ],
        },
      ],
    });

    const ratings = [];
    stores.forEach(store => {
      store.ratings.forEach(rating => {
        ratings.push({
          id: rating.id,
          storeId: store.id,
          rating: rating.rating,
          user: rating.user,
          createdAt: rating.createdAt,
        });
      });
    });

    res.json(ratings);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  getMyStores,
  getMyStoreRatings,
};
