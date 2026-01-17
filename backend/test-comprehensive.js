// Final comprehensive test
const pool = require('./config/database');
const Member = require('./models/Member');

async function comprehensiveTest() {
  try {
    console.log('═════════════════════════════════════════');
    console.log('🧪 COMPREHENSIVE ADD MEMBER TEST');
    console.log('═════════════════════════════════════════\n');
    
    // Test 1: Database connection
    console.log('1️⃣  Testing database connection...');
    const connection = await pool.getConnection();
    console.log('   ✅ Connected to database\n');
    connection.release();
    
    // Test 2: Check table structure
    console.log('2️⃣  Checking members table structure...');
    const [columns] = await pool.execute('DESCRIBE members');
    const hasIdNumber = columns.some(col => col.Field === 'idnumber');
    const hasStatus = columns.some(col => col.Field === 'status');
    
    if (!hasIdNumber) {
      console.log('   ❌ idnumber column missing!');
      return;
    }
    if (!hasStatus) {
      console.log('   ❌ status column missing!');
      return;
    }
    console.log('   ✅ All required columns present\n');
    
    // Test 3: Test Member.create directly
    console.log('3️⃣  Testing Member.create method...');
    const testData = {
      bookcardnumber: 'FINAL-TEST-' + Date.now(),
      idnumber: 'ID-FINAL-' + Date.now(),
      name: 'Final Test Member',
      email: 'final-test-' + Date.now() + '@test.com',
      phone: '0712345678',
      status: 'Active',
      password: 'default123'
    };
    
    console.log('   Input data:', testData);
    const result = await Member.create(testData);
    console.log('   ✅ Member created:', result);
    
    // Test 4: Verify the member exists
    console.log('\n4️⃣  Verifying member in database...');
    const member = await Member.findById(testData.bookcardnumber);
    if (!member) {
      console.log('   ❌ Member not found in database!');
      return;
    }
    console.log('   ✅ Member found:');
    console.log('      Book Card:', member.bookcardnumber);
    console.log('      ID Number:', member.idnumber);
    console.log('      Name:', member.name);
    console.log('      Email:', member.email);
    console.log('      Status:', member.status);
    
    // Test 5: Test search
    console.log('\n5️⃣  Testing search function...');
    const searchResults = await Member.search('Final Test');
    if (searchResults.length > 0) {
      console.log('   ✅ Search returned', searchResults.length, 'result(s)');
    } else {
      console.log('   ⚠️  Search returned no results');
    }
    
    // Test 6: Test getAll
    console.log('\n6️⃣  Testing getAll function...');
    const allMembers = await Member.getAll();
    console.log('   ✅ Found', allMembers.length, 'members in database');
    
    // Test 7: Clean up
    console.log('\n7️⃣  Cleaning up test data...');
    await Member.delete(testData.bookcardnumber);
    console.log('   ✅ Test member deleted\n');
    
    console.log('═════════════════════════════════════════');
    console.log('✅ ALL TESTS PASSED - ADD MEMBER READY!');
    console.log('═════════════════════════════════════════');
    
    process.exit(0);
    
  } catch (error) {
    console.error('\n❌ TEST FAILED');
    console.error('Error:', error.message);
    console.error('Stack:', error.stack);
    process.exit(1);
  }
}

comprehensiveTest();
