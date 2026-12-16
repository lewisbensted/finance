package finance.dtos;

import java.util.List;

public record PageResponse<T>(
        List<T> content,
        Long nextCursor,
        boolean hasNext) {
}