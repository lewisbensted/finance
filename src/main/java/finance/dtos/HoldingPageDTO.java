package finance.dtos;

import java.util.List;

public record HoldingPageDTO(List<HoldingDTO> holdings, String nextCursor, boolean hasNext) {
}
