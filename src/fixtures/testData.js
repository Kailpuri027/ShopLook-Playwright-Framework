module.exports = {
  users: {
    valid: {
      email: process.env.TEST_EMAIL || 'test.user@example.com',
      name: process.env.TEST_NAME || 'Test User'
    },
    invalid: {
      email: 'invalid@example.com',
      name: 'Invalid User'
    }
  },
  products: {
    featured: {
      name: 'Standing Desk, Electric Height Adjustable'
    }
  },
  navigation: {
    home: '/',
    account: '/account',
    cart: '/cart',
    wishlist: '/wishlist'
  }
};
