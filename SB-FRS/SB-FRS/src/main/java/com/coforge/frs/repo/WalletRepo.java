package com.coforge.frs.repo;

import org.springframework.data.jpa.repository.JpaRepository;
import com.coforge.frs.model.Wallet;

public interface WalletRepo extends JpaRepository<Wallet, Integer> {

    Wallet findByUser_UserId(int userId);

}
