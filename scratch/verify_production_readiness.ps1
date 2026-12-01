Write-Host "================================================================"
Write-Host "       STOCKFLOW PHASE 5: PRODUCTION READINESS VALIDATION       "
Write-Host "================================================================"

$baseUrl = "http://127.0.0.1:8080/api"

# 1. Health Endpoint Verification
Write-Host "`n[Check 1] Verifying /api/health..."
$health = Invoke-RestMethod -Uri "$baseUrl/health" -Method Get
Write-Host "Health Status: $($health.status) | Service: $($health.service) | Timestamp: $($health.timestamp)"
if ($health.status -ne "UP") {
    Write-Error "Health check failed: status is not UP"
    exit 1
}

# 2. Fresh Startup Verification
Write-Host "`n[Check 2] Verifying fresh startup state..."
$account = Invoke-RestMethod -Uri "$baseUrl/trades/account" -Method Get
$stocks = Invoke-RestMethod -Uri "$baseUrl/stocks" -Method Get
$portfolio = Invoke-RestMethod -Uri "$baseUrl/portfolio" -Method Get
$trades = Invoke-RestMethod -Uri "$baseUrl/trades" -Method Get

Write-Host "Initial Account Balance: Rs. $($account.balance)"
Write-Host "Market Stocks Seeded: $($stocks.Count)"
Write-Host "Initial Portfolio Holdings: $($portfolio.Count)"
Write-Host "Initial Trades Logged: $($trades.Count)"

if ($account.balance -ne 50000.0 -or $stocks.Count -ne 8 -or $portfolio.Count -ne 0 -or $trades.Count -ne 0) {
    Write-Error "Fresh startup state mismatch!"
    exit 1
}

# 3. Error Case: Insufficient Balance
Write-Host "`n[Check 3] Testing Insufficient Balance Error Handling..."
$overbuy = @{ symbol = "APPLE"; quantity = 100 } | ConvertTo-Json # Rs. 15,00,000 > Rs. 50,000
try {
    Invoke-RestMethod -Uri "$baseUrl/trades/buy" -Method Post -Body $overbuy -ContentType "application/json"
    Write-Error "Expected failure on excessive purchase, but succeeded."
    exit 1
} catch {
    Write-Host "Successfully rejected with HTTP $($_.Exception.Response.StatusCode.value__): $($_.Exception.Message)"
}

# 4. Error Case: Invalid Zero / Negative Quantity
Write-Host "`n[Check 4] Testing Invalid Quantity Error Handling..."
$zeroQty = @{ symbol = "TCS"; quantity = 0 } | ConvertTo-Json
try {
    Invoke-RestMethod -Uri "$baseUrl/trades/buy" -Method Post -Body $zeroQty -ContentType "application/json"
    Write-Error "Expected failure on zero quantity, but succeeded."
    exit 1
} catch {
    Write-Host "Zero quantity successfully rejected: $($_.Exception.Message)"
}

# 5. Error Case: Overselling Unowned Stock
Write-Host "`n[Check 5] Testing Overselling Unowned Stock Error Handling..."
$unownedSell = @{ symbol = "TESLA"; quantity = 2 } | ConvertTo-Json
try {
    Invoke-RestMethod -Uri "$baseUrl/trades/sell" -Method Post -Body $unownedSell -ContentType "application/json"
    Write-Error "Expected failure on selling unowned stock, but succeeded."
    exit 1
} catch {
    Write-Host "Unowned sell successfully rejected: $($_.Exception.Message)"
}

# 6. Valid Buy Execution: TCS x 5
Write-Host "`n[Check 6] Executing Controlled Valid BUY (TCS x 5 @ Rs. 3500)..."
$buyTcs = @{ symbol = "TCS"; quantity = 5 } | ConvertTo-Json
$buyRes = Invoke-RestMethod -Uri "$baseUrl/trades/buy" -Method Post -Body $buyTcs -ContentType "application/json"
Write-Host "Trade Executed: $($buyRes.type) $($buyRes.quantity) $($buyRes.stock.symbol) @ $($buyRes.price) | Total: Rs. $($buyRes.totalAmount)"

# 7. Error Case: Selling more than owned (owned 5, try selling 10)
Write-Host "`n[Check 7] Testing Partial Position Overselling (Owned: 5, Attempting to sell: 10)..."
$oversell = @{ symbol = "TCS"; quantity = 10 } | ConvertTo-Json
try {
    Invoke-RestMethod -Uri "$baseUrl/trades/sell" -Method Post -Body $oversell -ContentType "application/json"
    Write-Error "Expected failure on partial position oversell, but succeeded."
    exit 1
} catch {
    Write-Host "Oversell successfully rejected: $($_.Exception.Message)"
}

# 8. Valid Sell Execution: TCS x 2
Write-Host "`n[Check 8] Executing Controlled Valid SELL (TCS x 2 @ Rs. 3500)..."
$sellTcs = @{ symbol = "TCS"; quantity = 2 } | ConvertTo-Json
$sellRes = Invoke-RestMethod -Uri "$baseUrl/trades/sell" -Method Post -Body $sellTcs -ContentType "application/json"
Write-Host "Trade Executed: $($sellRes.type) $($sellRes.quantity) $($sellRes.stock.symbol) @ $($sellRes.price) | Total: Rs. $($sellRes.totalAmount) | Realized P/L: Rs. $($sellRes.profitLoss)"

# 9. Verify Final Mathematical State
Write-Host "`n[Check 9] Verifying Final Mathematical Invariants..."
$finalAccount = Invoke-RestMethod -Uri "$baseUrl/trades/account" -Method Get
$finalPortfolio = Invoke-RestMethod -Uri "$baseUrl/portfolio" -Method Get
$finalTrades = Invoke-RestMethod -Uri "$baseUrl/trades" -Method Get

$portVal = ($finalPortfolio | Measure-Object -Property currentValue -Sum).Sum
$netWorth = $finalAccount.balance + $portVal

Write-Host "Available Cash: Rs. $($finalAccount.balance) (Expected: 39500.0)"
Write-Host "Portfolio Holdings Count: $($finalPortfolio.Count) (Expected: 1 holding with 3 shares)"
Write-Host "Portfolio Value: Rs. $portVal (Expected: 10500.0)"
Write-Host "Total Net Worth: Rs. $netWorth (Expected: 50000.0)"
Write-Host "Total Trades Logged: $($finalTrades.Count) (Expected: 2 trades - 1 BUY, 1 SELL)"

if ($finalAccount.balance -ne 39500.0 -or $portVal -ne 10500.0 -or $netWorth -ne 50000.0 -or $finalTrades.Count -ne 2) {
    Write-Error "Mathematical invariant verification failed!"
    exit 1
}

Write-Host "`n>>> ALL PRODUCTION READINESS CHECKS PASSED WITH 100% ACCURACY <<<"
