
import { classifyTicket } from '../src/lib/ticketClassifier';
import * as dotenv from 'dotenv';
import path from 'path';

// Load environment variables from .env.local
dotenv.config({ path: path.resolve(process.cwd(), '.env.local') });

async function runTest() {
  console.log('🧪 Testing Ticket Classifier...\n');

  const testCases = [
    {
      title: 'VPN Connection Failed',
      description: 'I cannot connect to the corporate VPN using the Cisco AnyConnect client. valid cert error.'
    },
    {
      title: 'Monitor flickering',
      description: 'My secondary Dell monitor keeps going black every few seconds. checked cables.'
    },
    {
      title: 'Phishing Email Suspected',
      description: 'Received a strange email asking for my password from "IT-Support-Urgent@gmail.com".'
    }
  ];

  for (const ticket of testCases) {
    console.log(`Analyzing: "${ticket.title}"...`);
    try {
      const result = await classifyTicket(ticket.title, ticket.description);
      console.log('✅ Result:', JSON.stringify(result, null, 2));
      console.log('-----------------------------------');
    } catch (error) {
      console.error('❌ Failed:', error);
    }
  }
}

runTest();
