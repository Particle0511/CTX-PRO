import time
import requests
import json
from nba_api.stats.endpoints import leaguedashplayerstats


API_URL = "http://localhost:7070/api"

print("------------------------------------------------")
print("   CTX MARKET SCALER (TOP 50 PLAYERS)           ")
print("------------------------------------------------")

def sync_market():
    print("1. Contacting NBA.com for League Leaders...")
    
    try:
        
        stats = leaguedashplayerstats.LeagueDashPlayerStats(per_mode_detailed='PerGame', season='2024-25')
        df = stats.get_data_frames()[0]

        
        top_players = df.sort_values(by='PTS', ascending=False).head(50)
        
        market_payload = []
        
        print(f"2. Processing {len(top_players)} players...")
        
        for index, row in top_players.iterrows():
           
            efficiency_score = (row['PTS'] + row['REB'] + row['AST']) - row['TOV']
            price = round(efficiency_score, 2)
            
            player = {
                "id": int(row['PLAYER_ID']),
                "name": row['PLAYER_NAME'],
                "team": row['TEAM_ABBREVIATION'],
                "price": price,
                "efficiencyRating": float(row['PLUS_MINUS'])
            }
            market_payload.append(player)

        
        print("3. Uploading roster to Java Backend...")
        headers = {'Content-Type': 'application/json'}
        response = requests.post(f"{API_URL}/seed", data=json.dumps(market_payload), headers=headers)
        
        if response.status_code == 201:
            print("SUCCESS: Market is now populated with Top 50 NBA Players!")
        else:
            print(f"Failed to seed market: {response.text}")

    except Exception as e:
        print(f"CRITICAL ERROR: {e}")

if __name__ == "__main__":
    sync_market()