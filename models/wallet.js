
const { wallets } = require('../module/wallet.js');


// Static method to create wallet
export const createWallet = async function(balance, full_name) {
    try {
        // Create new wallet entry
        const newWallet = new wallets({
            balance: balance,
            full_name: full_name.trim(),
            created_at: new Date(),
            updated_at: new Date(),
            is_deleted: false,
            deleted_at: null
        });

        // Save to database
        await newWallet.save();

        return newWallet;

    } catch (error) {
        console.error('Create wallet error:', error);
        return error;
    }
}


export const getWalletById = async function(wallet_id) {
    try {
        const wallet = await wallets.findOne({ wallet_id: wallet_id, is_deleted: false });
        if (!wallet) {
            throw new Error('Wallet not found');
        }
        return wallet;
    } catch (error) {
        console.error('Get wallet error:', error);
        return error;
    }
}

export const updateWalletBalance = async function(wallet_id, newBalance) {
    try {
        const wallet = await wallets.updateOne(
            { wallet_id: wallet_id, is_deleted: false },
            { $set: { balance: newBalance, updated_at: new Date() } }
        );
        return wallet;
    }
    catch (error) {
        console.error('Update wallet balance error:', error);
        return error;
    }
}