const {createTransaction, getTransactions} = require('../models/transaction.js');
const {getWalletById,updateWalletBalance} = require('../models/wallet.js');


exports.perfromTransaction = async (req, res) => {
  try {
    const { wallet_id } = req.query;
    const { amount, description } = req.body;

    // Validations
    if (!wallet_id) {
      return res.status(400).json({ error: "wallet_id is required" });
    }

    if (!amount) {
      return res.status(400).json({ error: "amount is required" });
    }

    let transactionType;

    if(amount > 0) 
        transactionType = 'CREDIT';
    else
        transactionType = 'DEBIT'; 

        // Check if wallet has sufficient balance for debit transaction
        const wallet = await getWalletById(wallet_id);    
    if(transactionType === 'DEBIT'){

        if (!wallet) {
            return res.status(404).json({ error: "Wallet not found" });
        }

        if (parseFloat(wallet.balance.toString()) < Math.abs(amount)) {
            return res.status(400).json({ error: "Insufficient balance for debit transaction" });
        }

    }

    //add a transaction into transaction table 
    const transactionResult = await createTransaction({
        wallet_id,
        amount,
        description,
        transaction_type: transactionType
    });


    // Update wallet balance
    const updatedBalance = transactionType === 'CREDIT'
        ? parseFloat(wallet.balance.toString()) + amount
        : parseFloat(wallet.balance.toString()) - Math.abs(amount);

    
    await updateWalletBalance(wallet_id, updatedBalance);

    if (!description || typeof description !== 'string') {
      return res.status(400).json({ error: "description is required and must be a string" });
    }

    // // Call model function
    // const result = await createTransaction({
    //   wallet_id,
    //   amount,
    //   description
    // });

    res.status(201).json({
      success: true,
      data: transactionResult
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

exports.getTransactions = async (req, res) => {
  try {
    const { walletId, skip = 0, limit = 10 } = req.query;

    // Validations
    if (!walletId) {
      return res.status(400).json({ error: "walletId is required" });
    }

    // Convert skip and limit to numbers
    const skipNum = Math.max(0, parseInt(skip));
    const limitNum = Math.max(1, parseInt(limit));

    if (isNaN(skipNum) || isNaN(limitNum)) {
      return res.status(400).json({ error: "skip and limit must be valid numbers" });
    }

    // Fetch transactions with pagination
    const transactions = await getTransactions(walletId, skipNum, limitNum);

    res.status(200).json({
      success: true,
      data: transactions
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};