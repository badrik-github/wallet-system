/**
Project: PU-buddy apis 
version : v0.1
author : @badrik-github , @jimishio
desc : User controller
*/

const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { v4: uuidv4 } = require('uuid');
const { users } = require('../module/user');

// Validation functions
const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};

const validatePassword = (password) => {
    // At least 8 chars, 1 uppercase, 1 lowercase, 1 number
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
    return passwordRegex.test(password);
};

// Create User
exports.createUser = async (req, res) => {
    try {
        const { email, first_name, last_name, password } = req.body;

        // Validate input
        if (!email || !first_name || !last_name || !password) {
            return res.status(400).json({ error: 'Email, first name, last name, and password are required' });
        }

        // Validate email format
        if (!validateEmail(email)) {
            return res.status(400).json({ error: 'Invalid email format' });
        }

        // Validate password strength
        if (!validatePassword(password)) {
            return res.status(400).json({ 
                error: 'Password must be at least 8 characters with 1 uppercase, 1 lowercase, and 1 number' 
            });
        }

        // Validate name length
        if (first_name.trim().length < 2 || last_name.trim().length < 2) {
            return res.status(400).json({ error: 'First name and last name must be at least 2 characters' });
        }

        // Check if user already exists
        const existingUser = await users.findOne({ email: email.toLowerCase() });
        if (existingUser) {
            return res.status(409).json({ error: 'User already exists' });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create new user
        const newUser = new users({
            uuid: uuidv4(),
            email: email.toLowerCase(),
            first_name: first_name.trim(),
            last_name: last_name.trim(),
            password: hashedPassword,
            created_at: new Date(),
            updated_at: new Date(),
            is_deleted: false,
            deleted_at: null
        });

        // Save to database
        await newUser.save();

        return res.status(201).json({ 
            message: 'User created successfully',
            user: {
                uuid: newUser.uuid,
                email: newUser.email,
                first_name: newUser.first_name,
                last_name: newUser.last_name
            }
        });

    } catch (error) {
        console.error('Create user error:', error);
        return res.status(500).json({ error: 'Internal server error' });
    }
}

// Login User
exports.loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Validate input
        if (!email || !password) {
            return res.status(400).json({ error: 'Email and password are required' });
        }

        // Find user by email (case-insensitive)
        const user = await users.findOne({ email: email.toLowerCase() });
        if (!user) {
            return res.status(401).json({ error: 'Invalid email or password' });
        }

        // Compare password
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(401).json({ error: 'Invalid email or password' });
        }

        // Generate JWT token
        const token = jwt.sign(
            { user_id: user._id, email: user.email },
            process.env.ACCESS_TOKEN_SECRET,
            { expiresIn: '7d' }
        );

        return res.status(200).json({
            message: 'Login successful',
            token,
            user: {
                uuid: user.uuid,
                email: user.email,
                first_name: user.first_name,
                last_name: user.last_name
            }
        });

    } catch (error) {
        console.error('Login error:', error);
        return res.status(500).json({ error: 'Internal server error' });
    }
}

// Get User
exports.getUser = async (req, res) => {
    try {
        const { user_id } = req.params;

        // Validate user_id
        if (!user_id) {
            return res.status(400).json({ error: 'User ID is required' });
        }

        // Find user by UUID
        const user = await users.findOne({ uuid: user_id });
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        return res.status(200).json({
            message: 'User fetched successfully',
            user: {
                uuid: user.uuid,
                email: user.email,
                first_name: user.first_name,
                last_name: user.last_name
            }
        });

    } catch (error) {
        console.error('Get user error:', error);
        return res.status(500).json({ error: 'Internal server error' });
    }
}
