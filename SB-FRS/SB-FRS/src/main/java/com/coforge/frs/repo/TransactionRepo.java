package com.coforge.frs.repo;

import org.springframework.data.jpa.repository.JpaRepository;
import com.coforge.frs.model.Transaction;

public interface TransactionRepo extends JpaRepository<Transaction, Integer> {

}
