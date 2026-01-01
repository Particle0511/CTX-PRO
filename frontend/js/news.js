const API_URL = "http://localhost:7070/api";
const newsFeed = document.getElementById('news-feed');
const balanceEl = document.getElementById('wallet-balance');
const modal = document.getElementById('report-modal');

async function loadNews() {
    try {
        const [portfolioRes, marketRes] = await Promise.all([
            fetch(`${API_URL}/portfolio`),
            fetch(`${API_URL}/market`)
        ]);
        const portfolio = await portfolioRes.json();
        const market = await marketRes.json();

        if(balanceEl) balanceEl.innerText = `$${portfolio.balance.toFixed(2)}`;
        generateLiveFeed(market);
    } catch (e) { console.error(e); }
}

function generateLiveFeed(players) {
   
    newsFeed.innerHTML = '';

    
    const topPlayers = [...players].sort((a, b) => b.price - a.price);
    
    
    const events = [
        { type: "MARKET LEADER", desc: "is crushing resistance levels. Buy volume is up 400%." },
        { type: "INJURY REPORT", desc: "listed as Day-to-Day. Market reaction is cautious." },
        { type: "RUMOR MILL", desc: "might be traded to a contender. Speculation is driving price." },
        { type: "ANALYST RATING", desc: "upgraded to STRONG BUY by CTX AI." },
        { type: "DIP ALERT", desc: "is trading below moving average. Potential entry point." },
        { type: "VOLATILITY", desc: "is experiencing massive price swings in the last hour." }
    ];

    for(let i=0; i<8; i++) {
        const player = topPlayers[Math.floor(Math.random() * topPlayers.length)];
        const event = events[Math.floor(Math.random() * events.length)];
        const timeAgo = Math.floor(Math.random() * 59) + 1 + "m AGO";
        
        const html = `
        <div onclick="openReport('${player.name}', '${player.name} ${event.desc}')" class="bg-[#0f0f0f] border-l-4 border-red-600 p-6 cursor-pointer group hover:bg-[#151515] transition mb-4">
            <div class="flex items-start justify-between">
                <div>
                    <span class="inline-block bg-red-600 text-white text-[10px] font-bold px-2 py-0.5 mb-2 uppercase tracking-wider font-heading">${event.type}</span>
                    <h3 class="font-heading text-3xl text-white group-hover:text-red-500 transition">${player.name}</h3>
                    <p class="text-gray-500 mt-1 font-medium">${player.name} ${event.desc}</p>
                </div>
                <span class="text-xs font-bold text-gray-600 border border-[#333] px-2 py-1">${timeAgo}</span>
            </div>
        </div>`;
        
        newsFeed.innerHTML += html;
    }
}

window.openReport = function(title, body) {
    document.getElementById('modal-title').innerText = title;
    document.getElementById('modal-body').innerText = body;
    modal.classList.remove('hidden');
    modal.classList.add('flex');
};

window.closeReport = function() { modal.classList.add('hidden'); modal.classList.remove('flex'); };

loadNews();
setInterval(loadNews, 5000); 