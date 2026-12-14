package finance.services;

import finance.dtos.HoldingDTO;
import finance.dtos.HoldingPageDTO;
import finance.entities.Holding;
import finance.entities.HoldingId;
import finance.exceptions.NotFoundException;
import finance.repositories.HoldingRepository;
import finance.repositories.UserRepository;

import java.util.List;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

@Service
public class HoldingService {

    private final HoldingRepository holdingRepository;
    private final UserRepository userRepository;

    public HoldingService(HoldingRepository holdingRepository,
            UserRepository userRepository) {
        this.holdingRepository = holdingRepository;
        this.userRepository = userRepository;
    }

    public HoldingDTO fetchHolding(Long userId, String symbol) {
        userRepository.findById(userId)
                .orElseThrow(() -> new NotFoundException("User not found"));
        Holding holding = holdingRepository.findByIdUserIdAndIdSymbol(userId, symbol)
                .orElseThrow(() -> new NotFoundException("Holding not found"));
        return holding.toDTO();
    }

    public HoldingPageDTO fetchHoldings(Long userId, Integer limit, String cursorId) {
        if (limit == null || limit < 1 || limit > 100) {
            throw new IllegalArgumentException("Invalid page size");
        }
        userRepository.findById(userId)
                .orElseThrow(() -> new NotFoundException("User not found"));

        Pageable pageable = PageRequest.of(0, limit + 1);

        List<Holding> results = cursorId == null
                ? holdingRepository
                        .findByUser_IdOrderByIdSymbolAsc(userId, pageable)
                : holdingRepository
                        .findByUser_IdAndIdSymbolGreaterThanOrderByIdSymbolAsc(
                                userId, cursorId, pageable);

        boolean hasNext = results.size() > limit;
        List<HoldingDTO> holdings = results.stream()
                .limit(limit)
                .map(Holding::toDTO)
                .toList();

        String nextCursor = hasNext
                ? results.get(limit - 1).getId().getSymbol()
                : null;

        return new HoldingPageDTO(holdings, nextCursor, hasNext);
    }
}
