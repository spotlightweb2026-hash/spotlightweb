import 'dotenv/config';
import mongoose from 'mongoose';
import Service from './src/models/Service.js';

const FOUNDER_DATA = {
  name: 'Founders',
  slug: 'founders',
  isActive: true,

  hero: {
    eyebrowText: 'Invitation Only · Series A & B Founders',
    eyebrowIcon: 'sparkles',
    headlineHtml: `<div class="line-wrap"><span class="gsap-text">"Your Series A Isn't</span></div><div class="line-wrap"><span class="gsap-text">Won in the Slides.</span></div><div class="line-wrap"><span class="gsap-text text-highlight">It's Won in the Q&A."</span></div>`,
    bodyHtml: `A great product opens the door. But the founder's vision? <span class="text-cursive">That's what writes the check.</span> Build the high-stakes communication skills that scale companies.`,
    btnText: 'Apply Now',
    statusChipText: '7 spots · Confidential',
    portraitUrl: '/assets/images/hero.svg',
    floatingIcons: ['sparkles', 'mic-2', 'award'],
  },

  comparison: {
    titleHtml: `The <span class="text-highlight">"Demo Day"</span> Trap <br/> vs. Your 1:1 Private Edge`,
    leftTraits: [
      { icon: 'layers', title: 'One-size-fits-all', body: 'pitch scripts.' },
      { icon: 'users', title: 'One of 50 Founders', body: 'in a standard cohort.' },
      { icon: 'layout-template', title: 'Surface-level', body: 'feedback on deck design.' },
    ],
    rightTraits: [
      { icon: 'dna', title: 'Built for your DNA', body: `frameworks built around your unique <span class="text-cursive">"Founder DNA."</span>` },
      { icon: 'map', title: 'Focused roadmap', body: `<span class="text-cursive">"Deep-dive"</span> sessions focused solely on your Roadmap.` },
      { icon: 'target', title: 'Investor Q&A Drills', body: `iterative drills on handling <span class="text-cursive">"Aggressive Investor" Q&A.</span>` },
    ],
    leftAnnotation: 'Too much generic noise...',
    rightAnnotation: 'Built just for you!',
    centerImgUrl: '/assets/images/hero.svg',
    floatingCenterIcons: ['rocket', 'award'],
  },

  philosophy: {
    titleHtml: `What do <span class="text-highlight">Steve Jobs</span> and <br/> <span class="text-highlight">Sara Blakely</span> have in common?`,
    introText: `They didn't just sell products; they sold a future that felt inevitable. We study the architecture of the greatest founder pitches in history — not to mimic their style, but to extract their <span class="text-cursive">Persuasion DNA.</span>`,
    cards: [
      { num: '01', icon: 'hexagon', portraitUrl: '/assets/images/steve.svg', title: 'The Origin Myth', body: `Turning your "Why" into a competitive advantage. The moment your company was made inevitable — before the first line of code.`, tag: 'Narrative Architecture' },
      { num: '02', icon: 'layers', portraitUrl: '/assets/images/sara.svg', title: 'The Data Story Bridge', body: 'Making cold numbers feel like a warm invitation to growth. Every metric becomes confirmation of a thesis they already half-believe.', tag: 'Evidence Choreography' },
      { num: '03', icon: 'triangle', portraitUrl: '/assets/images/elon.svg', title: 'The Visionary Landing', body: `Closing with a statement that makes passing on you feel like a mistake. They don't say yes to you — they say yes to themselves.`, tag: 'Decision Architecture' },
    ],
  },

  painPoints: {
    titleHtml: `Why <span class="text-highlight">Brilliant Founders</span> <br/> Still <span class="text-cursive">Fumble</span> the Pitch`,
    cards: [
      { badge: 'Pattern 01', icon: 'alert-circle', title: 'The "Curse of Knowledge"', body: `You are too deep in the weeds. You explain the <span class="text-cursive">"how"</span> before they care about the "why." Founders repeat themselves — thinking if they don't, nobody will understand.` },
      { badge: 'Pattern 02', icon: 'shield-alert', title: 'The Defensive Crouch', body: `Treating investor questions like an interrogation instead of a consultation. Every challenge becomes a threat to defend, not an <span class="text-cursive">invitation</span> to lead.` },
      { badge: 'Pattern 03', icon: 'blocks', title: 'Feature-Dumping', body: `Selling tools instead of outcomes. Passion without a business case is just a hobby. Features are forgotten; <span class="text-highlight">transformations</span> are funded.` },
      { badge: 'Pattern 04', icon: 'trending-down', title: 'The Confidence Gap', body: `If you don't sound like you've already won, they won't bet on you to win. Hesitation is expensive. <span class="text-cursive">Unreasonable certainty</span> is investable.` },
    ],
    banner: {
      icon: 'users-2',
      title: 'The Anti-Group Promise — Max 10 Founders Per Cohort',
      body: `We don't have time to be on a call with 10 other people. We only onboard 10 founders & under so we can accommodate different timezones and timelines.`,
    },
  },

  authority: {
    eyebrowText: 'Why Train With Us',
    eyebrowIcon: 'award',
    quoteHtml: `"Because Capital Follows <span class="text-cursive accent-glow">Conviction.</span>"`,
    accentText: 'Conviction.',
    shieldIcon: 'shield-check',
    items: [
      { title: 'Executive-Specific Expertise', body: `I don't coach presenters. I coach <span class="text-white-bold">leaders.</span> I understand the nuances of fundraising, board management, and internal buy-in.` },
      { title: 'ROI-Driven Feedback', body: `Every session is geared toward a specific outcome: a <span class="text-highlight-yellow">closed round</span>, a signed partner, or a mobilized team.` },
      { title: 'Discreet & Elite', body: `Private coaching for founders who need to sharpen their edge. <span class="text-cursive yellow-text">Max 10 founders</span> per quarter.` },
    ],
  },

  cta: {
    portraitUrl: '/assets/images/hero.svg',
    badge: '7 SPOTS REMAINING FOR Q2',
    titleHtml: `"Picture This <span class="text-highlight">Moment.</span>"`,
    body: `The lead investor leans back and asks the <span class="text-cursive">"impossible"</span> question. While other founders would stammer, you smile — because we've rehearsed this exact pivot 20 times.`,
    subHeading: `You don't just answer. You lead.`,
    btnText: 'Apply Now — Confidential',
  },
};

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Remove existing founders service
    await Service.deleteOne({ slug: 'founders' });
    console.log('🗑️  Cleared old founders data');

    // Create fresh
    const service = await Service.create(FOUNDER_DATA);
    console.log('✅ Seeded Founders service:', service.name);

    // Add another service to test navbar
    await Service.deleteOne({ slug: 'executives' });
    await Service.create({
        ...FOUNDER_DATA,
        name: 'Executives',
        slug: 'executives',
        hero: {
            ...FOUNDER_DATA.hero,
            eyebrowText: 'Elite Executive Presence',
            headlineHtml: `<div class="line-wrap"><span class="gsap-text">Command The Room</span></div><div class="line-wrap"><span class="gsap-text">Before You</span></div><div class="line-wrap"><span class="gsap-text text-highlight">Even Speak.</span></div>`,
        }
    });
    console.log('✅ Seeded Executives service');

    await mongoose.disconnect();
    console.log('✅ Done!');
    process.exit(0);
  } catch (err) {
    console.error('❌ Seed failed:', err.message);
    process.exit(1);
  }
};

seed();
