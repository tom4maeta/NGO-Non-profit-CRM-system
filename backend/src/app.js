const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const errorHandler = require('./config/middleware/errorHandler');


const authRoutes      = require('./modules/auth/auth.routes');
const contactRoutes   = require('./modules/contacts/contacts.routes');
const donationRoutes  = require('./modules/donations/donations.routes');
const campaignRoutes  = require('./modules/campaigns/campaigns.routes');
const eventRoutes     = require('./modules/events/events.routes');
const volunteerRoutes = require('./modules/volunteers/volunteers.routes');
const dashboardRoutes = require('./modules/dashboard/dashboard.routes');

const adminRoutes     = require('./modules/admin/admin.routes');   


let roleRoutes = null;
try {
  roleRoutes = require('./modules/roles/roles.routes');
} catch (err) {
  if (err.code !== 'MODULE_NOT_FOUND') throw err;
  console.warn('Roles module not found – /api/roles will not be available.');
}


const app = express();


app.use((req, res, next) => {
  console.log('[app] ', req.method, req.originalUrl);
  next();
});


app.use(helmet());
app.use(cors());
app.use(express.json());


const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,   
  max: 20,                     
  standardHeaders: true,
  legacyHeaders: false,
});
app.use('/api/auth', authLimiter);


app.use('/api/auth',      authRoutes);
app.use('/api/contacts',  contactRoutes);
app.use('/api/donations', donationRoutes);
app.use('/api/campaigns', campaignRoutes);
app.use('/api/events',    eventRoutes);            
app.use('/api/volunteers', volunteerRoutes);
app.use('/api/dashboard', dashboardRoutes);

app.use('/api/admin', adminRoutes);                


if (roleRoutes) {
  app.use('/api/roles', roleRoutes);
}

app.get('/', (req, res) => res.send('Non-Profit-Organization CRM System API Running'));

app.use(errorHandler);

module.exports = app;