package com.dylangroff.stocktracker.dto;

import java.util.List;

public record MarketMoversResponse(
    List<MarketMoverStock> topGainers,
    List<MarketMoverStock> topLosers,
    List<MarketMoverStock> mostActive
) {

}
