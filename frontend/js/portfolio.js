const API_URL = "http://localhost:7070/api";
const tableBody = document.getElementById('portfolio-table');
const balanceEl = document.getElementById('wallet-balance');
const netWorthEl = document.getElementById('net-worth');

async function loadPortfolioPage() {
    try {
        const [portfolioRes, marketRes] = await Promise.all([
            fetch(`${API_URL}/portfolio`),
            fetch(`${API_URL}/market`)
        ]);
        const portfolio = await portfolioRes.json();
        const market = await marketRes.json();
        renderTable(portfolio, market);
    } catch (e) { console.error(e); }
}

function renderTable(portfolio, marketData) {
    const holdings = portfolio.holdings;
    const balance = portfolio.balance;
    if(balanceEl) balanceEl.innerText = `$${balance.toFixed(2)}`;

    const marketMap = {};
    marketData.forEach(p => marketMap[p.id] = p);

    let html = '';
    let totalStockValue = 0;

    Object.keys(holdings).forEach(playerId => {
        const qty = holdings[playerId];
        const player = marketMap[playerId];
        if (player && qty > 0) {
            const totalValue = player.price * qty;
            totalStockValue += totalValue;
            html += `
                <tr class="hover:bg-[#151515] transition border-b border-[#222]">
                    <td class="p-4 flex items-center gap-4">
                        <img src="${player.imageUrl}" class="w-12 h-12 object-cover border border-[#333]">
                        <div>
                            <p class="font-heading text-2xl text-white leading-none">${player.name}</p>
                            <span class="text-xs font-bold text-red-600 uppercase">${player.team}</span>
                        </div>
                    </td>
                    <td class="p-4 font-heading text-gray-400 text-2xl">${qty}</td>
                    <td class="p-4 font-mono text-white">$${player.price.toFixed(2)}</td>
                    <td class="p-4 font-mono text-white font-bold">$${totalValue.toFixed(2)}</td>
                    <td class="p-4 text-right">
                        <button onclick="sellAsset('${player.id}')" class="text-sm font-bold uppercase text-red-600 border border-red-600 px-4 py-1 hover:bg-red-600 hover:text-white transition skew-x-[-10deg]">Sell</button>
                    </td>
                </tr>
            `;
        }
    });

    if (html === '') html = `<tr><td colspan="5" class="p-12 text-center text-gray-500 font-heading text-2xl uppercase tracking-widest">Roster Empty. Visit Market.</td></tr>`;
    
    tableBody.innerHTML = html;
    const netWorth = balance + totalStockValue;
    if(netWorthEl) netWorthEl.innerText = `$${netWorth.toFixed(2)}`;
}

window.sellAsset = async function(id) {
    await fetch(`${API_URL}/sell/${id}`, { method: 'POST' });
    loadPortfolioPage(); 
};

loadPortfolioPage();
setInterval(loadPortfolioPage, 3000);