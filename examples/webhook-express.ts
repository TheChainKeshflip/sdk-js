/**
 * Example: Webhook handling with Express.js
 */
import express from 'express';
import { KeshPayClient, WebhookValidationError } from '../src';

const app = express();

// Initialize client
const client = new KeshPayClient({
  apiKey: 'your_api_key',
  apiSecret: 'your_api_secret',
  partnerId: 'your_partner_id',
  baseURL: 'http://localhost:8000',
});

// Register webhook event handlers
client.webhooks.on('crypto.deposit.updated', (event) => {
  const { depositId, status, amount, asset, chainId } = event.data;

  console.log('🔔 Crypto Deposit Update:');
  console.log(`   Deposit ID: ${depositId}`);
  console.log(`   Status: ${status}`);
  console.log(`   Amount: ${amount} ${asset}`);
  console.log(`   Chain: ${chainId}`);

  if (status === 'CONFIRMED') {
    console.log('   ✅ Deposit confirmed! Processing...');
    processConfirmedDeposit(depositId, amount, asset);
  } else if (status === 'FAILED') {
    console.log('   ❌ Deposit failed!');
  }
});

client.webhooks.on('crypto.withdrawal.completed', (event) => {
  const { withdrawalId, status, hash } = event.data;

  console.log('🔔 Crypto Withdrawal Completed:');
  console.log(`   Withdrawal ID: ${withdrawalId}`);
  console.log(`   Status: ${status}`);
  console.log(`   TX Hash: ${hash}`);
});

client.webhooks.on('fiat.deposit.updated', (event) => {
  const { depositId, status, amount, provider } = event.data;

  console.log('🔔 Fiat Deposit Update:');
  console.log(`   Deposit ID: ${depositId}`);
  console.log(`   Provider: ${provider}`);
  console.log(`   Status: ${status}`);
  console.log(`   Amount: ${amount}`);

  if (status === 'CONFIRMED') {
    processFiatDeposit(depositId, amount);
  }
});

function processConfirmedDeposit(depositId: string, amount: string, asset: string) {
  // Your business logic here
  console.log(`   Processing deposit ${depositId}: ${amount} ${asset}`);
  // Update database, credit user account, send notifications, etc.
}

function processFiatDeposit(depositId: string, amount: string) {
  console.log(`   Processing fiat deposit ${depositId}: ${amount} USD`);
}

// Webhook endpoint
app.post('/webhooks/keshpay', express.json(), async (req, res) => {
  try {
    const signature = req.headers['x-signature'] as string;
    const payload = JSON.stringify(req.body);

    // Validate and handle webhook
    const event = await client.webhooks.handle(payload, signature, true);

    console.log(`\n✅ Webhook processed: ${event.event}\n`);

    res.json({ success: true, event: event.event });
  } catch (error) {
    if (error instanceof WebhookValidationError) {
      console.error('❌ Webhook validation failed:', error.message);
      res.status(401).json({ error: 'Invalid signature' });
    } else {
      console.error('❌ Webhook processing error:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
});

// Health check endpoint
app.get('/', (req, res) => {
  res.json({ status: 'ok', service: 'KeshPay Webhook Handler' });
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log('🚀 Starting webhook server...');
  console.log(`📡 Listening on http://localhost:${PORT}/webhooks/keshpay`);
  console.log();
});
