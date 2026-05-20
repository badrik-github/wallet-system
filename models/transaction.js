const { transactions } = require('../module/transaction.js');
const { v4: uuidv4 } = require('uuid');

exports.createTransaction = async ({ wallet_id, amount, description, transaction_type }) => {
  try {
    // Validate transaction_type
    if (!['CREDIT', 'DEBIT'].includes(transaction_type)) {
      throw new Error('Invalid transaction_type. Must be CREDIT or DEBIT');
    }

    // Create new transaction
    const newTransaction = new transactions({
      transaction_id: uuidv4(),
      wallet_id,
      amount,
      description,
      transaction_type,
      created_at: new Date()
    });

    // Save to database
    await newTransaction.save();

    return newTransaction;
  } catch (error) {
    console.error('Create transaction error:', error);
    throw error;
  }
};


exports.getTransactions = async (wallet_id, skip, limit) => {
  try {
    const result = await transactions.find({ wallet_id })
    .select('-_id -__v') // Exclude _id and __v fields
      .skip(skip)
      .limit(limit)
      .sort({ created_at: -1 });

    return result;
  } catch (error) {
    console.error('Get transactions error:', error);
    throw error;
  }
};