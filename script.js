const cases = {
  geo: {
    type: 'AI SEARCH / GENAI',
    title: 'Understanding brand visibility in the age of AI search.',
    intro: 'A high-level view of work focused on how AI-generated search experiences surface brand themes, sentiment, and content opportunities.',
    challenge: 'Traditional search and branded-search signals were changing, creating a need to understand how the brand appeared in AI-generated answers and where perceptions or content gaps existed.',
    approach: 'Analyzed 2,700+ AI search prompts with GenAI-assisted sentiment analysis and query intelligence, combining positive/negative brand themes, behavioral signals, competitive visibility, and content opportunity analysis.',
    demonstrates: 'AI Search/GEO strategy, GenAI analytics, sentiment analysis, share-of-voice thinking, and translating unstructured AI-search signals into marketing actions.',
    impact: '2,700+ prompts analyzed; insights were used to inform digital marketing optimization and brand discoverability work.'
  },
  journey: {
    type: 'CUSTOMER JOURNEY',
    title: 'Finding where friction inside the customer journey quietly costs conversions.',
    intro: 'A journey-analytics approach to uncovering where visitors move, stall, and convert.',
    challenge: 'Aggregate conversion metrics can hide the specific paths and friction points that shape a visitor experience.',
    approach: 'Used Customer Journey Analytics to map end-to-end visitor journeys, inspect paths and identify optimization opportunities across key digital touchpoints.',
    demonstrates: 'CJA, journey mapping, behavioral analytics, path analysis, conversion optimization, and translating customer signals into actions.',
    impact: '4% conversion improvement tied to journey/path optimization work.'
  },
  measurement: {
    type: 'MARKETING MEASUREMENT',
    title: 'Measuring what drives marketing performance.',
    intro: 'Connecting marketing measurement methods to better channel and budget decisions.',
    challenge: 'Marketing teams need more than channel-level reporting to understand contribution and make smarter allocation decisions.',
    approach: 'Applied Marketing Mix Modeling alongside attribution and incrementality thinking to assess channel effectiveness and inform media-spend decisions.',
    demonstrates: 'MMM, incrementality, attribution, media effectiveness, performance analytics, and business-oriented measurement strategy.',
    impact: 'Used measurement insights to guide channel effectiveness analysis, media optimization, and budget allocation.'
  },
  experimentation: {
    type: 'EXPERIMENTATION & LEADERSHIP',
    title: 'Turning experiments into strategic website decisions.',
    intro: 'A team-led experimentation model focused on translating test results into practical website improvements.',
    challenge: 'Multiple site optimization opportunities require a disciplined way to prioritize experiments and turn test results into decisions.',
    approach: 'Managed a four-member analytics team, setting experimentation priorities and translating A/B test insights into strategic website optimization.',
    demonstrates: 'People leadership, A/B testing, measurement strategy, prioritization, stakeholder influence, and decision-oriented analytics.',
    impact: 'Led a four-member analytics team across ongoing experimentation and measurement initiatives.'
  }
};

const modal = document.getElementById('caseModal');
const modalFields = {
  type: document.getElementById('modalType'),
  title: document.getElementById('modalTitle'),
  intro: document.getElementById('modalIntro'),
  challenge: document.getElementById('modalChallenge'),
  approach: document.getElementById('modalApproach'),
  demonstrates: document.getElementById('modalDemonstrates'),
  impact: document.getElementById('modalImpact')
};

document.querySelectorAll('[data-case]').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = cases[btn.dataset.case];
    if (!item) return;
    modalFields.type.textContent = item.type;
    modalFields.title.textContent = item.title;
    modalFields.intro.textContent = item.intro;
    modalFields.challenge.textContent = item.challenge;
    modalFields.approach.textContent = item.approach;
    modalFields.demonstrates.textContent = item.demonstrates;
    modalFields.impact.textContent = item.impact;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  });
});

document.querySelectorAll('[data-close]').forEach(el => el.addEventListener('click', closeModal));
function closeModal(){ modal.classList.remove('open'); modal.setAttribute('aria-hidden','true'); document.body.style.overflow=''; }
document.addEventListener('keydown', e => { if(e.key==='Escape') closeModal(); });

document.getElementById('year').textContent = new Date().getFullYear();
