package com.nbactx;

import io.javalin.Javalin;
import io.javalin.http.staticfiles.Location;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import java.util.Map;

public class App {
    
    private static final Logger logger = LoggerFactory.getLogger(App.class);
    
    
    private static final Portfolio userPortfolio = new Portfolio();

    public static void main(String[] args) {
       
        OrderBook.initMarket();

        Javalin app = Javalin.create(config -> {
            config.staticFiles.add(staticFiles -> {
                staticFiles.hostedPath = "/";
                staticFiles.directory = "../frontend";
                staticFiles.location = Location.EXTERNAL;
            });
            config.bundledPlugins.enableCors(cors -> {
                cors.addRule(it -> it.anyHost());
            });
        }).start(7070);

       

        
        app.post("/api/seed", ctx -> {
            try {
                PlayerStock[] newPlayers = ctx.bodyAsClass(PlayerStock[].class);
                for (PlayerStock p : newPlayers) {
                    OrderBook.addPlayer(p.getId(), p.getName(), p.getTeam(), p.getPrice().doubleValue());
                }
                logger.info("Market seeded with " + newPlayers.length + " players.");
                ctx.status(201).result("Market Populated");
            } catch (Exception e) {
                ctx.status(500).result("Error: " + e.getMessage());
            }
        });

      
        app.get("/api/market", ctx -> {
            ctx.json(OrderBook.getAllStocks());
        });
        
       
        app.get("/api/portfolio", ctx -> {
            ctx.json(Map.of(
                "balance", userPortfolio.getBalance(),
                "holdings", userPortfolio.getHoldings()
            ));
        });

        
        app.post("/api/buy/{id}", ctx -> {
            int id = Integer.parseInt(ctx.pathParam("id"));
           
            PlayerStock stock = OrderBook.getStock(id); 
            
            if (stock != null) {
                boolean success = userPortfolio.buy(id, stock.getPrice());
                if (success) {
                    OrderBook.executeBuy(id); 
                    ctx.json(stock);
                } else {
                    ctx.status(400).result("Insufficient Funds");
                }
            } else {
                ctx.status(404).result("Player not found");
            }
        });

        
        app.post("/api/sell/{id}", ctx -> {
            int id = Integer.parseInt(ctx.pathParam("id"));
            PlayerStock stock = OrderBook.getStock(id);
            
            if (stock != null) {
                boolean success = userPortfolio.sell(id, stock.getPrice());
                if (success) {
                    OrderBook.executeSell(id); 
                    ctx.json(stock);
                } else {
                    ctx.status(400).result("You don't own this stock");
                }
            } else {
                ctx.status(404).result("Player not found");
            }
        });

        logger.info("CTX SERVER READY ON PORT 7070");
    }
}