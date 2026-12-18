import mongoose from 'mongoose';

const TraitSchema = new mongoose.Schema({
  icon: { type: String, required: true },
  title: { type: String, required: true },
  body: { type: String, required: true },
}, { _id: false });

const PhilCardSchema = new mongoose.Schema({
  num: { type: String, required: true },
  icon: { type: String, required: true },
  portraitUrl: { type: String, default: '' },
  title: { type: String, required: true },
  body: { type: String, required: true },
  tag: { type: String, required: true },
}, { _id: false });

const PainCardSchema = new mongoose.Schema({
  badge: { type: String, required: true },
  icon: { type: String, required: true },
  title: { type: String, required: true },
  body: { type: String, required: true },
}, { _id: false });

const AuthItemSchema = new mongoose.Schema({
  title: { type: String, required: true },
  body: { type: String, required: true },
}, { _id: false });

const ServiceSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
  isActive: { type: Boolean, default: true },

  hero: {
    eyebrowText: { type: String, default: 'Invitation Only · Elite Service' },
    eyebrowIcon: { type: String, default: 'sparkles' },
    headlineHtml: { type: String, default: '' },
    bodyHtml: { type: String, default: '' },
    btnText: { type: String, default: 'Apply Now' },
    statusChipText: { type: String, default: '7 spots · Confidential' },
    portraitUrl: { type: String, default: '' },
    floatingIcons: { type: [String], default: ['sparkles', 'mic-2', 'award'] },
  },

  comparison: {
    titleHtml: { type: String, default: '' },
    leftTraits: { type: [TraitSchema], default: [] },
    rightTraits: { type: [TraitSchema], default: [] },
    leftAnnotation: { type: String, default: 'Too much generic noise...' },
    rightAnnotation: { type: String, default: 'Built just for you!' },
    centerImgUrl: { type: String, default: '' },
    floatingCenterIcons: { type: [String], default: ['rocket', 'award'] },
  },

  philosophy: {
    titleHtml: { type: String, default: '' },
    introText: { type: String, default: '' },
    cards: { type: [PhilCardSchema], default: [] },
  },

  painPoints: {
    titleHtml: { type: String, default: '' },
    cards: { type: [PainCardSchema], default: [] },
    banner: {
      icon: { type: String, default: 'users-2' },
      title: { type: String, default: '' },
      body: { type: String, default: '' },
    },
  },

  authority: {
    eyebrowText: { type: String, default: 'What makes our coaching one of a kind' },
    eyebrowIcon: { type: String, default: 'award' },
    quoteHtml: { type: String, default: '' },
    accentText: { type: String, default: '' },
    shieldIcon: { type: String, default: 'shield-check' },
    items: { type: [AuthItemSchema], default: [] },
  },

  cta: {
    portraitUrl: { type: String, default: '' },
    badge: { type: String, default: '7 SPOTS REMAINING FOR Q2' },
    titleHtml: { type: String, default: '' },
    body: { type: String, default: '' },
    subHeading: { type: String, default: "You don't just answer. You lead." },
    btnText: { type: String, default: 'Apply Now — Confidential' },
  },

}, { timestamps: true });

const Service = mongoose.model('Service', ServiceSchema);
export default Service;
