/**
 * Example: Crypto deposit and withdrawal operations
 */
import { KeshPayClient } from '../src';

async function main() {
  // Initialize client
  const client = new KeshPayClient({
    apiKey: 'your_api_key',
    apiSecret: 'your_api_secret',
    partnerId: 'your_partner_id',
    baseURL: 'http://localhost:8000', // Use your API URL
  });

  console.log('=== Crypto Operations Example ===\n');

  try {
    // 1. Create a crypto deposit
    console.log('1. Creating crypto deposit...');
    const deposit = await client.crypto.deposits.create({
      asset: 'USDC',
      chainId: '1', // Ethereum mainnet
      amount: '100.00',
      idempotencyKey: 'example_deposit_001',
    });

    console.log('✅ Deposit created!');
    console.log(`   Deposit ID: ${deposit.depositId}`);
    console.log(`   Address: ${deposit.address}`);
    console.log(`   Status: ${deposit.status}`);
    console.log(`   Expires at: ${deposit.expiresAt}`);
    console.log();

    // 2. Check deposit status
    console.log('2. Checking deposit status...');
    const depositDetails = await client.crypto.deposits.get(deposit.depositId);
    console.log(`   Status: ${depositDetails.data.status}`);
    console.log();

    // 3. List all deposits
    console.log('3. Listing all deposits...');
    const deposits = await client.crypto.deposits.list({ limit: 10 });
    console.log(`   Found ${deposits.data?.length || 0} deposits`);
    for (const dep of (deposits.data || []).slice(0, 3)) {
      console.log(`   - ${dep.id}: ${dep.asset} ${dep.amount} (${dep.status})`);
    }
    console.log();

    // 4. Check balance
    console.log('4. Checking USDC balance on Ethereum...');
    try {
      const balance = await client.crypto.balances.get('1', 'USDC');
      console.log(`   Balance: ${balance.balance} USDC`);
      console.log(`   Total deposits: ${balance.totalDeposits}`);
      console.log(`   Total withdrawals: ${balance.totalWithdrawals}`);
    } catch (error: any) {
      console.log(`   Balance not found (might be zero): ${error.message}`);
    }
    console.log();

    // 5. Create withdrawal (uncomment when you have balance)
    // console.log('5. Creating withdrawal...');
    // const withdrawal = await client.crypto.withdrawals.create({
    //   asset: 'USDC',
    //   chainId: '1',
    //   amount: '10.00',
    //   toAddress: '0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb',
    //   idempotencyKey: 'example_withdrawal_001'
    // });
    // console.log('✅ Withdrawal created!');
    // console.log(`   Withdrawal ID: ${withdrawal.withdrawalId}`);
    // console.log(`   Status: ${withdrawal.status}`);

    console.log('\n✅ Example completed!');
  } catch (error: any) {
    console.error('❌ Error:', error.message);
    if (error.response) {
      console.error('Response:', error.response);
    }
  }
}

main();
