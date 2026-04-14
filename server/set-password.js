const bcrypt = require('bcryptjs');
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  const hash = await bcrypt.hash('Test123456', 10);
  await prisma.user.update({
    where: { email: 'adoublegirl@163.com' },
    data: { password: hash }
  });
  console.log('Password set: Test123456 for adoublegirl@163.com');
}

main()
  .then(() => prisma.$disconnect())
  .catch(e => { console.error(e); prisma.$disconnect(); });
