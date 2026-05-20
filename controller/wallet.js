/**
Project: PU-buddy apis 
version : v0.1
author : @badrik-github , @jimishio
desc : Wallet controller
*/

const {createWallet, getWalletById} = require('../models/wallet.js');

// Create Wallet
exports.createWallet = async (req, res) => {
    
    try {
        const { balance = null, full_name } = req.body;

        // Validate input
        if (balance == null || !full_name) {
            return res.status(400).json({ error: 'Balance and full name are required' });
        }

        // Validate balance is a number
        const balanceNum = parseFloat(balance);
        if (isNaN(balanceNum)) {
            return res.status(400).json({ error: 'Balance must be a valid number' });
        }

        // Validate name length
        if (full_name.trim().length < 2) {
            return res.status(400).json({ error: 'Full name must be at least 2 characters' });
        }

        // Validate balance is not negative
        if (balanceNum < 0) {
            return res.status(400).json({ error: 'Balance cannot be negative' });
        }

        // Round balance to 4 decimals
        const precisedBalance = Math.round(balanceNum * 10000) / 10000;

        // Create new wallet entry
        const newWallet = await createWallet(precisedBalance, full_name.trim());


        return res.status(201).json({
            message: 'Wallet created successfully',
            wallet: {
                id: newWallet.wallet_id,
                balance: newWallet.balance.toFixed(4),
                full_name: newWallet.full_name,
                created_at: newWallet.created_at
            }
        });

    } catch (error) {
        console.error('Create wallet error:', error);

        return res.status(500).json({ error: 'Internal server error' });
    }
}

exports.getWallet = async (req, res) => {
    try {
        const { wallet_id } = req.params;
        // Validate wallet_id        
        if (!wallet_id) {
            return res.status(400).json({ error: 'Wallet ID is required' });
        }

        // Fetch wallet from database
        const wallet = await getWalletById(wallet_id);

        if (!wallet) {
            return res.status(404).json({ error: 'Wallet not found' });
        }

        return res.status(200).json({
            wallet: {   
                id: wallet.wallet_id,
                balance: wallet.balance.toFixed(4),
                full_name: wallet.full_name,
                created_at: wallet.created_at
            }
        });
        
    } catch (error) {
        console.error('Get wallet error:', error);
        return res.status(500).json({ error: 'Internal server error' });
    }
}