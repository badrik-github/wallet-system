const jwt = require('jsonwebtoken');

exports.authenticateUser = (req, res, next) => {
    try {
        if (!req.headers.authorization) {
            return res.status(401).json({ error: 'Authorization header is missing' });
        }

        const token = req.headers.authorization.replace('Bearer ', '');
        
        if (!token) {
            return res.status(401).json({ error: 'Token is missing' });
        }

        // Verify and decode token
        const decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);
        
        req.user_id = decoded.user_id;
        req.email = decoded.email;

        next();

    } catch (error) {
        if (error.name === 'TokenExpiredError') {
            return res.status(401).json({ error: 'Token has expired' });
        }
        if (error.name === 'JsonWebTokenError') {
            return res.status(401).json({ error: 'Invalid token' });
        }
        console.error('Auth middleware error:', error);
        return res.status(401).json({ error: 'Unauthorized' });
    }
}