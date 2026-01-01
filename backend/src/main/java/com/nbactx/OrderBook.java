package com.nbactx;

import java.math.BigDecimal;
import java.util.Collection;
import java.util.concurrent.ConcurrentHashMap;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

public class OrderBook {

    private static final Logger logger = LoggerFactory.getLogger(OrderBook.class);
    private static final ConcurrentHashMap<Integer, PlayerStock> market = new ConcurrentHashMap<>();

    public static void initMarket() {
        logger.info("Initializing CTX Market Engine...");
        addPlayer(2544, "LeBron James", "LAL", 48.50);
    }

    public static void addPlayer(int id, String name, String team, double price) {
        if (!market.containsKey(id)) {
            market.put(id, new PlayerStock(id, name, team, price));
        }
    }

   
    public static PlayerStock getStock(int id) {
        return market.get(id);
    }

    public static Collection<PlayerStock> getAllStocks() {
        return market.values();
    }

    

    public static synchronized PlayerStock executeBuy(int id) {
        PlayerStock stock = market.get(id);
        if (stock == null) return null;
        stock.updatePrice(stock.getPrice().multiply(BigDecimal.valueOf(1.005)));
        return stock;
    }

    public static synchronized PlayerStock executeSell(int id) {
        PlayerStock stock = market.get(id);
        if (stock == null) return null;
        stock.updatePrice(stock.getPrice().multiply(BigDecimal.valueOf(0.995)));
        return stock;
    }
}