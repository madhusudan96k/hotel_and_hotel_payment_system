require('dotenv').config();
const mongoose = require('mongoose');
const dayjs = require('dayjs');

const User = require('../models/User');
const MenuItem = require('../models/MenuItem');
const Table = require('../models/Table');
const Order = require('../models/Order');
const Bill = require('../models/Bill');
const Payment = require('../models/Payment');

const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/vrundavan_restaurant';

const menuItems = [
  { name: 'Paneer Tikka', category: 'Starters', price: 220, description: 'Smoky cottage cheese cubes with peppers and mint chutney.', isBestseller: true },
  { name: 'Veg Spring Rolls', category: 'Starters', price: 150, description: 'Crisp rolls filled with fresh vegetables and mild spices.' },
  { name: 'Hara Bhara Kebab', category: 'Starters', price: 180, description: 'Spinach, peas and potato kebabs served with green chutney.' },
  { name: 'Masala Dosa', category: 'South Indian', price: 120, description: 'Crisp dosa with potato masala, sambar and chutneys.', isBestseller: true },
  { name: 'Idli Sambar', category: 'South Indian', price: 90, description: 'Steamed rice cakes with homestyle sambar.' },
  { name: 'Mysore Uttapam', category: 'South Indian', price: 140, description: 'Thick uttapam with Mysore masala and vegetable topping.' },
  { name: 'Dal Makhani', category: 'North Indian', price: 200, description: 'Slow cooked black lentils finished with butter and cream.', isBestseller: true },
  { name: 'Paneer Butter Masala', category: 'North Indian', price: 250, description: 'Paneer in rich tomato cashew gravy.' },
  { name: 'Butter Naan', category: 'North Indian', price: 50, description: 'Soft tandoor bread brushed with butter.' },
  { name: 'Veg Manchurian', category: 'Chinese', price: 180, description: 'Vegetable dumplings tossed in tangy Manchurian sauce.', isBestseller: true },
  { name: 'Hakka Noodles', category: 'Chinese', price: 160, description: 'Wok tossed noodles with crunchy vegetables.' },
  { name: 'Chilli Paneer', category: 'Chinese', price: 210, description: 'Paneer cubes tossed with capsicum and chilli garlic sauce.' },
  { name: 'Chole Bhature', category: 'Punjabi', price: 150, description: 'Spiced chickpeas with fluffy fried bhature.', isBestseller: true },
  { name: 'Rajma Chawal', category: 'Punjabi', price: 140, description: 'Kidney bean curry served with steamed rice.' },
  { name: 'Mango Lassi', category: 'Beverages', price: 80, description: 'Chilled mango yogurt drink.', isBestseller: true },
  { name: 'Fresh Lime Soda', category: 'Beverages', price: 60, description: 'Sweet, salty or mixed lime soda.' },
  { name: 'Filter Coffee', category: 'Beverages', price: 60, description: 'Classic South Indian filter coffee.' },
  { name: 'Gulab Jamun', category: 'Desserts', price: 80, description: 'Warm milk dumplings in rose cardamom syrup.', isBestseller: true },
  { name: 'Rasmalai', category: 'Desserts', price: 110, description: 'Soft chenna patties soaked in saffron milk.' },
  { name: 'Gajar Halwa', category: 'Desserts', price: 100, description: 'Carrot pudding with ghee and dry fruits.' },
  { name: 'Veg Cheese Garlic Bread', category: 'Starters', price: 180, description: 'Toasted garlic bread topped with melted cheese and herbs.', isBestseller: true },
  { name: 'Mushroom 65', category: 'Starters', price: 190, description: 'Crunchy mushrooms tossed in a spicy South Indian-style masala.' },
  { name: 'Veg Biryani', category: 'North Indian', price: 240, description: 'Aromatic basmati rice with mixed vegetables and spices.' },
  { name: 'Paneer Tawa Masala', category: 'North Indian', price: 260, description: 'Paneer cubes cooked in onion tomato masala on a tawa.' },
  { name: 'Schezwan Fried Rice', category: 'Chinese', price: 180, description: 'Spicy fried rice tossed with vegetables and sauces.' },
  { name: 'Aloo Paratha', category: 'Punjabi', price: 130, description: 'Stuffed whole wheat flatbread served with yogurt and pickle.' },
  { name: 'Masala Puri', category: 'Punjabi', price: 120, description: 'Crispy puris served with spicy potato curry.' },
  { name: 'Pineapple Juice', category: 'Beverages', price: 90, description: 'Fresh pineapple juice with a burst of sweetness.' },
  { name: 'Dry Fruit Rabri', category: 'Desserts', price: 140, description: 'Creamy sweet dish with nuts and saffron.' },
];

const customerBills = [
  { customerName: 'Ramesh Patel', mobileNumber: '9876543210', tableNumber: 3, daysAgo: 0, paymentStatus: 'paid', paymentMethod: 'upi', items: [['Dal Makhani', 2], ['Butter Naan', 4], ['Mango Lassi', 2]] },
  { customerName: 'Priya Shah', mobileNumber: '9824012345', tableNumber: 7, daysAgo: 0, paymentStatus: 'pending', paymentMethod: 'upi', items: [['Paneer Tikka', 1], ['Masala Dosa', 2], ['Fresh Lime Soda', 2]] },
  { customerName: 'Vijay Kumar', mobileNumber: '9090901234', tableNumber: 1, daysAgo: 1, paymentStatus: 'paid', paymentMethod: 'cash', items: [['Veg Manchurian', 1], ['Hakka Noodles', 2], ['Gulab Jamun', 2]] },
  { customerName: 'Neha Mehta', mobileNumber: '9988776655', tableNumber: 5, daysAgo: 2, paymentStatus: 'paid', paymentMethod: 'card', items: [['Paneer Butter Masala', 2], ['Butter Naan', 6], ['Rasmalai', 2]] },
  { customerName: 'Amit Joshi', mobileNumber: '9123456789', tableNumber: 9, daysAgo: 3, paymentStatus: 'paid', paymentMethod: 'upi', items: [['Chole Bhature', 3], ['Mango Lassi', 3]] },
  { customerName: 'Kavita Desai', mobileNumber: '9000011111', tableNumber: 4, daysAgo: 4, paymentStatus: 'paid', paymentMethod: 'cash', items: [['Idli Sambar', 3], ['Filter Coffee', 3], ['Gajar Halwa', 1]] },
  { customerName: 'Sanjay Rao', mobileNumber: '9888800001', tableNumber: 8, daysAgo: 5, paymentStatus: 'paid', paymentMethod: 'upi', items: [['Chilli Paneer', 1], ['Hakka Noodles', 2], ['Fresh Lime Soda', 2]] },
  { customerName: 'Minal Trivedi', mobileNumber: '9555512345', tableNumber: 2, daysAgo: 6, paymentStatus: 'paid', paymentMethod: 'card', items: [['Masala Dosa', 2], ['Mysore Uttapam', 1], ['Filter Coffee', 2]] },
];

const liveOrders = [
  { customerName: 'Harsh Shah', tableNumber: 6, status: 'preparing', notes: 'Less spicy', items: [['Paneer Tikka', 1], ['Paneer Butter Masala', 1], ['Butter Naan', 3]] },
  { customerName: 'Meera Iyer', tableNumber: 10, status: 'ready', notes: 'Serve coffee after food', items: [['Masala Dosa', 2], ['Filter Coffee', 2]] },
  { customerName: 'Walk-in Customer', tableNumber: 11, status: 'pending', notes: '', items: [['Veg Spring Rolls', 2], ['Fresh Lime Soda', 2]] },
];

const calcBill = (items, menuByName) => {
  const billItems = items.map(([name, quantity]) => {
    const menuItem = menuByName.get(name);
    const subtotal = menuItem.price * quantity;
    return {
      menuItemId: menuItem._id,
      name: menuItem.name,
      category: menuItem.category,
      price: menuItem.price,
      quantity,
      subtotal,
    };
  });
  const subtotal = billItems.reduce((sum, item) => sum + item.subtotal, 0);
  const gstRate = Number(process.env.GST_RATE) || 5;
  const gstAmount = Number(((subtotal * gstRate) / 100).toFixed(2));
  const grandTotal = Number((subtotal + gstAmount).toFixed(2));
  return { items: billItems, subtotal, gstRate, gstAmount, grandTotal };
};

const seed = async () => {
  await mongoose.connect(mongoUri);

  let admin = await User.findOne({ email: 'admin@vrundavan.com' });
  if (!admin) admin = new User({ email: 'admin@vrundavan.com' });
  admin.name = 'Admin';
  admin.password = 'admin123';
  admin.markModified('password');
  admin.role = 'admin';
  admin.isActive = true;
  await admin.save();

  let staff = await User.findOne({ email: 'staff@vrundavan.com' });
  if (!staff) staff = new User({ email: 'staff@vrundavan.com' });
  staff.name = 'Staff';
  staff.password = 'staff123';
  staff.markModified('password');
  staff.role = 'staff';
  staff.isActive = true;
  await staff.save();

  for (const item of menuItems) {
    await MenuItem.findOneAndUpdate(
      { name: item.name },
      { ...item, isVeg: true, isAvailable: true },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );
  }

  for (let i = 1; i <= 12; i += 1) {
    await Table.findOneAndUpdate(
      { tableNumber: i },
      {
        tableNumber: i,
        capacity: i <= 4 ? 2 : i <= 8 ? 4 : 6,
        location: i <= 6 ? 'Main Hall' : 'Garden Area',
      },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );
  }

  const menu = await MenuItem.find({});
  const menuByName = new Map(menu.map((item) => [item.name, item]));

  const existingDemoBills = await Bill.countDocuments({ invoiceNumber: /^DEMO-/ });
  if (existingDemoBills === 0) {
    for (let index = 0; index < customerBills.length; index += 1) {
      const sample = customerBills[index];
      const totals = calcBill(sample.items, menuByName);
      const createdAt = dayjs().subtract(sample.daysAgo, 'day').hour(13 + (index % 6)).minute(10 + index).toDate();
      const bill = await Bill.create({
        invoiceNumber: `DEMO-${dayjs(createdAt).format('YYYYMMDD')}-${String(index + 1).padStart(4, '0')}`,
        customerName: sample.customerName,
        mobileNumber: sample.mobileNumber,
        tableNumber: sample.tableNumber,
        ...totals,
        paymentStatus: sample.paymentStatus,
        paymentMethod: sample.paymentMethod,
        transactionId: sample.paymentStatus === 'paid' ? `TXNDEMO${String(index + 1).padStart(4, '0')}` : '',
        createdBy: admin._id,
        paidAt: sample.paymentStatus === 'paid' ? createdAt : undefined,
        createdAt,
        updatedAt: createdAt,
      });

      if (sample.paymentStatus === 'paid') {
        await Payment.create({
          billId: bill._id,
          invoiceNumber: bill.invoiceNumber,
          amount: bill.grandTotal,
          transactionId: bill.transactionId,
          method: sample.paymentMethod,
          status: 'completed',
          customerName: bill.customerName,
          mobileNumber: bill.mobileNumber,
          processedBy: admin._id,
          createdAt,
          updatedAt: createdAt,
        });
      }
    }
  }

  const existingDemoOrders = await Order.countDocuments({ notes: /^DEMO:/ });
  if (existingDemoOrders === 0) {
    for (const sample of liveOrders) {
      const orderItems = sample.items.map(([name, quantity]) => {
        const menuItem = menuByName.get(name);
        return {
          menuItem: menuItem._id,
          name: menuItem.name,
          price: menuItem.price,
          quantity,
          subtotal: menuItem.price * quantity,
        };
      });
      const totalAmount = orderItems.reduce((sum, item) => sum + item.subtotal, 0);
      const table = await Table.findOne({ tableNumber: sample.tableNumber });
      const order = await Order.create({
        tableId: table._id,
        tableNumber: sample.tableNumber,
        customerName: sample.customerName,
        items: orderItems,
        status: sample.status,
        totalAmount,
        notes: `DEMO: ${sample.notes}`,
        servedBy: staff._id,
      });
      await Table.findByIdAndUpdate(table._id, { status: 'occupied', currentOrderId: order._id });
    }
  }

  await Table.findOneAndUpdate({ tableNumber: 7 }, { status: 'billing-pending' });

  console.log('Demo data ready: menu, tables, bills, payments, orders, admin and staff users.');
  console.log('Admin: admin@vrundavan.com / admin123');
  console.log('Staff: staff@vrundavan.com / staff123');
  await mongoose.disconnect();
};

seed().catch(async (err) => {
  console.error(err);
  await mongoose.disconnect();
  process.exit(1);
});
