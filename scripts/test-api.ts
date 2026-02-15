
async function test() {
  const url = 'http://localhost:3000/api/tickets/analyze';
  const body = {
    title: 'VPN connection failed',
    description: 'I cannot connect to the VPN since this morning. It says authentication failed.'
  };

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    console.log(JSON.stringify(data, null, 2));
  } catch (error) {
    console.error('Error:', error);
  }
}

test();
