package finance.controllers;

import finance.dtos.HoldingDTO;
import finance.dtos.HoldingPageDTO;
import finance.exceptions.AuthenticationException;
import finance.services.HoldingService;
import finance.session.SessionUser;
import jakarta.servlet.http.HttpSession;
import jakarta.validation.constraints.NotBlank;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;
import static finance.controllers.ControllerUtils.authenticateUser;
import static finance.controllers.ControllerUtils.checkRequestAllowed;

@Controller
@Validated
public class HoldingController {
    HoldingService holdingService;
    private final RateLimiter rateLimiter;

    HoldingController(HoldingService holdingService, @Qualifier("tradeRateLimiter") RateLimiter rateLimiter) {
        this.holdingService = holdingService;
        this.rateLimiter = rateLimiter;
    }

    @GetMapping(value = "/api/holdings")
    ResponseEntity<HoldingPageDTO> fetchHoldings(HttpSession session,
            @RequestParam(required = false) String cursorId,
                                                 @RequestParam(defaultValue = "5") int size) {
        SessionUser sessionUser = authenticateUser(session);
        checkRequestAllowed(rateLimiter, String.valueOf(sessionUser.id()));

        HoldingPageDTO page = holdingService.fetchHoldings(sessionUser.id(), size, cursorId);
        return ResponseEntity.ok().body(page);
    }

    @GetMapping(value = "/api/holding")
    ResponseEntity<HoldingDTO> fetchHolding(HttpSession session, @RequestParam @NotBlank String symbol) {
        SessionUser sessionUser = authenticateUser(session);
        checkRequestAllowed(rateLimiter, String.valueOf(sessionUser.id()));

        HoldingDTO holding = holdingService.fetchHolding(sessionUser.id(), symbol);
        return ResponseEntity.ok().body(holding);
    }

    @GetMapping("/portfolio")
    public String getPortfolioPage(HttpSession session, Model model) {
        SessionUser sessionUser;

        try {
            sessionUser = authenticateUser(session);
        } catch (AuthenticationException e) {
            return "redirect:/search";
        }
        HoldingPageDTO page = holdingService.fetchHoldings(sessionUser.id(), 10, null);

        model.addAttribute("holdings", page.holdings());
        model.addAttribute("hasNext", page.hasNext());
        model.addAttribute("nextCursor", page.nextCursor());
        return "portfolio";
    }
}
