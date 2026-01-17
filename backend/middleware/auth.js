const jwt = require('jsonwebtoken');

const verifyToken = (req, res, next) => {
  const token = req.headers['authorization']?.split(' ')[1];
  
  if (!token) {
    return res.status(401).json({ message: 'No token provided' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.id;
    req.userRole = decoded.role;
    req.userType = decoded.type || 'member'; // 'member' or 'admin'
    next();
  } catch (err) {
    return res.status(403).json({ message: 'Invalid token' });
  }
};

const verifyAdmin = (req, res, next) => {
  // Check if it's an admin token (from admins table)
  if (req.userType === 'admin') {
    next();
  } else if (req.userRole === 'admin') {
    // For backward compatibility with member admins
    next();
  } else {
    return res.status(403).json({ message: 'Access denied. Admin only.' });
  }
};

const verifySuperAdmin = (req, res, next) => {
  if (req.userType === 'admin' && req.userRole === 'super_admin') {
    next();
  } else {
    return res.status(403).json({ message: 'Access denied. Super admin only.' });
  }
};

module.exports = { verifyToken, verifyAdmin, verifySuperAdmin };
