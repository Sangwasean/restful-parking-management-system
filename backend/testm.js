const bcrypt = require('bcrypt');

async function test() {
  const password = 'SecurePass123'; 
  const storedHash = '$2b$10$bCf0ZO/E7JVUC.nEjrrY5.FHT4ZkkpjFfwezgYF21u2AQuYszIPF2';
  
  const match = await bcrypt.compare(password, storedHash);
  console.log('Password Match:', match);
}

test();