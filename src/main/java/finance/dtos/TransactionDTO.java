package finance.dtos;

import finance.entities.TransactionType;
import java.math.BigDecimal;

public record TransactionDTO(String symbol, String companyName, Long shares, BigDecimal price,
        TransactionType transactionType, String createdAt) {
    public TransactionDTO {
        price = price == null ? null : price.stripTrailingZeros();
    }
}
