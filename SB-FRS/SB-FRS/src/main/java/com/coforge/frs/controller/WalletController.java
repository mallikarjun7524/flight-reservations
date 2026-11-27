package com.coforge.frs.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import com.coforge.frs.model.Wallet;
import com.coforge.frs.service.WalletService;
import org.springframework.web.bind.annotation.CrossOrigin;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api/v1/frs/wallet")
public class WalletController {

    private WalletService walletService;

    @Autowired
    public WalletController(WalletService walletService) {
        this.walletService = walletService;
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<?> getWallet(@PathVariable int userId) {
        Wallet wallet = walletService.getWalletByUser(userId);
        return new ResponseEntity<>(wallet, HttpStatus.OK);
    }

    @PutMapping("/user/{userId}/add")
    public ResponseEntity<?> addMoney(@PathVariable int userId, @RequestParam int amount) {
        walletService.addMoney(userId, amount);
        return new ResponseEntity<>("SUCCESS : Money added to wallet successfully.", HttpStatus.OK);
    }

    @GetMapping
    public ResponseEntity<?> getAllWallets() {
        return new ResponseEntity<>(walletService.getAllWallets(), HttpStatus.OK);
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getWalletById(@PathVariable int id) {
        return new ResponseEntity<>(walletService.getWalletById(id), HttpStatus.OK);
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> updateWallet(@PathVariable int id, @RequestBody Wallet wallet) {
        walletService.updateWallet(id, wallet);
        return new ResponseEntity<>("SUCCESS : Wallet updated successfully.", HttpStatus.OK);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteWallet(@PathVariable int id) {
        walletService.deleteWallet(id);
        return new ResponseEntity<>("SUCCESS : Wallet deleted successfully.", HttpStatus.OK);
    }
}
