async function run() {
  try {
    // 1. Register a new test user to get a fresh valid token
    const registerRes = await fetch('http://127.0.0.1:5161/api/users/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Test Interviewer',
        email: `test${Date.now()}@gmail.com`,
        password: 'password123',
        role: 'student'
      })
    });
    const registerData = await registerRes.json();
    if (!registerRes.ok) throw new Error(JSON.stringify(registerData));
    
    const token = registerData.token;
    console.log('Registration successful! Token:', token.substring(0, 10) + '...');

    // 2. Post score
    const scoreRes = await fetch('http://127.0.0.1:5161/api/users/interview-score', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({
        topic: 'Test Topic via Script',
        score: '95',
        status: 'Scholarship Candidate',
        timeTaken: '4 mins'
      })
    });
    const scoreData = await scoreRes.json();
    if (!scoreRes.ok) throw new Error(JSON.stringify(scoreData));
    
    console.log('Score save successful!', scoreData);

  } catch (error) {
    console.error('Test Failed:', error.message);
  }
}

run();
