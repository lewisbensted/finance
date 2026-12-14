package finance.repositories;

import finance.entities.Holding;
import finance.entities.HoldingId;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface HoldingRepository extends JpaRepository<Holding, HoldingId> {
    Optional<Holding> findByIdUserIdAndIdSymbol(Long userId, String symbol);

    List<Holding> findByUser_IdOrderByIdSymbolAsc(
            Long userId,
            Pageable pageable);

    List<Holding> findByUser_IdAndIdSymbolGreaterThanOrderByIdSymbolAsc(
            Long userId,
            String cursorId,
            Pageable pageable);
}
