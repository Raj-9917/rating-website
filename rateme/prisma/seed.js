/* eslint-disable @typescript-eslint/no-require-imports */
require('dotenv').config();
const { PrismaClient } = require('@prisma/client');
const { PrismaPg } = require('@prisma/adapter-pg');
const { Pool } = require('pg');
const crypto = require('crypto');

function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.pbkdf2Sync(password, salt, 1000, 64, 'sha512').toString("hex");
  return `${salt}:${hash}`;
}

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
});

const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log('🌱 Start seeding database...');

  // 1. Clean existing records (Optional - clean up in reverse order of relationships)
  await prisma.analyticsEvent.deleteMany({});
  await prisma.orderItem.deleteMany({});
  await prisma.order.deleteMany({});
  await prisma.review.deleteMany({});
  await prisma.qRCode.deleteMany({});
  await prisma.table.deleteMany({});
  await prisma.menuItem.deleteMany({});
  await prisma.category.deleteMany({});
  await prisma.menu.deleteMany({});
  await prisma.branch.deleteMany({});
  await prisma.business.deleteMany({});
  await prisma.user.deleteMany({});

  // 2. Seed Owner User (matching our test account)
  const hashedPassword = hashPassword('password123');
  const owner = await prisma.user.create({
    data: {
      email: 'test@test.com',
      name: 'Priya Sharma',
      role: 'BUSINESS_OWNER',
      phone: '9876543210',
      emailVerified: true,
      passwordHash: hashedPassword,
    },
  });
  console.log(`- Created Owner User: ${owner.email}`);

  // 3. Seed Business
  const business = await prisma.business.create({
    data: {
      ownerId: owner.id,
      name: 'Spice Garden',
      slug: 'spice-garden',
      description: 'Premium authentic Indian dining & grill cafe.',
      type: 'RESTAURANT',
      logoUrl: '',
      coverUrl: '',
      googleReviewLink: 'https://g.page/r/spice-garden-mumbai/review',
      website: 'https://spicegarden.com',
      phone: '9876543210',
      email: 'contact@spicegarden.com',
    },
  });
  console.log(`- Created Business: ${business.name}`);

  // 4. Seed Branch
  const branch = await prisma.branch.create({
    data: {
      businessId: business.id,
      name: 'Mumbai Flagship',
      address: '12, Linking Road, Bandra West',
      city: 'Mumbai',
      state: 'Maharashtra',
      country: 'India',
      zip: '400050',
      phone: '9876543210',
    },
  });
  console.log(`- Created Branch: ${branch.name}`);

  // 5. Seed Tables (1 to 8)
  const tables = [];
  for (let i = 1; i <= 8; i++) {
    const table = await prisma.table.create({
      data: {
        branchId: branch.id,
        name: `Table ${i}`,
        number: i,
        capacity: i % 2 === 0 ? 4 : 2,
      },
    });
    tables.push(table);
  }
  console.log(`- Created ${tables.length} tables`);

  // 6. Seed Menus
  const menu = await prisma.menu.create({
    data: {
      branchId: branch.id,
      name: 'Main Dining Menu',
      description: 'Lunch, dinner, and premium kebabs',
    },
  });
  console.log(`- Created Menu: ${menu.name}`);

  // 7. Seed Categories
  const catStarters = await prisma.category.create({
    data: {
      menuId: menu.id,
      name: 'Starters & Kebabs',
      sortOrder: 1,
    },
  });
  const catMains = await prisma.category.create({
    data: {
      menuId: menu.id,
      name: 'Mains Curries',
      sortOrder: 2,
    },
  });
  const catBreads = await prisma.category.create({
    data: {
      menuId: menu.id,
      name: 'Indian Breads',
      sortOrder: 3,
    },
  });
  const catDrinks = await prisma.category.create({
    data: {
      menuId: menu.id,
      name: 'Drinks & Mocktails',
      sortOrder: 4,
    },
  });
  console.log('- Created Menu Categories');

  // 8. Seed Menu Items
  const items = [
    // Starters
    { name: 'Chicken Tikka', description: 'Classic spiced charcoal grilled chicken breast.', price: 329.00, categoryId: catStarters.id, featured: true, dietaryTags: ['Non-Veg', 'Spicy'] },
    { name: 'Paneer Tikka', description: 'Clay oven grilled cottage cheese with bell peppers.', price: 249.00, categoryId: catStarters.id, featured: true, dietaryTags: ['Veg'] },
    { name: 'Crispy Corn', description: 'Sweet corn kernels tossed with spices and green chillies.', price: 199.00, categoryId: catStarters.id, dietaryTags: ['Veg'] },
    
    // Mains
    { name: 'Butter Paneer Masala', description: 'Cottage cheese in rich tomato cashew gravy.', price: 279.00, categoryId: catMains.id, featured: true, dietaryTags: ['Veg'] },
    { name: 'Hyderabadi Biryani', description: 'Aromatic basmati rice layered with spiced chicken and herbs.', price: 299.00, categoryId: catMains.id, featured: true, dietaryTags: ['Non-Veg', 'Spicy'] },
    { name: 'Dal Makhani', description: 'Slow cooked black lentils with cream and butter.', price: 229.00, categoryId: catMains.id, dietaryTags: ['Veg'] },

    // Breads
    { name: 'Butter Naan', description: 'Freshly baked tandoori wheat bread with butter.', price: 59.00, categoryId: catBreads.id, dietaryTags: ['Veg'] },
    { name: 'Garlic Naan', description: 'Tandoori bread flavored with fresh minced garlic and herbs.', price: 69.00, categoryId: catBreads.id, dietaryTags: ['Veg'] },

    // Drinks
    { name: 'Masala Lassi', description: 'Traditional churned yoghurt drink flavored with ground spices.', price: 99.00, categoryId: catDrinks.id, dietaryTags: ['Veg'] },
    { name: 'Fresh Lime Soda', description: 'Lime juice served sweet or salted with carbonated soda.', price: 79.00, categoryId: catDrinks.id, dietaryTags: ['Veg'] },
  ];

  const seededItems = [];
  for (const item of items) {
    const dbItem = await prisma.menuItem.create({
      data: {
        categoryId: item.categoryId,
        name: item.name,
        description: item.description,
        price: item.price,
        dietaryTags: item.dietaryTags,
        featured: item.featured || false,
      },
    });
    seededItems.push(dbItem);
  }
  console.log(`- Seeded ${seededItems.length} menu items`);

  // 9. Seed QR Codes
  const qrMenu = await prisma.qRCode.create({
    data: {
      businessId: business.id,
      branchId: branch.id,
      type: 'MENU',
      targetUrl: `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/menu/${business.slug}`,
      shortCode: 'menu-mumbai',
    },
  });
  const qrReview = await prisma.qRCode.create({
    data: {
      businessId: business.id,
      branchId: branch.id,
      type: 'REVIEW',
      targetUrl: `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/review/${business.slug}`,
      shortCode: 'review-mumbai',
    },
  });
  console.log('- Created QR Codes');

  // 10. Seed Analytics Scan Events
  const scanDates = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const scanCounts = [145, 232, 186, 298, 345, 412, 389];
  const reviewCounts = [24, 38, 31, 45, 52, 67, 58];

  for (let i = 0; i < scanDates.length; i++) {
    // We will save aggregated dates by mapping days to dates
    const date = new Date();
    date.setDate(date.getDate() - (scanDates.length - i - 1));
    
    // Seed scan events
    for (let s = 0; s < Math.floor(scanCounts[i] / 10); s++) {
      await prisma.analyticsEvent.create({
        data: {
          branchId: branch.id,
          qrCodeId: qrMenu.id,
          eventType: 'QR_SCAN',
          city: 'Mumbai',
          country: 'India',
          createdAt: date,
        },
      });
    }

    // Seed review events
    for (let r = 0; r < Math.floor(reviewCounts[i] / 5); r++) {
      await prisma.analyticsEvent.create({
        data: {
          branchId: branch.id,
          qrCodeId: qrReview.id,
          eventType: 'REVIEW_SUBMIT',
          city: 'Mumbai',
          country: 'India',
          createdAt: date,
        },
      });
    }
  }
  console.log('- Seeded scan and review analytics events');

  // 11. Seed Reviews
  const reviews = [
    { rating: 5, content: 'Amazing food and quick service! Will definitely come back.', foodRating: 5, serviceRating: 5, ambienceRating: 5, postedToGoogle: true, name: 'Ananya R.' },
    { rating: 4, content: 'Great ambience. Food was good but slightly overpriced.', foodRating: 4, serviceRating: 4, ambienceRating: 5, name: 'Vikram S.' },
    { rating: 5, content: 'Best biryani in town! The staff was very friendly.', foodRating: 5, serviceRating: 5, ambienceRating: 4, postedToGoogle: true, name: 'Priya M.' },
    { rating: 3, content: 'Food was decent. Service could be faster during peak hours.', foodRating: 3, serviceRating: 3, ambienceRating: 4, name: 'Rahul K.' },
  ];

  for (const rev of reviews) {
    // Create an anonymous review
    await prisma.review.create({
      data: {
        branchId: branch.id,
        rating: rev.rating,
        content: rev.content,
        foodRating: rev.foodRating,
        serviceRating: rev.serviceRating,
        ambienceRating: rev.ambienceRating,
        postedToGoogle: rev.postedToGoogle || false,
        source: rev.postedToGoogle ? 'GOOGLE' : 'INTERNAL',
        customerName: rev.name, // We will map custom meta fields or custom customer names if supported
      },
    });
  }
  console.log('- Seeded customer reviews');

  // 12. Seed Orders & Order Items
  const orderItemsData = [
    [
      { name: 'Hyderabadi Biryani', qty: 2, price: 299.00 },
      { name: 'Butter Paneer Masala', qty: 1, price: 279.00 },
    ],
    [
      { name: 'Butter Naan', qty: 3, price: 59.00 },
      { name: 'Dal Makhani', qty: 1, price: 229.00 },
    ],
    [
      { name: 'Chicken Tikka', qty: 1, price: 329.00 },
    ]
  ];

  const orderCustomers = [
    { name: 'Rohan M.', phone: '9876543210', table: tables[3], mode: 'DINE_IN', status: 'PREPARING', paymentStatus: 'PAID' },
    { name: 'Priya Sharma', phone: '9988776655', table: tables[1], mode: 'ONLINE_PAYMENT', status: 'READY', paymentStatus: 'PAID' },
    { name: 'Amit Verma', phone: '9898989898', table: null, mode: 'PICKUP', status: 'PENDING', paymentStatus: 'PENDING' },
  ];

  for (let idx = 0; idx < orderCustomers.length; idx++) {
    const cust = orderCustomers[idx];
    const itemData = orderItemsData[idx];
    
    // Calculate total
    const subtotal = itemData.reduce((sum, item) => sum + (item.price * item.qty), 0);
    const tax = Math.round(subtotal * 0.05); // 5% GST
    const total = subtotal + tax;

    const order = await prisma.order.create({
      data: {
        branchId: branch.id,
        orderNumber: `#ORD-284${7 - idx}`,
        mode: cust.mode,
        status: cust.status,
        paymentStatus: cust.paymentStatus,
        subtotal: subtotal,
        tax: tax,
        total: total,
        customerName: cust.name,
        customerPhone: cust.phone,
        tableId: cust.table ? cust.table.id : null,
        notes: idx === 0 ? 'Make the biryani extra spicy. No onions in the salad.' : null,
      },
    });

    for (const item of itemData) {
      // Find corresponding seeded menu item
      const menuItem = seededItems.find(si => si.name === item.name);
      if (menuItem) {
        await prisma.orderItem.create({
          data: {
            orderId: order.id,
            menuItemId: menuItem.id,
            quantity: item.qty,
            price: item.price,
          },
        });
      }
    }
  }
  console.log('- Seeded orders and order line items');

  console.log('🌱 Seeding database completed successfully!');
}

main()
  .catch((e) => {
    console.error('Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
