package finance.dtos;

import java.util.List;

public record TransactionPageDTO(List<TransactionDTO> transactions, Long nextCursor, boolean hasNext) {
}
