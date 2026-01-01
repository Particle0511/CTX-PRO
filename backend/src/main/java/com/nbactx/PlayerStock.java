package com.nbactx;

import java.math.BigDecimal;
import java.math.RoundingMode;
import com.fasterxml.jackson.annotation.JsonProperty;

public class PlayerStock {

    private int id;
    private String name;
    private String team;
    private BigDecimal price;
    private BigDecimal dividendYield;
    private double efficiencyRating;

    
    public PlayerStock() {}

    
    public PlayerStock(int id, String name, String team, double initialPrice) {
        this.id = id;
        this.name = name;
        this.team = team;
        this.efficiencyRating = 15.0;
        this.price = BigDecimal.valueOf(initialPrice).setScale(2, RoundingMode.HALF_UP);
        this.dividendYield = BigDecimal.ZERO.setScale(2, RoundingMode.HALF_UP);
    }

   
    public int getId() { return id; }
    public String getName() { return name; }
    public String getTeam() { return team; }
    public BigDecimal getPrice() { return price; }
    public double getEfficiencyRating() { return efficiencyRating; }

    @JsonProperty("imageUrl")
    public String getImageUrl() {
        return "https://cdn.nba.com/headshots/nba/latest/1040x760/" + this.id + ".png";
    }

   
    public void updatePrice(BigDecimal newPrice) {
        if (newPrice.compareTo(BigDecimal.ZERO) < 0) return;
        this.price = newPrice.setScale(2, RoundingMode.HALF_UP);
    }
}