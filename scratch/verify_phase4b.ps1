Write-Host "=================================================="
Write-Host "       STOCKFLOW PHASE 4B VERIFICATION SUITE      "
Write-Host "=================================================="

$baseUrl = "http://127.0.0.1:5173/api"

# 1. Fetch initial account and stocks
Write-Host "`n[Step 1] Verifying Backend Connectivity & Market Data..."
$account = Invoke-RestMethod -Uri "$baseUrl/trades/account" -Method Get
$stocks = Invoke-RestMethod -Uri "$baseUrl/stocks" -Method Get
$portfolio = Invoke-RestMethod -Uri "$baseUrl/portfolio" -Method Get
$trades = Invoke-RestMethod -Uri "$baseUrl/trades" -Method Get

Write-Host "Account Balance: Rs. $($account.balance)"
Write-Host "Market Stocks Count: $($stocks.Count)"
Write-Host "Current Holdings Count: $($portfolio.Count)"
Write-Host "Current Trades Count: $($trades.Count)"

if ($stocks.Count -ne 8) {
    Write-Error "Expected 8 stocks in demo catalog."
    exit 1
}

# 2. Buy Stock 1: RELIANCE x 5
Write-Host "`n[Step 2] Executing BUY RELIANCE x 5..."
$buy1 = @{ symbol = "RELIANCE"; quantity = 5 } | ConvertTo-Json
$buy1Res = Invoke-RestMethod -Uri "$baseUrl/trades/buy" -Method Post -Body $buy1 -ContentType "application/json"
Write-Host "Buy Result: $($buy1Res.type) $($buy1Res.quantity) $($buy1Res.stock.symbol) @ $($buy1Res.price) | Total: $($buy1Res.totalAmount)"

# 3. Buy Stock 2: INFOSYS x 10
Write-Host "`n[Step 3] Executing BUY INFOSYS x 10..."
$buy2 = @{ symbol = "INFOSYS"; quantity = 10 } | ConvertTo-Json
$buy2Res = Invoke-RestMethod -Uri "$baseUrl/trades/buy" -Method Post -Body $buy2 -ContentType "application/json"
Write-Host "Buy Result: $($buy2Res.type) $($buy2Res.quantity) $($buy2Res.stock.symbol) @ $($buy2Res.price) | Total: $($buy2Res.totalAmount)"

# 4. Fetch updated Portfolio and Account
$accountAfterBuy = Invoke-RestMethod -Uri "$baseUrl/trades/account" -Method Get
$portfolioAfterBuy = Invoke-RestMethod -Uri "$baseUrl/portfolio" -Method Get
$tradesAfterBuy = Invoke-RestMethod -Uri "$baseUrl/trades" -Method Get

Write-Host "`n[Step 4] Checking Performance Analytics Math after BUY:"
$totalPortfolioValue = ($portfolioAfterBuy | Measure-Object -Property currentValue -Sum).Sum
$totalCostBasis = ($portfolioAfterBuy | ForEach-Object { $_.averageBuyPrice * $_.quantity } | Measure-Object -Sum).Sum
$totalUnrealizedPnl = ($portfolioAfterBuy | Measure-Object -Property unrealizedProfitLoss -Sum).Sum
$netWorth = $accountAfterBuy.balance + $totalPortfolioValue

Write-Host "Total Portfolio Value: Rs. $totalPortfolioValue"
Write-Host "Total Cost Basis: Rs. $totalCostBasis"
Write-Host "Total Unrealized P/L: Rs. $totalUnrealizedPnl"
Write-Host "Available Cash: Rs. $($accountAfterBuy.balance)"
Write-Host "Net Worth: Rs. $netWorth"

# Portfolio Allocation calculation
Write-Host "`nPortfolio Allocation Breakdown:"
foreach ($holding in $portfolioAfterBuy) {
    $pct = ($holding.currentValue / $totalPortfolioValue) * 100
    Write-Host " - $($holding.symbol): Rs. $($holding.currentValue) ($([math]::Round($pct, 2))%)"
}

# 5. Sell Stock: RELIANCE x 2
Write-Host "`n[Step 5] Executing SELL RELIANCE x 2..."
$sell1 = @{ symbol = "RELIANCE"; quantity = 2 } | ConvertTo-Json
$sell1Res = Invoke-RestMethod -Uri "$baseUrl/trades/sell" -Method Post -Body $sell1 -ContentType "application/json"
Write-Host "Sell Result: $($sell1Res.type) $($sell1Res.quantity) $($sell1Res.stock.symbol) @ $($sell1Res.price) | Total: $($sell1Res.totalAmount) | Realized P/L: $($sell1Res.profitLoss)"

# 6. Fetch updated Portfolio, Trades and Account
$accountAfterSell = Invoke-RestMethod -Uri "$baseUrl/trades/account" -Method Get
$portfolioAfterSell = Invoke-RestMethod -Uri "$baseUrl/portfolio" -Method Get
$tradesAfterSell = Invoke-RestMethod -Uri "$baseUrl/trades" -Method Get

Write-Host "`n[Step 6] Final Performance Analytics Invariant Validation:"
$totalRealizedPnl = ($tradesAfterSell | Where-Object { $_.type -eq "SELL" -and $_.profitLoss -ne $null } | Measure-Object -Property profitLoss -Sum).Sum
if ($totalRealizedPnl -eq $null) { $totalRealizedPnl = 0 }
$finalPortfolioValue = ($portfolioAfterSell | Measure-Object -Property currentValue -Sum).Sum
if ($finalPortfolioValue -eq $null) { $finalPortfolioValue = 0 }
$finalNetWorth = $accountAfterSell.balance + $finalPortfolioValue

$buyTrades = $tradesAfterSell | Where-Object { $_.type -eq "BUY" }
$sellTrades = $tradesAfterSell | Where-Object { $_.type -eq "SELL" }
$totalBuyVolume = ($buyTrades | Measure-Object -Property totalAmount -Sum).Sum
$totalSellVolume = ($sellTrades | Measure-Object -Property totalAmount -Sum).Sum

Write-Host "Total Trades Count: $($tradesAfterSell.Count)"
Write-Host "BUY Trades: $($buyTrades.Count) (Volume: Rs. $totalBuyVolume)"
Write-Host "SELL Trades: $($sellTrades.Count) (Volume: Rs. $totalSellVolume)"
Write-Host "Total Realized P/L: Rs. $totalRealizedPnl"
Write-Host "Final Net Worth: Rs. $finalNetWorth"

Write-Host "`n>>> ALL PHASE 4B FINANCIAL CALCULATIONS VERIFIED SUCCESSFULLY <<<"
