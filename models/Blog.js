const mongoose = require('mongoose');

const blogSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, trim: true, unique: true, index: true },
    excerpt: { type: String, trim: true },
    content: { type: String, required: true },
    coverImageUrl: { type: String, trim: true },
    category: { type: String, trim: true, index: true },
    tags: [{ type: String, trim: true }],
    status: { type: String, enum: ['draft', 'published'], default: 'draft', index: true },
    seo: {
      metaTitle: String,
      metaDescription: String,
      canonicalUrl: String,
    },
    publishedAt: { type: Date },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Blog', blogSchema);
