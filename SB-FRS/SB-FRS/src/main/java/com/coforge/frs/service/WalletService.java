package com.coforge.frs.service;

import java.util.List;

import com.coforge.frs.model.Wallet;

public interface WalletService {
    Wallet getWalletByUser(int userId);
    Wallet addMoney(int userId, int amount);
    List<Wallet> getAllWallets();
    Wallet getWalletById(int id);
    Wallet updateWallet(int id, Wallet wallet);
    void deleteWallet(int id);
}
