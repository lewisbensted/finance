package finance.entities;

import finance.dtos.TransactionDTO;
import finance.utils.DateUtils;
import jakarta.persistence.*;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.PositiveOrZero;
import org.hibernate.annotations.Check;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.Immutable;

import java.math.BigDecimal;
import java.time.Instant;
import java.time.ZoneId;

@Entity
@Immutable
@Table(name = "transactions")
public class Transaction {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false, updatable = false)
    @NotNull
    private User user;

    @Column(nullable = false, updatable = false)
    @NotNull
    private String symbol;

    @NotNull
    @Column(name = "company_name", nullable = false, updatable = false)
    private String companyName;

    @Positive
    @NotNull
    @Column(nullable = false, updatable = false)
    @Check(constraints = "shares > 0")
    private Long shares;

    @PositiveOrZero
    @NotNull
    @Column(nullable = false, updatable = false)
    @Check(constraints = "price >= 0")
    private BigDecimal price;

    @NotNull
    @Enumerated(EnumType.STRING)
    @Column(name = "transaction_type", nullable = false, updatable = false)
    private TransactionType transactionType;

    @CreationTimestamp
    @NotNull
    @Column(nullable = false, updatable = false)
    private Instant createdAt;

    protected Transaction() {
    }

    public Transaction(User user, String symbol, String companyName, Long shares, BigDecimal price,
            TransactionType transactionType, Instant createdAt) {
        this.user = user;
        this.symbol = symbol;
        this.companyName = companyName;
        this.shares = shares;
        this.price = price;
        this.transactionType = transactionType;
        this.createdAt = createdAt;
    }

    public Transaction(User user, String symbol, String companyName, Long shares, BigDecimal price,
            TransactionType transactionType) {
        this(user, symbol, companyName, shares, price, transactionType, Instant.now());
    }

    public TransactionDTO toDTO() {
        return new TransactionDTO(
                this.symbol,
                this.companyName,
                this.shares,
                this.price,
                this.transactionType,
                DateUtils.formatDate(this.createdAt, ZoneId.of("Europe/London")));
    }

    public Long getId() {
        return this.id;
    }
    public void setId(Long id) {
        this.id = id;
    }
}
