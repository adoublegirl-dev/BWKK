const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

async function main() {
  console.log('正在清理所有数据...\n')
  
  // 按依赖顺序删除（先删子表，后删父表）
  console.log('1. 删除帖子...')
  const posts = await prisma.post.deleteMany({})
  console.log(`   已删除 ${posts.count} 条帖子`)
  
  console.log('2. 删除订单...')
  const orders = await prisma.order.deleteMany({})
  console.log(`   已删除 ${orders.count} 条订单`)
  
  console.log('3. 删除交易记录...')
  const txns = await prisma.transaction.deleteMany({})
  console.log(`   已删除 ${txns.count} 条交易`)
  
  console.log('4. 删除信用记录...')
  const credits = await prisma.creditRecord.deleteMany({})
  console.log(`   已删除 ${credits.count} 条信用记录`)
  
  console.log('5. 删除用户...')
  const users = await prisma.user.deleteMany({})
  console.log(`   已删除 ${users.count} 个用户`)
  
  console.log('\n✅ 所有数据已清理完毕')
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect())
