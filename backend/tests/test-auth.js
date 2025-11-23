const fetch = require('node-fetch').default;

const API_BASE_URL = 'http://localhost:5000/api';

async function testAuth() {
    console.log('🧪 Testing Elite Rentals Authentication API\n');

    // Test 1: Health Check
    console.log('1. Testing Health Check...');
    try {
        const healthResponse = await fetch(`${API_BASE_URL}/health`);
        const healthData = await healthResponse.json();
        console.log('✅ Health Check:', healthData.message);
    } catch (error) {
        console.log('❌ Health Check Failed:', error.message);
    }

    // Test 2: Signup
    console.log('\n2. Testing User Signup...');
    const signupData = {
        name: 'Test User',
        email: 'test@eliterentals.com',
        phone: '+1234567890',
        password: 'TestPass123'
    };

    try {
        const signupResponse = await fetch(`${API_BASE_URL}/auth/signup`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(signupData)
        });
        const signupResult = await signupResponse.json();
        
        if (signupResult.success) {
            console.log('✅ Signup Successful:', signupResult.message);
            console.log('   User ID:', signupResult.data.user.id);
            console.log('   Token received:', signupResult.data.token ? 'Yes' : 'No');
        } else {
            console.log('❌ Signup Failed:', signupResult.message);
        }
    } catch (error) {
        console.log('❌ Signup Error:', error.message);
    }

    // Test 3: Login
    console.log('\n3. Testing User Login...');
    const loginData = {
        email: 'test@eliterentals.com',
        password: 'TestPass123'
    };

    try {
        const loginResponse = await fetch(`${API_BASE_URL}/auth/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(loginData)
        });
        const loginResult = await loginResponse.json();
        
        if (loginResult.success) {
            console.log('✅ Login Successful:', loginResult.message);
            console.log('   User Name:', loginResult.data.user.name);
            console.log('   Token received:', loginResult.data.token ? 'Yes' : 'No');
            
            // Test 4: Get Current User (Protected Route)
            console.log('\n4. Testing Protected Route (Get Current User)...');
            try {
                const meResponse = await fetch(`${API_BASE_URL}/auth/me`, {
                    method: 'GET',
                    headers: {
                        'Authorization': `Bearer ${loginResult.data.token}`,
                        'Content-Type': 'application/json',
                    }
                });
                const meResult = await meResponse.json();
                
                if (meResult.success) {
                    console.log('✅ Protected Route Access Successful');
                    console.log('   Current User:', meResult.data.user.name);
                } else {
                    console.log('❌ Protected Route Failed:', meResult.message);
                }
            } catch (error) {
                console.log('❌ Protected Route Error:', error.message);
            }
        } else {
            console.log('❌ Login Failed:', loginResult.message);
        }
    } catch (error) {
        console.log('❌ Login Error:', error.message);
    }

    console.log('\n🎉 Authentication API Testing Complete!');
}

// Run the test
testAuth().catch(console.error); 