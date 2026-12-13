package finance.repositories;

import finance.entities.Transaction;

import java.util.List;

import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

public interface TransactionRepository extends JpaRepository<Transaction, Long> {
    List<Transaction> findByUser_IdOrderByIdDesc(
            Long userId,
            Pageable pageable);

    List<Transaction> findByUser_IdAndIdLessThanOrderByIdDesc(
            Long userId,
            Long cursorId,
            Pageable pageable);
}
