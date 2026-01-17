try {
  require('express');
  require('cors');
  require('body-parser');
  require('dotenv');
  require('bcryptjs');
  require('multer');
  require('jsonwebtoken');
  require('mysql2');
  require('axios');
  console.log('All dependencies are correctly installed.');
} catch (error) {
  console.error('An error occurred while checking dependencies:', error);
  process.exit(1);
}
