// backend/seed.js

const mongoose = require('mongoose');
require('dotenv').config();
const Project = require('./models/Project');

const projects = [
  { title: 'Portfolio', description: 'Mera portfolio website', tech: ['React','Node'], link: '' },
  { title: 'Todo App', description: 'Simple todo app', tech: ['React'], link: '' }
];

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log('Connected for seeding...');
    await Project.deleteMany({});
    await Project.insertMany(projects);
    console.log('Seed done');
    process.exit(0);
  })
  .catch(err => { console.error('Seed error:', err); process.exit(1); });
