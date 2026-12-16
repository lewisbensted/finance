package finance.unit.services;

import finance.dtos.StockDTO;
import finance.dtos.StockResultDTO;
import finance.services.StockService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.springframework.http.HttpMethod;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.client.HttpClientErrorException;
import org.springframework.web.client.HttpServerErrorException;
import org.springframework.web.client.RestTemplate;

import java.util.Map;

import static finance.fixtures.StockFixtures.*;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.ArgumentMatchers.isNull;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.when;


public class StockServiceTests {

    private StockService stockService;

    @BeforeEach
    void setUp() {
        RestTemplate mockRestTemplate = mock(RestTemplate.class);
        stockService = new StockService(mockRestTemplate);

        when(mockRestTemplate.exchange(anyString(), eq(HttpMethod.GET), isNull(), eq(StockDTO.class), eq("AAPL"))).thenReturn(ResponseEntity.ok(APPLE_STOCK));
        when(mockRestTemplate.exchange(anyString(), eq(HttpMethod.GET), isNull(), eq(StockDTO.class), eq("BANANA"))).thenThrow(new HttpClientErrorException(HttpStatus.BAD_REQUEST, "Bad Request"));
        when(mockRestTemplate.exchange(anyString(), eq(HttpMethod.GET), isNull(), eq(StockDTO.class), eq("MSFT"))).thenThrow(new HttpServerErrorException(HttpStatus.INTERNAL_SERVER_ERROR, "Server Error"));
        when(mockRestTemplate.exchange(anyString(), eq(HttpMethod.GET), isNull(), eq(StockDTO.class), eq("ORCL"))).thenThrow(new HttpClientErrorException(HttpStatus.UNAUTHORIZED, "Other Error"));
    }

    @Nested
    class FetchPriceTests {
        @Test
        void testSuccess() {
            assertEquals(APPLE_STOCK_RESULT, stockService.fetchPrice("AAPL"));
        }

        @Test
        void testBadReq() {
            assertEquals(BANANA_STOCK_RESULT, stockService.fetchPrice("BANANA"));
        }

        @Test
        void testServerError() {
            assertEquals(ERROR_STOCK_RESULT, stockService.fetchPrice("MSFT"));
        }

        @Test
        void testOtherError() {
            assertEquals(ERROR_STOCK_RESULT, stockService.fetchPrice("ORCL"));
        }
    }

    @Test
    void testFetchPrices() {
        Map<String, StockResultDTO> result = stockService.fetchPrices(new String[]{"AAPL ", "BANANA", "MSFT", "  "});
        assertEquals(3, result.size());
        assertTrue(result.containsKey("AAPL"));
        assertTrue(result.containsKey("BANANA"));
        assertTrue(result.containsKey("MSFT"));
    }
}
