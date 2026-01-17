// Test script to verify the admin API endpoint
const express = require('express');
const axios = require('axios');
const adminController = require('./controllers/adminController');
const Member = require('./models/Member');

async function testCreateMember() {
  try {
    console.log('🧪 Testing createMember controller directly...\n');
    
    // Test the Member.create method directly
    const testMemberData = {
      bookcardnumber: 'BK-TEST-' + Date.now(),
      idnumber: 'ID-TEST-' + Date.now(),
      name: 'Direct Test Member',
      email: 'direct-test-' + Date.now() + '@example.com',
      password: 'default123',
      phone: '0712345678'
    };
    
    console.log('📝 Test data:', testMemberData);
    console.log('\n📤 Attempting to create member...');
    
    const result = await Member.create(testMemberData);
    console.log('✅ Member created successfully!');
    console.log('Result:', result);
    
    // Verify it was created
    const created = await Member.findById(testMemberData.bookcardnumber);
    console.log('\n✅ Member verified in database:');
    console.log('  - Name:', created.name);
    console.log('  - Email:', created.email);
    console.log('  - Book Card:', created.bookcardnumber);
    console.log('  - ID Number:', created.idnumber);
    
    // Clean up
    await Member.delete(testMemberData.bookcardnumber);
    console.log('\n✅ Test member cleaned up');
    
    process.exit(0);
    
  } catch (error) {
    console.error('❌ Error:', error.message);
    console.error('Stack:', error.stack);
    process.exit(1);
  }
}

testCreateMember();
