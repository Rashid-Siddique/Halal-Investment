document.addEventListener('DOMContentLoaded', () => {

    const stocksTableBody = document.getElementById('stocksBody');
    const stocksSearchInput = document.getElementById('stockSearch');
    const fundsList = document.getElementById('fundsList');
    const fundsSearchInput = document.getElementById('fundSearch');

    // Function to load and display stocks
    const loadStocks = async (searchTerm = '') => {
        try {
            const response = await fetch('stocks-data.json');
            const stocks = await response.json();
            
            let filteredStocks = stocks;
            if (searchTerm) {
                const lowerSearchTerm = searchTerm.toLowerCase();
                filteredStocks = stocks.filter(stock => 
                    stock.name.toLowerCase().includes(lowerSearchTerm) || 
                    stock.sector.toLowerCase().includes(lowerSearchTerm)
                );
            }
            
            if (stocksTableBody) {
                stocksTableBody.innerHTML = ''; // Clear existing data
                filteredStocks.forEach(stock => {
                    const row = document.createElement('tr');
                    row.innerHTML = `
    <td><a href="company.html?symbol=${stock.symbol}">${stock.name}</a></td>
    <td>${stock.symbol}</td>
    <td>${stock.sector}</td>
    <td>${stock.isHalal ? '✅ Yes' : '❌ No'}</td>
    <td><a class="btn btn-sm btn-outline-primary" href="company.html?symbol=${stock.symbol}">View</a></td>
`;
                    stocksTableBody.appendChild(row);
                });
            }
        } catch (error) {
            console.error('Error fetching or parsing stocks data:', error);
        }
    };

    // Function to load and display funds
    const loadFunds = async (searchTerm = '') => {
        try {
            const response = await fetch('funds-data.json');
            const funds = await response.json();
            
            let filteredFunds = funds;
            if (searchTerm) {
                const lowerSearchTerm = searchTerm.toLowerCase();
                filteredFunds = funds.filter(fund => 
                    fund.name.toLowerCase().includes(lowerSearchTerm) || 
                    fund.category.toLowerCase().includes(lowerSearchTerm)
                );
            }
            
            if (fundsList) {
                fundsList.innerHTML = ''; // Clear existing data
                filteredFunds.forEach(fund => {
                    const fundItem = document.createElement('a');
                    fundItem.href = '#'; // Or a link to a fund-specific page
                    fundItem.className = 'list-group-item list-group-item-action';
                    fundItem.innerHTML = `
                        <div class="d-flex w-100 justify-content-between">
                            <h5 class="mb-1">${fund.name}</h5>
                            <small class="text-muted">Halal Fund</small>
                        </div>
                        <p class="mb-1"><strong>Category:</strong> ${fund.category}</p>
                    `;
                    fundsList.appendChild(fundItem);
                });
            }
        } catch (error) {
            console.error('Error fetching or parsing funds data:', error);
        }
    };

    // Event listeners for search functionality
    if (stocksSearchInput) {
        stocksSearchInput.addEventListener('input', (e) => {
            loadStocks(e.target.value);
        });
        loadStocks(); // Initial load for stocks page
    }

    if (fundsSearchInput) {
        fundsSearchInput.addEventListener('input', (e) => {
            loadFunds(e.target.value);
        });
        loadFunds(); // Initial load for funds page
    }

});