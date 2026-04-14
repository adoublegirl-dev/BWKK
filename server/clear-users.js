const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

async function main() {
  console.log('正在删除所有用户...')
  
  const result = await prisma.user.deleteMany({})
  console.log(`已删除 ${result.count} 个用户`)
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect())
