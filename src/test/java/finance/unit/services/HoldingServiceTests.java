package finance.unit.services;

import finance.dtos.HoldingDTO;
import finance.dtos.HoldingPageDTO;
import finance.entities.Holding;
import finance.entities.User;
import finance.exceptions.NotFoundException;
import finance.repositories.HoldingRepository;
import finance.repositories.UserRepository;
import finance.services.HoldingService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;

import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

import static finance.fixtures.HoldingFixtures.*;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;
import static org.mockito.Mockito.mock;

public class HoldingServiceTests {
    private UserRepository mockUserRepo;
    private HoldingRepository mockHoldingRepo;
    private HoldingService holdingService;
    private User testUser;

    @BeforeEach
    void setUp() {
        mockUserRepo = mock(UserRepository.class);
        mockHoldingRepo = mock(HoldingRepository.class);
        holdingService = new HoldingService(mockHoldingRepo, mockUserRepo);
        testUser = new User("testuser", "testuser@test.com", "test", "user", "test_hash", BigDecimal.valueOf(100));
    }

    @Nested
    class TestFetchHoldings {
        @Test
        void testUserNotFound() {
            when(mockUserRepo.findById(any())).thenReturn(Optional.empty());
            NotFoundException exception = assertThrows(NotFoundException.class, () -> holdingService.fetchHoldings(1L, 2, null));
            assertEquals("User not found", exception.getMessage());
            verifyNoInteractions(mockHoldingRepo);
        }

        @Test
        void testSuccess_NoCursorIdProvided() {
            when(mockUserRepo.findById(any())).thenReturn(Optional.of(testUser));
            when(mockHoldingRepo.findByUser_IdOrderByIdSymbolAsc(any(), any())).thenReturn(List.of(appleHolding(testUser, 40L), microsoftHolding(testUser, 50L)));
            HoldingPageDTO result = holdingService.fetchHoldings(1L, 2, null);

            assertEquals(2, result.holdings().size());
            assertEquals("AAPL", result.holdings().get(0).symbol());
            assertEquals("MSFT", result.holdings().get(1).symbol());
            assertEquals(false, result.hasNext());
            assertEquals(null, result.nextCursor());
        }

        @Test
        void testSuccess_CursorIdProvided() {
            when(mockUserRepo.findById(any())).thenReturn(Optional.of(testUser));
            when(mockHoldingRepo.findByUser_IdAndIdSymbolGreaterThanOrderByIdSymbolAsc(any(), any(), any())).thenReturn(List.of(appleHolding(testUser, 40L), microsoftHolding(testUser, 50L), oracleHolding(testUser, 20L)));
            HoldingPageDTO result = holdingService.fetchHoldings(1L, 2, "AAL");

            assertEquals(2, result.holdings().size());
            assertEquals("AAPL", result.holdings().get(0).symbol());
            assertEquals("MSFT", result.holdings().get(1).symbol());
            assertEquals(true, result.hasNext());
            assertEquals("MSFT", result.nextCursor());
        }
    }

    @Nested
    class TestFetchHolding {
        @Test
        void testUserNotFound() {
            when(mockUserRepo.findById(any())).thenReturn(Optional.empty());
            NotFoundException exception = assertThrows(NotFoundException.class, () -> holdingService.fetchHolding(1L, "AAPL"));
            assertEquals("User not found", exception.getMessage());
            verifyNoInteractions(mockHoldingRepo);
        }

        @Test
        void testSuccess() {
            Holding testHolding = appleHolding(testUser, 40L);

            when(mockUserRepo.findById(any())).thenReturn(Optional.of(testUser));
            when(mockHoldingRepo.findByIdUserIdAndIdSymbol(any(), any())).thenReturn(Optional.of(testHolding));
            HoldingDTO result = holdingService.fetchHolding(1L, "AAPL");

            assertEquals(testHolding.toDTO(), result);
        }

        @Test
        void testHoldingNotFound() {
            when(mockUserRepo.findById(any())).thenReturn(Optional.of(testUser));
            when(mockHoldingRepo.findByIdUserIdAndIdSymbol(any(), any())).thenReturn(Optional.empty());
            NotFoundException exception = assertThrows(
                    NotFoundException.class,
                    () -> holdingService.fetchHolding(1L, "AAPL")
            );
            assertEquals("Holding not found", exception.getMessage());
        }
    }
}
