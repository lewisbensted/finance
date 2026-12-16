package finance.utils;

import java.time.Instant;
import java.time.ZoneId;
import java.time.format.DateTimeFormatter;

public final class DateUtils {

    private DateUtils() {
    }

    public static String formatDate(Instant instant, ZoneId zone) {
        if (instant == null)
            return null;

        return DateTimeFormatter.ofPattern("dd/MM/yyyy HH:mm:ss")
                .withZone(zone)
                .format(instant);
    }
}