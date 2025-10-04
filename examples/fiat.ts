/**
 * Example: Fiat deposit operations (EVC and Salaam Bank)
 */
import { KeshPayClient } from '../src';

async function main() {
  // Initialize client
  const client = new KeshPayClient({
    apiKey: 'your_api_key',
    apiSecret: 'your_api_secret',
    partnerId: 'your_partner_id',
    baseURL: 'http://localhost:8000',
  });

  console.log('=== Fiat Operations Example ===\n');

  try {
    // 1. Create EVC deposit
    console.log('1. Creating EVC deposit...');
    const evcDeposit = await client.fiat.deposits.create({
      provider: 'EVC',
      customerNumber: '+252612345678',
      amount: '50.00',
      currency: 'USD',
      idempotencyKey: 'example_evc_001',
    });

    console.log('✅ EVC deposit created!');
    console.log(`   Deposit ID: ${evcDeposit.depositId}`);
    console.log(`   Customer: ${evcDeposit.customerNumber}`);
    console.log(`   Amount: ${evcDeposit.amount} ${evcDeposit.currency}`);
    console.log(`   Status: ${evcDeposit.status}`);
    console.log(`   Instructions: ${evcDeposit.instructions}`);
    console.log(`   Expires at: ${evcDeposit.expiresAt}`);
    console.log();

    // 2. Create Salaam Bank deposit
    console.log('2. Creating Salaam Bank deposit...');
    const salaamDeposit = await client.fiat.deposits.create({
      provider: 'SALAAM_BANK',
      customerNumber: '+252612345678',
      amount: '100.00',
      currency: 'USD',
      idempotencyKey: 'example_salaam_001',
    });

    console.log('✅ Salaam Bank deposit created!');
    console.log(`   Deposit ID: ${salaamDeposit.depositId}`);
    console.log(`   Amount: ${salaamDeposit.amount} ${salaamDeposit.currency}`);
    console.log(`   Status: ${salaamDeposit.status}`);
    console.log();

    // 3. Check deposit status
    console.log('3. Checking EVC deposit status...');
    const depositDetails = await client.fiat.deposits.get(evcDeposit.depositId);
    console.log(`   Status: ${depositDetails.data.status}`);
    console.log();

    // 4. List EVC deposits
    console.log('4. Listing EVC deposits...');
    const evcDeposits = await client.fiat.deposits.list({
      provider: 'EVC',
      limit: 10,
    });
    console.log(`   Found ${evcDeposits.data?.length || 0} EVC deposits`);
    for (const dep of (evcDeposits.data || []).slice(0, 3)) {
      console.log(`   - ${dep.id}: ${dep.amount} USD (${dep.status})`);
    }
    console.log();

    // 5. List Salaam Bank deposits
    console.log('5. Listing Salaam Bank deposits...');
    const salaamDeposits = await client.fiat.deposits.list({
      provider: 'SALAAM_BANK',
      limit: 10,
    });
    console.log(`   Found ${salaamDeposits.data?.length || 0} Salaam deposits`);
    console.log();

    console.log('✅ Example completed!');
  } catch (error: any) {
    console.error('❌ Error:', error.message);
    if (error.response) {
      console.error('Response:', error.response);
    }
  }
}

main();
