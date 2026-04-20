const bcrypt = require('bcryptjs');
(async () => {
  const hash = await bcrypt.hash('Password123!', 10);
  console.log(hash);
})();
