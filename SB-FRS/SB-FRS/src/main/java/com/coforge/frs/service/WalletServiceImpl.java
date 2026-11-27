package com.coforge.frs.service;

import java.time.LocalDateTime;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.coforge.frs.model.Transaction;
import com.coforge.frs.model.User;
import com.coforge.frs.model.Wallet;
import com.coforge.frs.repo.TransactionRepo;
import com.coforge.frs.repo.UserRepo;
import com.coforge.frs.repo.WalletRepo;

@Service
public class WalletServiceImpl implements WalletService {

    private WalletRepo walletRepo;
    private TransactionRepo transactionRepo;
    private UserRepo userRepo;

    @Autowired
    public WalletServiceImpl(WalletRepo walletRepo, TransactionRepo transactionRepo, UserRepo userRepo) {
        this.walletRepo = walletRepo;
        this.transactionRepo = transactionRepo;
        this.userRepo = userRepo;
    }

    @Override
    public Wallet getWalletByUser(int userId) {
        Wallet wallet = walletRepo.findByUser_UserId(userId);
        if (wallet == null) {
            java.util.Optional<User> userOpt = userRepo.findById(userId);
            if (userOpt.isEmpty()) {
                throw new com.coforge.frs.exception.ResourceNotFoundException("User not found");
            }
            User user = userOpt.get();
            wallet = new Wallet();
            wallet.setUser(user);
            wallet.setBalance(0);
            wallet = walletRepo.save(wallet);
        }
        return wallet;
    }

    @Override
    public Wallet addMoney(int userId, int amount) {
        Wallet wallet = getWalletByUser(userId);
        wallet.setBalance(wallet.getBalance() + amount);
        wallet = walletRepo.save(wallet);

        Transaction transaction = new Transaction();
        transaction.setWallet(wallet);
        transaction.setAmount(amount);
        transaction.setTransactionType("Credit");
        transaction.setTransactionDate(LocalDateTime.now());
        transactionRepo.save(transaction);

        return wallet;
    }

    @Override
    public List<Wallet> getAllWallets() {
        return walletRepo.findAll();
    }

    @Override
    public Wallet getWalletById(int id) {
        java.util.Optional<Wallet> walletOpt = walletRepo.findById(id);
        if (walletOpt.isEmpty()) {
            throw new com.coforge.frs.exception.ResourceNotFoundException("Wallet not found");
        }
        return walletOpt.get();
    }

    @Override
    public Wallet updateWallet(int id, Wallet wallet) {
        Wallet existingWallet = getWalletById(id);
        existingWallet.setBalance(wallet.getBalance());
        return walletRepo.save(existingWallet);
    }

    @Override
    public void deleteWallet(int id) {
        Wallet wallet = getWalletById(id);
        walletRepo.delete(wallet);
    }
}
