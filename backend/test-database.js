const pool = require('./config/database');

async function testDatabase() {
  try {
    console.log('🔍 Testing database connection...');
    
    // Test 1: Check connection
    const connection = await pool.getConnection();
    console.log('✅ Database connection successful');
    
    // Test 2: Check if members table exists
    const [tables] = await connection.query(
      "SELECT TABLE_NAME FROM INFORMATION_SCHEMA.TABLES WHERE TABLE_SCHEMA = ? AND TABLE_NAME = ?",
      ['ndithini_db', 'members']
    );
    
    if (tables.length === 0) {
      console.log('❌ Members table does not exist');
      connection.release();
      return;
    }
    console.log('✅ Members table exists');
    
    // Test 3: Check table columns
    const [columns] = await connection.query('DESCRIBE members');
    console.log('\n📋 Members table columns:');
    columns.forEach(col => {
      console.log(`  - ${col.Field} (${col.Type}) ${col.Null === 'YES' ? 'NULLABLE' : 'NOT NULL'}`);
    });
    
    // Test 4: Check if idnumber column exists
    const idnumberCol = columns.find(col => col.Field === 'idnumber');
    if (idnumberCol) {
      console.log('\n✅ idnumber column exists');
    } else {
      console.log('\n⚠️  idnumber column MISSING - Run migration script!');
    }
    
    // Test 5: Test insert (dummy data, will fail but shows the flow)
    console.log('\n🧪 Testing member creation flow...');
    try {
      const testMember = {
        bookcardnumber: 'TEST-' + Date.now(),
        idnumber: 'ID-' + Date.now(),
        name: 'Test Member',
        email: 'test-' + Date.now() + '@example.com',
        password: 'test123',
        phone: '0712345678',
        address: 'Test Address'
      };
      
      const insertResult = await connection.execute(
        'INSERT INTO members (bookcardnumber, idnumber, name, email, password, phone, address) VALUES (?, ?, ?, ?, ?, ?, ?)',
        [testMember.bookcardnumber, testMember.idnumber, testMember.name, testMember.email, testMember.password, testMember.phone, testMember.address]
      );
      
      console.log('✅ Test member created successfully');
      console.log('   Book Card Number:', testMember.bookcardnumber);
      console.log('   ID Number:', testMember.idnumber);
      
      // Clean up - delete the test member
      await connection.execute('DELETE FROM members WHERE bookcardnumber = ?', [testMember.bookcardnumber]);
      console.log('✅ Test member cleaned up');
    } catch (insertError) {
      console.log('❌ Test member insertion failed');
      console.log('   Error:', insertError.message);
    }
    
    connection.release();
    
    console.log('\n✅ All tests completed');
    process.exit(0);
    
  } catch (error) {
    console.error('❌ Database Error:', error.message);
    console.error('Details:', error);
    process.exit(1);
  }
}

testDatabase();
