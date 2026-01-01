const API_URL = "http://localhost:7070/api";
const grid = document.getElementById('market-grid');
let userHoldings = {}; 
let marketState = {}; 

const currentUser = localStorage.getItem('ctx_user') || "GUEST";
if(document.getElementById('current-user')) document.getElementById('current-user').innerText = currentUser;


function simulateFluctuation(basePrice) {
   
    if (Math.random() > 0.4) {
        const change = 1 + ((Math.random() * 0.04) - 0.02); 
        return basePrice * change;
    }
    return basePrice;
}

async function loadData() {
    await loadPortfolio();
    await loadMarket();   
}

async function loadPortfolio() {
    try {
        const res = await fetch(`${API_URL}/portfolio`);
        const data = await res.json();
        const balanceDisplay = document.getElementById("wallet-balance");
        if(balanceDisplay) balanceDisplay.innerText = `$${data.balance.toFixed(2)}`;
        userHoldings = data.holdings;
    } catch (e) { console.error(e); }
}

async function loadMarket() {
    try {
        const response = await fetch(`${API_URL}/market`);
        const players = await response.json();
        
        
        if (Object.keys(marketState).length === 0) {
            players.forEach(p => {
                marketState[p.id] = {
                    open: p.price,
                    current: p.price
                };
            });
        }

        
        players.forEach(p => {
            if(marketState[p.id]) {
                marketState[p.id].current = simulateFluctuation(marketState[p.id].current);
            }
        });

        updateGrid(players);
    } catch (error) { console.error(error); }
}

function updateGrid(players) {
    if (grid.children.length > 0 && grid.children[0].innerText.includes("Connecting")) grid.innerHTML = '';

    players.forEach(player => {
        const state = marketState[player.id] || { open: player.price, current: player.price };
        
        
        const diff = state.current - state.open;
        const pct = ((diff / state.open) * 100).toFixed(2);
        
        let colorClass = "text-gray-500";
        let sign = "";
        if (diff > 0) { colorClass = "text-green"; sign = "+"; }
        if (diff < 0) { colorClass = "text-red"; sign = ""; }

        const cardId = `card-${player.id}`;
        let card = document.getElementById(cardId);
        const ownedCount = userHoldings[player.id] || 0;

        if (!card) {
            card = document.createElement('div');
            card.id = cardId;
            card.className = "card-zone p-6 flex flex-col justify-between min-h-[300px]";
            
            card.innerHTML = `
                <div class="flex items-start justify-between">
                    <div class="relative">
                        <img src="${player.imageUrl}" class="w-20 h-20 object-cover border border-[#333] bg-black">
                        <div class="absolute -bottom-2 -right-2 bg-red-600 text-white text-[12px] font-bold px-2 py-0.5 uppercase font-heading">${player.team}</div>
                    </div>
                    <div class="text-right">
                        <p class="text-xs font-bold text-gray-500 uppercase tracking-widest">Live Value</p>
                        <p id="price-${player.id}" class="text-5xl font-heading text-white">$0.00</p>
                        <p id="pct-${player.id}" class="text-xl font-heading">0.00%</p>
                    </div>
                </div>
                <div class="mt-4">
                    <h3 class="font-heading text-3xl text-white leading-none">${player.name}</h3>
                    <div id="owned-${player.id}" class="h-6 mt-1 text-sm font-bold text-red-600 uppercase font-heading"></div>
                </div>
                <div class="grid grid-cols-2 gap-3 mt-6 pt-4 border-t border-[#222]">
                    <button id="buy-btn-${player.id}" onclick="window.trade('${player.id}', 'buy')" class="bg-white hover:bg-gray-200 text-black font-heading font-bold py-2 uppercase tracking-wide text-xl transition transform skew-x-[-10deg]">Buy</button>
                    <button id="sell-btn-${player.id}" onclick="window.trade('${player.id}', 'sell')" class="border border-white hover:border-red-600 hover:text-red-600 text-white font-heading font-bold py-2 uppercase tracking-wide text-xl transition transform skew-x-[-10deg]">Sell</button>
                </div>
            `;
            grid.appendChild(card);
        }

        
        document.getElementById(`price-${player.id}`).innerText = `$${state.current.toFixed(2)}`;
        const pctEl = document.getElementById(`pct-${player.id}`);
        pctEl.innerText = `${sign}${pct}%`;
        pctEl.className = `text-xl font-heading ${colorClass}`;
        
        const ownedEl = document.getElementById(`owned-${player.id}`);
        if (ownedEl) ownedEl.innerHTML = ownedCount > 0 ? `ROSTER: ${ownedCount}` : '';
    });
}

window.trade = async function(id, type) {
    const btn = document.getElementById(`${type}-btn-${id}`);
    if(btn) { btn.disabled = true; btn.innerText = "..."; }
    try {
        const response = await fetch(`${API_URL}/${type}/${id}`, { method: 'POST' });
        if (response.ok) {
            
            if(marketState[id]) marketState[id].current *= (type === 'buy' ? 1.02 : 0.98);
            await loadData(); 
        } else {
            alert("FOUL: " + await response.text());
        }
    } catch (e) { console.error(e); } 
    finally { if(btn) { btn.disabled = false; btn.innerText = type; } }
};

loadData();
setInterval(loadData, 2000); 