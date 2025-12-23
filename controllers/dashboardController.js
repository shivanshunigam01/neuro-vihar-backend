const asyncHandler = require('../utils/asyncHandler');
const Enquiry = require('../models/Enquiry');
const LandingLead = require('../models/LandingLead');
const ContactMessage = require('../models/ContactMessage');
const VisitorEvent = require('../models/VisitorEvent');

const startOfDay = (d = new Date()) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const daysAgo = (n) => new Date(Date.now() - n * 24 * 60 * 60 * 1000);

// GET /api/dashboard/summary
exports.summary = asyncHandler(async (req, res) => {
  const today = startOfDay(new Date());
  const sevenDays = daysAgo(7);

  const [
    totalEnquiries,
    todayEnquiries,
    totalLandingLeads,
    totalContacts,
    totalVisitors,
    todayVisitors,
    last7Visitors,
  ] = await Promise.all([
    Enquiry.countDocuments({}),
    Enquiry.countDocuments({ createdAt: { $gte: today } }),
    LandingLead.countDocuments({}),
    ContactMessage.countDocuments({}),
    VisitorEvent.countDocuments({ eventType: 'pageview' }),
    VisitorEvent.countDocuments({ eventType: 'pageview', createdAt: { $gte: today } }),
    VisitorEvent.aggregate([
      { $match: { eventType: 'pageview', createdAt: { $gte: sevenDays } } },
      {
        $group: {
          _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
          count: { $sum: 1 },
          uniqueVisitors: { $addToSet: '$visitorId' },
        },
      },
      {
        $project: {
          _id: 1,
          count: 1,
          unique: { $size: '$uniqueVisitors' },
        },
      },
      { $sort: { _id: 1 } },
    ]),
  ]);

  res.json({
    success: true,
    data: {
      cards: {
        totalVisitors,
        todayVisitors,
        totalEnquiries,
        todayEnquiries,
        totalLandingLeads,
        totalContacts,
      },
      last7Visitors,
    },
  });
});
