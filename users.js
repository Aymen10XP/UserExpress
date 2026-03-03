// users.js
const axios = require('axios');

// Fetch users from the API
async function fetchUsers() {
  try {
    const response = await axios.get('https://jsonplaceholder.typicode.com/users');
    return response.data;
  } catch (error) {
    console.error('Error fetching users:', error.message);
    return [];
  }
}

module.exports = { fetchUsers };