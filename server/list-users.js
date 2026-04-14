const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

async function main() {
  console.log('=== 用户列表 ===')
  const users = await prisma.user.findMany({
    select: { id: true, email: true, nickname: true, createdAt: true }
  })
  
  if (users.length === 0) {
    console.log('没有用户')
  } else {
    users.forEach(u => {
      console.log(`ID: ${u.id}`)
      console.log(`  邮箱: ${u.email || '未设置'}`)
      console.log(`  昵称: ${u.nickname || '未设置'}`)
      console.log(`  创建时间: ${u.createdAt}`)
      console.log('---')
    })
  }
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect())
