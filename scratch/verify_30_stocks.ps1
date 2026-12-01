$stocks = Invoke-RestMethod -Uri "http://127.0.0.1:8080/api/stocks"
Write-Host "Total Stocks Loaded: $($stocks.Count)"
foreach ($s in $stocks) {
    Write-Host "  $($s.symbol.PadRight(12)) | $($s.companyName.PadRight(32)) | Rs. $($s.currentPrice)"
}

# Test buy of TCS and RELIANCE
$tcsBuy = @{ symbol = "TCS"; quantity = 2 } | ConvertTo-Json
$buyRes1 = Invoke-RestMethod -Uri "http://127.0.0.1:8080/api/trades/buy" -Method Post -Body $tcsBuy -ContentType "application/json"
Write-Host "`nTCS Buy Result: $($buyRes1.status) - $($buyRes1.message)"

$relBuy = @{ symbol = "RELIANCE"; quantity = 3 } | ConvertTo-Json
$buyRes2 = Invoke-RestMethod -Uri "http://127.0.0.1:8080/api/trades/buy" -Method Post -Body $relBuy -ContentType "application/json"
Write-Host "RELIANCE Buy Result: $($buyRes2.status) - $($buyRes2.message)"

# Check portfolio
$portfolio = Invoke-RestMethod -Uri "http://127.0.0.1:8080/api/portfolio"
Write-Host "`nPortfolio Positions ($($portfolio.Count)):"
foreach ($p in $portfolio) {
    Write-Host "  $($p.symbol) : $($p.quantity) shares @ avg Rs. $($p.averagePrice) | Current Val: Rs. $($p.currentValue)"
}

# Check account balance
$account = Invoke-RestMethod -Uri "http://127.0.0.1:8080/api/trades/account"
Write-Host "`nUpdated Cash Balance: Rs. $($account.balance)"

# Test selling 1 TCS share
$tcsSell = @{ symbol = "TCS"; quantity = 1 } | ConvertTo-Json
$sellRes = Invoke-RestMethod -Uri "http://127.0.0.1:8080/api/trades/sell" -Method Post -Body $tcsSell -ContentType "application/json"
Write-Host "`nTCS Sell Result: $($sellRes.status) - $($sellRes.message)"

# Check trades list
$trades = Invoke-RestMethod -Uri "http://127.0.0.1:8080/api/trades"
Write-Host "`nExecuted Trades Recorded: $($trades.Count)"
foreach ($t in $trades) {
    Write-Host "  $($t.type) $($t.quantity) $($t.symbol) @ Rs. $($t.price) on $($t.timestamp)"
}
