const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const dotenv = require('dotenv');

dotenv.config();

const connectDB = require('./config/db');
const { notFound, errorHandler } = require('./middleware/errorHandler');
const { attachRequestId } = require('./middleware/requestId');

const authRoutes = require('./routes/authRoutes');
const otpRoutes = require('./routes/otpRoutes');
const contactRoutes = require('./routes/contactRoutes');
const enquiryRoutes = require('./routes/leadRoutes'); // enquiries/leads unified
const landingLeadRoutes = require('./routes/landingLeadRoutes');
const blogRoutes = require('./routes/blogRoutes');
const faqRoutes = require('./routes/faqRoutes');
const heroRoutes = require('./routes/heroRoutes');
const testimonialRoutes = require('./routes/testimonialRoutes');
const newsletterRoutes = require('./routes/newsletterRoutes');
const medicineRoutes = require('./routes/medicineRoutes');
const callRoutes = require('./routes/callRoutes');
const uploadRoutes = require('./routes/uploadRoutes');
const mediaRoutes = require('./routes/mediaRoutes');
const dashboardRoutes = require('./routes/dashboardRoutes');
const trackRoutes = require('./routes/trackRoutes');

const app = express();

// Connect DB
connectDB();

// Middlewares
app.use(attachRequestId);
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(
  cors({
    origin: (process.env.CLIENT_ORIGIN || '*').split(',').map(s => s.trim()),
    credentials: true,
  })
);
app.use(morgan('dev'));

// Health
app.get('/health', (req, res) => {
  res.json({ ok: true, service: 'neurovihar-360-backend', requestId: req.requestId });
});

// Routes (API flow: routes -> controller -> model -> MongoDB)
app.use('/api/auth', authRoutes);
app.use('/api/otp', otpRoutes);
app.use('/api/contact', contactRoutes);
app.use('/api/enquiries', enquiryRoutes);
app.use('/api/landing-leads', landingLeadRoutes);
app.use('/api/blogs', blogRoutes);
app.use('/api/faqs', faqRoutes);
app.use('/api/hero', heroRoutes);
app.use('/api/testimonials', testimonialRoutes);
app.use('/api/newsletter', newsletterRoutes);
app.use('/api/medicines', medicineRoutes);
app.use('/api/calls', callRoutes);
app.use('/api/upload', uploadRoutes);
app.use('/api/media', mediaRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/track', trackRoutes);

// Errors
app.use(notFound);
app.use(errorHandler);

// Start
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT} (${process.env.NODE_ENV || 'development'})`);
});
