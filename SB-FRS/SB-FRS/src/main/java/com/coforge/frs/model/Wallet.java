package com.coforge.frs.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;

@Entity
@Table(name = "tbl_wallets")
public class Wallet {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "wallet_id")
    private int walletId;

    @NotNull
    @OneToOne
    @JoinColumn(name = "user_id")
    private User user;

    @Min(0)
    @Column(name = "balance")
    private int balance;

    public Wallet() {
    }

    public Wallet(int walletId, User user, int balance) {
        this.walletId = walletId;
        this.user = user;
        this.balance = balance;
    }

    public int getWalletId() {
        return walletId;
    }

    public void setWalletId(int walletId) {
        this.walletId = walletId;
    }

    public User getUser() {
        return user;
    }

    public void setUser(User user) {
        this.user = user;
    }

    public int getBalance() {
        return balance;
    }

    public void setBalance(int balance) {
        this.balance = balance;
    }

    @Override
    public String toString() {
        return "Wallet [walletId=" + walletId + ", user=" + user + ", balance=" + balance + "]";
    }
}