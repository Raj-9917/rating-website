import { pgTable, pgEnum, text, varchar, integer, timestamp, uuid, boolean, jsonb } from 'drizzle-orm/pg-core';

// Enums
export const UserRole = pgEnum('user_role', ['SUPER_ADMIN', 'BUSINESS_OWNER', 'STAFF', 'CUSTOMER']);
export const BusinessType = pgEnum('business_type', ['RESTAURANT', 'CAFE', 'HOTEL', 'SALON', 'RETAIL', 'OTHER']);
export const MenuTheme = pgEnum('menu_theme', ['LIGHT', 'DARK', 'AUTO']);
export const ItemAvailability = pgEnum('item_availability', ['AVAILABLE', 'OUT_OF_STOCK', 'COMING_SOON']);
export const QRType = pgEnum('qr_type', ['MENU', 'REVIEW', 'FEEDBACK', 'TABLE']);
export const ReviewStatus = pgEnum('review_status', ['VISIBLE', 'HIDDEN_BY_ADMIN', 'FLAGGED']);
export const ReviewSource = pgEnum('review_source', ['INTERNAL', 'GOOGLE']);

// Tables
export const users = pgTable('users', {
  id: uuid('id').defaultRandom().primaryKey(),
  email: varchar('email', { length: 255 }).notNull(),
  name: varchar('name', { length: 255 }).notNull(),
  password_hash: text('password_hash'),
  role: UserRole('role').default('CUSTOMER').notNull(),
  email_verified: boolean('email_verified').default(false).notNull(),
  phone: text('phone'),
  avatar_url: text('avatar_url'),
  supabase_auth_id: uuid('supabase_auth_id'),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull(),
});

export const businesses = pgTable('businesses', {
  id: uuid('id').defaultRandom().primaryKey(),
  owner_id: uuid('owner_id').notNull(),
  name: varchar('name', { length: 255 }).notNull(),
  slug: varchar('slug', { length: 255 }).notNull(),
  description: text('description'),
  type: BusinessType('type').default('RESTAURANT').notNull(),
  logo_url: text('logo_url'),
  cover_url: text('cover_url'),
  google_review_link: text('google_review_link'),
  website: text('website'),
  phone: text('phone'),
  email: text('email'),
  settings: jsonb('settings'),
  active: boolean('active').default(true).notNull(),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull(),
});

export const branches = pgTable('branches', {
  id: uuid('id').defaultRandom().primaryKey(),
  business_id: uuid('business_id').notNull(),
  name: varchar('name', { length: 255 }).notNull(),
  address: text('address'),
  city: text('city'),
  state: text('state'),
  country: text('country'),
  zip: text('zip'),
  phone: text('phone'),
  active: boolean('active').default(true).notNull(),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull(),
});

export const menus = pgTable('menus', {
  id: uuid('id').defaultRandom().primaryKey(),
  branch_id: uuid('branch_id').notNull(),
  name: varchar('name', { length: 255 }).notNull(),
  description: text('description'),
  active: boolean('active').default(true).notNull(),
  language: varchar('language', { length: 8 }).default('en').notNull(),
  theme: MenuTheme('theme').default('AUTO').notNull(),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull(),
});

export const categories = pgTable('categories', {
  id: uuid('id').defaultRandom().primaryKey(),
  menu_id: uuid('menu_id').notNull(),
  name: varchar('name', { length: 255 }).notNull(),
  description: text('description'),
  image_url: text('image_url'),
  sort_order: integer('sort_order').default(0).notNull(),
  active: boolean('active').default(true).notNull(),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull(),
});

export const menu_items = pgTable('menu_items', {
  id: uuid('id').defaultRandom().primaryKey(),
  category_id: uuid('category_id').notNull(),
  name: varchar('name', { length: 255 }).notNull(),
  description: text('description'),
  price: integer('price').notNull(),
  discount_price: integer('discount_price'),
  image_url: text('image_url'),
  dietary_tags: jsonb('dietary_tags'),
  availability: ItemAvailability('availability').default('AVAILABLE').notNull(),
  featured: boolean('featured').default(false).notNull(),
  sort_order: integer('sort_order').default(0).notNull(),
  active: boolean('active').default(true).notNull(),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull(),
});

export const qr_codes = pgTable('qr_codes', {
  id: uuid('id').defaultRandom().primaryKey(),
  business_id: uuid('business_id').notNull(),
  branch_id: uuid('branch_id'),
  table_id: uuid('table_id'),
  type: QRType('type').notNull(),
  target_url: varchar('target_url', { length: 2048 }).notNull(),
  short_code: varchar('short_code', { length: 64 }).notNull(),
  branding: jsonb('branding'),
  active: boolean('active').default(true).notNull(),
  expires_at: timestamp('expires_at'),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull(),
});

export const tables = pgTable('tables', {
  id: uuid('id').defaultRandom().primaryKey(),
  branch_id: uuid('branch_id').notNull(),
  name: varchar('name', { length: 255 }).notNull(),
  number: integer('number').notNull(),
  capacity: integer('capacity').default(4).notNull(),
  active: boolean('active').default(true).notNull(),
  created_at: timestamp('created_at').defaultNow().notNull(),
});

export const reviews = pgTable('reviews', {
  id: uuid('id').defaultRandom().primaryKey(),
  branch_id: uuid('branch_id').notNull(),
  customer_id: uuid('customer_id'),
  customer_name: varchar('customer_name', { length: 255 }),
  rating: integer('rating').notNull(),
  content: text('content'),
  posted_to_google: boolean('posted_to_google').default(false).notNull(),
  source: ReviewSource('source').default('INTERNAL').notNull(),
  status: ReviewStatus('status').default('VISIBLE').notNull(),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull(),
});

export const orders = pgTable('orders', {
  id: uuid('id').defaultRandom().primaryKey(),
  branch_id: uuid('branch_id').notNull(),
  customer_id: uuid('customer_id'),
  mode: varchar('mode', { length: 50 }).notNull(),
  status: varchar('status', { length: 50 }).notNull(),
  total: integer('total').notNull(),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull(),
});

export const order_items = pgTable('order_items', {
  id: uuid('id').defaultRandom().primaryKey(),
  order_id: uuid('order_id').notNull(),
  menu_item_id: uuid('menu_item_id').notNull(),
  quantity: integer('quantity').default(1).notNull(),
  price: integer('price').notNull(),
  discount_price: integer('discount_price'),
  special_instructions: text('special_instructions'),
});

export const payments = pgTable('payments', {
  id: uuid('id').defaultRandom().primaryKey(),
  order_id: uuid('order_id').notNull(),
  amount: integer('amount').notNull(),
  status: varchar('status', { length: 50 }).notNull(),
  payment_method: text('payment_method'),
  transaction_id: text('transaction_id'),
  created_at: timestamp('created_at').defaultNow().notNull(),
});

export const notifications = pgTable('notifications', {
  id: uuid('id').defaultRandom().primaryKey(),
  user_id: uuid('user_id').notNull(),
  type: varchar('type', { length: 50 }).notNull(),
  message: text('message').notNull(),
  read: boolean('read').default(false).notNull(),
  created_at: timestamp('created_at').defaultNow().notNull(),
});