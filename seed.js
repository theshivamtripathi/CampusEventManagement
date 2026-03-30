const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');
dotenv.config();

const User = require('../models/User');
const Event = require('../models/Event');

const connectDB = require('./db');

const events = [
  {
    title: 'Annual Tech Symposium 2024',
    description: 'Join us for the biggest tech event of the year featuring keynote speakers from top companies, workshops on AI, blockchain, and cloud computing. Network with industry professionals and fellow students.',
    category: 'tech',
    date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    endDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000 + 8 * 3600000),
    location: 'Main Auditorium',
    venue: 'Engineering Block A',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800',
    organizer: 'Computer Science Department',
    capacity: 500,
    tags: ['AI', 'Blockchain', 'Cloud', 'Networking'],
    status: 'upcoming',
  },
  {
    title: 'Cultural Fest: Colours of Unity',
    description: 'Celebrate diversity through music, dance, art, and food from across the globe. A two-day festival featuring performances, exhibitions, and cultural exchanges.',
    category: 'cultural',
    date: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
    endDate: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000),
    location: 'College Ground',
    venue: 'Open Amphitheatre',
    image: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=800',
    organizer: 'Student Cultural Committee',
    capacity: 2000,
    tags: ['Music', 'Dance', 'Food', 'Art'],
    status: 'upcoming',
  },
  {
    title: 'Hackathon: Build for Tomorrow',
    description: '24-hour coding marathon where teams compete to build innovative solutions for real-world problems. Prizes worth $5000 to be won. Food and beverages provided.',
    category: 'tech',
    date: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000),
    endDate: new Date(Date.now() + 11 * 24 * 60 * 60 * 1000),
    location: 'Innovation Lab',
    venue: 'Tech Hub, 3rd Floor',
    image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800',
    organizer: 'IEEE Student Branch',
    capacity: 200,
    tags: ['Coding', 'Innovation', 'Competition', 'Prizes'],
    status: 'upcoming',
  },
  {
    title: 'Inter-College Basketball Tournament',
    description: 'Annual inter-college basketball championship. 16 teams from across the state competing for the coveted trophy. Come cheer for our home team!',
    category: 'sports',
    date: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
    endDate: new Date(Date.now() + 6 * 24 * 60 * 60 * 1000),
    location: 'Sports Complex',
    venue: 'Indoor Basketball Court',
    image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=800',
    organizer: 'Sports Department',
    capacity: 800,
    tags: ['Basketball', 'Tournament', 'Sports', 'Championship'],
    status: 'upcoming',
  },
  {
    title: 'Web Development Bootcamp',
    description: 'Intensive 2-day workshop covering modern web development with React, Node.js, and MongoDB. Perfect for beginners and intermediate developers looking to level up.',
    category: 'workshop',
    date: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
    endDate: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000),
    location: 'Computer Lab 1',
    venue: 'IT Block',
    image: 'https://images.unsplash.com/photo-1517180102446-f3ece451e9d8?w=800',
    organizer: 'Web Dev Club',
    capacity: 60,
    tags: ['React', 'NodeJS', 'MongoDB', 'Hands-on'],
    status: 'upcoming',
  },
  {
    title: 'Research Paper Presentation Day',
    description: 'Students present their research papers to faculty and industry experts. Best papers get published in the college journal and winners receive certificates.',
    category: 'academic',
    date: new Date(Date.now() + 20 * 24 * 60 * 60 * 1000),
    endDate: new Date(Date.now() + 20 * 24 * 60 * 60 * 1000 + 6 * 3600000),
    location: 'Seminar Hall',
    venue: 'Administrative Block',
    image: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=800',
    organizer: 'Academic Council',
    capacity: 300,
    tags: ['Research', 'Academic', 'Presentation', 'Publication'],
    status: 'upcoming',
  },
];

const seed = async () => {
  try {
    await connectDB();
    await User.deleteMany({});
    await Event.deleteMany({});

    const hashedPassword = await bcrypt.hash('admin123', 10);
    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@campus.edu',
      password: hashedPassword,
      role: 'admin',
      studentId: 'ADMIN001',
      department: 'Administration',
    });

    const studentPassword = await bcrypt.hash('student123', 10);
    await User.create({
      name: 'John Doe',
      email: 'john@campus.edu',
      password: studentPassword,
      role: 'student',
      studentId: 'STU2024001',
      department: 'Computer Science',
    });

    const seededEvents = events.map(e => ({ ...e, createdBy: admin._id }));
    await Event.insertMany(seededEvents);

    console.log('✅ Database seeded successfully!');
    console.log('👤 Admin: admin@campus.edu / admin123');
    console.log('👤 Student: john@campus.edu / student123');
    process.exit(0);
  } catch (err) {
    console.error('Seed error:', err);
    process.exit(1);
  }
};

seed();