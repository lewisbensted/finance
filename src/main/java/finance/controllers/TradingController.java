package finance.controllers;

import finance.dtos.*;
import finance.exceptions.AuthenticationException;
import finance.services.TradingService;
import finance.session.SessionUser;
import jakarta.servlet.http.HttpSession;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.*;
import org.springframework.ui.Model;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import static finance.controllers.ControllerUtils.authenticateUser;
import static finance.controllers.ControllerUtils.checkRequestAllowed;
import static finance.dtos.ErrorCode.OPERATION_FAILED;
import static finance.dtos.ErrorCode.OPERATION_PARTIALLY_FAILED;
import static finance.entities.TransactionType.BUY;
import static finance.entities.TransactionType.SELL;

@Controller
public class TradingController {
        private final TradingService transactionService;
        private final RateLimiter rateLimiter;

        TradingController(TradingService transactionService, @Qualifier("tradeRateLimiter") RateLimiter rateLimiter) {
                this.transactionService = transactionService;
                this.rateLimiter = rateLimiter;
        }

        @PostMapping(value = "/api/buy")
        ResponseEntity<ApiResponse<TransactionResponseDTO>> buyStocks(HttpSession session,
                        @RequestBody List<TransactionRequestDTO> transactions) {
                SessionUser sessionUser = authenticateUser(session);
                checkRequestAllowed(rateLimiter, String.valueOf(sessionUser.id()));

                Map<String, ItemErrorDTO> errorFields = new HashMap<>();
                Map<String, Long> successful = new HashMap<>();
                TransactionExecutionResult transactionResults = transactionService.executeTransactions(sessionUser.id(),
                                BUY,
                                transactions);

                for (TransactionResultDTO transactionResult : transactionResults.transactions()) {
                        String symbol = transactionResult.transaction().symbol();
                        if (transactionResult.error() != null)
                                errorFields.put(symbol, transactionResult.error());
                        else
                                successful.put(symbol, transactionResult.transaction().quantity());
                }

                boolean allFailed = successful.isEmpty();
                return ResponseEntity.status(allFailed ? HttpStatus.UNPROCESSABLE_ENTITY : HttpStatus.OK)
                                .body(new ApiResponse<>(
                                                new TransactionResponseDTO(successful, transactionResults.balance()),
                                                errorFields.isEmpty()
                                                                ? null
                                                                : new ErrorDTO(allFailed ? OPERATION_FAILED
                                                                                : OPERATION_PARTIALLY_FAILED,
                                                                                String.format("Failed to execute %s transactions",
                                                                                                allFailed ? "all"
                                                                                                                : "some"),
                                                                                errorFields)));

        }

        @PostMapping(value = "/api/sell")
        ResponseEntity<ApiResponse<TransactionResponseDTO>> sellStocks(HttpSession session,
                        @RequestBody List<TransactionRequestDTO> transactions) {
                SessionUser sessionUser = authenticateUser(session);
                checkRequestAllowed(rateLimiter, String.valueOf(sessionUser.id()));

                Map<String, ItemErrorDTO> errorFields = new HashMap<>();
                Map<String, Long> successful = new HashMap<>();
                TransactionExecutionResult transactionResults = transactionService.executeTransactions(sessionUser.id(),
                                SELL,
                                transactions);

                for (TransactionResultDTO transactionResult : transactionResults.transactions()) {
                        String symbol = transactionResult.transaction().symbol();
                        if (transactionResult.error() != null)
                                errorFields.put(transactionResult.transaction().symbol(), transactionResult.error());
                        else
                                successful.put(symbol, transactionResult.transaction().quantity());
                }

                boolean allFailed = successful.isEmpty();
                return ResponseEntity.status(allFailed ? HttpStatus.UNPROCESSABLE_ENTITY : HttpStatus.OK)
                                .body(new ApiResponse<>(
                                                new TransactionResponseDTO(successful, transactionResults.balance()),
                                                errorFields.isEmpty() ? null
                                                                : new ErrorDTO(allFailed ? OPERATION_FAILED
                                                                                : OPERATION_PARTIALLY_FAILED,
                                                                                String.format("Failed to execute %s transactions",
                                                                                                allFailed ? "all"
                                                                                                                : "some"),
                                                                                errorFields)));
        }

        @GetMapping(value = "/api/transactions")
        ResponseEntity<PageResponse<TransactionDTO>> fetchTransactions(HttpSession session,
                        @PageableDefault(size = 5) Pageable pageable,
                        @RequestParam(defaultValue = "DESC") Sort.Direction direction) {
                SessionUser sessionUser = authenticateUser(session);
                checkRequestAllowed(rateLimiter, String.valueOf(sessionUser.id()));

                Pageable safePageable = PageRequest.of(
                                pageable.getPageNumber(),
                                pageable.getPageSize(),
                                Sort.by(Sort.Direction.DESC, "createdAt"));

                Page<TransactionDTO> transactions = transactionService.fetchTransactions(sessionUser.id(),
                                safePageable);
                return ResponseEntity.ok().body(PageResponse.from(transactions));
        }

        @GetMapping("/transactions")
        public String getTransactionPage(HttpSession session, Model model) {
                SessionUser sessionUser;

                try {
                        sessionUser = authenticateUser(session);
                } catch (AuthenticationException e) {
                        return "redirect:/search";
                }

                Page<TransactionDTO> transactions = transactionService.fetchTransactions(sessionUser.id(),
                                PageRequest.of(0, 10, Sort.by(Sort.Direction.DESC, "createdAt")));

                model.addAttribute("transactions", transactions);
                return "transactions";
        }
}
