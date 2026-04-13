import Service from '../models/Service.js';

// --- IN-MEMORY LRU CACHE: Massively reduces database hits ---
const apiCache = new Map();
const CACHE_TTL = 1000 * 60 * 5; // 5 Minutes

const clearCache = () => {
  apiCache.clear();
  console.log('🧹 API Cache cleared due to data mutation.');
};

const getAllServices = async (req, res) => {
  try {
    const cacheKey = 'all_services';
    if (apiCache.has(cacheKey) && apiCache.get(cacheKey).expiry > Date.now()) {
      return res.status(200).json(apiCache.get(cacheKey).data);
    }

    const services = await Service.find({ isActive: true }).select('name slug hero.eyebrowText hero.portraitUrl').lean();
    const responseData = { success: true, count: services.length, data: services };
    
    apiCache.set(cacheKey, { data: responseData, expiry: Date.now() + CACHE_TTL });
    res.status(200).json(responseData);
  } catch (error) { res.status(500).json({ success: false, message: error.message }); }
};

const getServiceBySlug = async (req, res) => {
  try {
    const cacheKey = `slug_${req.params.slug}`;
    if (apiCache.has(cacheKey) && apiCache.get(cacheKey).expiry > Date.now()) {
      return res.status(200).json(apiCache.get(cacheKey).data);
    }

    const service = await Service.findOne({ slug: req.params.slug, isActive: true }).lean();
    if (!service) return res.status(404).json({ success: false, message: 'Service not found.' });
    
    const responseData = { success: true, data: service };
    apiCache.set(cacheKey, { data: responseData, expiry: Date.now() + CACHE_TTL });
    res.status(200).json(responseData);
  } catch (error) { res.status(500).json({ success: false, message: error.message }); }
};

const createService = async (req, res) => {
  try {
    const service = await Service.create(req.body);
    clearCache();
    res.status(201).json({ success: true, data: service });
  } catch (error) {
    if (error.code === 11000) return res.status(400).json({ success: false, message: 'Slug already exists.' });
    res.status(500).json({ success: false, message: error.message });
  }
};

const updateService = async (req, res) => {
  try {
    const service = await Service.findByIdAndUpdate(req.params.id, req.body, { returnDocument: 'after', runValidators: true });
    if (!service) return res.status(404).json({ success: false, message: 'Service not found.' });
    clearCache();
    res.status(200).json({ success: true, data: service });
  } catch (error) { res.status(500).json({ success: false, message: error.message }); }
};

const deleteService = async (req, res) => {
  try {
    const service = await Service.findByIdAndDelete(req.params.id);
    if (!service) return res.status(404).json({ success: false, message: 'Service not found.' });
    clearCache();
    res.status(200).json({ success: true, message: 'Deleted successfully.' });
  } catch (error) { res.status(500).json({ success: false, message: error.message }); }
};

const getServiceById = async (req, res) => {
  try {
    const service = await Service.findById(req.params.id).lean();
    if (!service) return res.status(404).json({ success: false, message: 'Service not found.' });
    res.status(200).json({ success: true, data: service });
  } catch (error) { res.status(500).json({ success: false, message: error.message }); }
};

const adminGetAllServices = async (req, res) => {
  try {
    const services = await Service.find({}).sort({ createdAt: -1 }).lean();
    res.status(200).json({ success: true, count: services.length, data: services });
  } catch (error) { res.status(500).json({ success: false, message: error.message }); }
};

const uploadImage = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ success: false, message: 'No file uploaded.' });
    res.status(200).json({ success: true, url: req.file.path, public_id: req.file.filename });
  } catch (error) { res.status(500).json({ success: false, message: error.message }); }
};

const seedServices = async (req, res) => {
  try {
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
        portraitUrl: 'https://www.freepnglogos.com/uploads/bill-gates-png/bill-gates-cut-out-png-0.png',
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
        centerImgUrl: 'https://www.freepnglogos.com/uploads/bill-gates-png/bill-gates-cut-out-png-0.png',
        floatingCenterIcons: ['rocket', 'award'],
      },
    
      philosophy: {
        titleHtml: `What do <span class="text-highlight">Steve Jobs</span> and <br/> <span class="text-highlight">Sara Blakely</span> have in common?`,
        introText: `They didn't just sell products; they sold a future that felt inevitable. We study the architecture of the greatest founder pitches in history — not to mimic their style, but to extract their <span class="text-cursive">Persuasion DNA.</span>`,
        cards: [
          { num: '01', icon: 'hexagon', title: 'The Origin Myth', body: `Turning your "Why" into a competitive advantage. The moment your company was made inevitable — before the first line of code.`, tag: 'Narrative Architecture' },
          { num: '02', icon: 'layers', title: 'The Data Story Bridge', body: 'Making cold numbers feel like a warm invitation to growth. Every metric becomes confirmation of a thesis they already half-believe.', tag: 'Evidence Choreography' },
          { num: '03', icon: 'triangle', title: 'The Visionary Landing', body: `Closing with a statement that makes passing on you feel like a mistake. They don't say yes to you — they say yes to themselves.`, tag: 'Decision Architecture' },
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
          { title: 'ROI-Driven Feedback', body: `Every session is geared toward a specific outcome: a closed round, a signed partner, or a mobilized team.` },
          { title: 'Discreet & Elite', body: `Private coaching for founders who need to sharpen their edge. Max 10 founders per quarter.` },
        ],
      },
    
      cta: {
        badge: '7 SPOTS REMAINING FOR Q2',
        titleHtml: `"Picture This <span class="text-highlight">Moment.</span>"`,
        body: `The lead investor leans back and asks the "impossible" question. While other founders would stammer, you smile — because we've rehearsed this exact pivot 20 times.`,
        subHeading: `You don't just answer. You lead.`,
        btnText: 'Apply Now — Confidential',
      },
    };

    await Service.deleteMany({});
    const service = await Service.create(FOUNDER_DATA);
    
    // Add Executives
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

    clearCache();
    res.status(200).json({ success: true, message: 'Database reset and seeded successfully!' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export { 
  getAllServices, 
  getServiceBySlug, 
  getServiceById, 
  createService, 
  updateService, 
  deleteService, 
  adminGetAllServices, 
  uploadImage, 
  seedServices 
};
