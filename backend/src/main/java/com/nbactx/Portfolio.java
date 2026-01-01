package com.nbactx;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.concurrent.ConcurrentHashMap;

public class Portfolio {
    
    
    private BigDecimal balance = new BigDecimal("10000.00");
    
    
    private ConcurrentHashMap<Integer, Integer> holdings = new ConcurrentHashMap<>();

    
    public BigDecimal getBalance() {
        return balance;
    }

    public ConcurrentHashMap<Integer, Integer> getHoldings() {
        return holdings;
    }

    public int getSharesOwned(int playerId) {
        return holdings.getOrDefault(playerId, 0);
    }

    
    
    public synchronized boolean buy(int playerId, BigDecimal price) {
        
        if (balance.compareTo(price) < 0) {
            return false; 
        }

        
        balance = balance.subtract(price).setScale(2, RoundingMode.HALF_UP);

        
        holdings.put(playerId, getSharesOwned(playerId) + 1);
        
        return true; 
    }

    public synchronized boolean sell(int playerId, BigDecimal price) {
        
        int currentShares = getSharesOwned(playerId);
        if (currentShares <= 0) {
            return false; 
        }

        
        balance = balance.add(price).setScale(2, RoundingMode.HALF_UP);

        
        if (currentShares == 1) {
            holdings.remove(playerId);
        } else {
            holdings.put(playerId, currentShares - 1);
        }
        
        return true; 
    }
}