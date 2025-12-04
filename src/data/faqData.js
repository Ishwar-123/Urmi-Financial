export const faqData = [
  {
    id: 1,
    category: "Getting Started",
    question: "How do I get started with investment planning?",
    answer:
      "Getting started is simple! Contact us for a free consultation. Our advisors will understand your financial goals, risk tolerance, and time horizon, then create a customized investment plan tailored to your needs.",
  },
  {
    id: 2,
    category: "Getting Started",
    question: "What is the minimum investment amount?",
    answer:
      "Minimum investment amounts vary by product. For mutual funds through SIP, you can start with ₹500 monthly. Lumpsum investments typically start at ₹1,000. Other products may have different minimums. Contact us for specific details.",
  },
  {
    id: 3,
    category: "Safety & Security",
    question: "Are my investments safe?",
    answer:
      "Yes, all our investment products are regulated by SEBI, IRDA, and RBI. Your investments are backed by robust compliance frameworks, insurance coverage where applicable, and transparent reporting standards.",
  },
  {
    id: 4,
    category: "Investments",
    question: "Can I withdraw my money anytime?",
    answer:
      "Withdrawal policies depend on the investment product. Mutual funds typically offer daily liquidity. Fixed deposits have fixed tenures. Insurance products have specific surrender policies. Our advisors will explain all options during consultation.",
  },
  {
    id: 5,
    category: "Fees & Charges",
    question: "What are your fees and charges?",
    answer:
      "We work with transparent, competitive fee structures. Fees vary by product and service. Please contact our team for a detailed breakdown specific to your investment needs and preferences.",
  },
  {
    id: 6,
    category: "Investments",
    question: "How often should I review my investments?",
    answer:
      "We recommend reviewing your portfolio at least annually. However, if there are significant life changes or market shifts, more frequent reviews may be beneficial. We provide regular performance reports and recommendations.",
  },
  {
    id: 7,
    category: "Investments",
    question: "Can I change my investment strategy?",
    answer:
      "Absolutely! Your investment strategy can be adjusted based on life changes, market conditions, or evolving goals. We support portfolio modifications and rebalancing to ensure alignment with your objectives.",
  },
  {
    id: 8,
    category: "Taxes",
    question: "Are there tax benefits for investments?",
    answer:
      "Yes, many investments offer significant tax benefits. Mutual funds have favorable capital gains treatment. NPS offers deductions under Section 80C and 80CCD. Life insurance qualifies for Section 80C. We optimize tax efficiency in your portfolio.",
  },
  {
    id: 9,
    category: "Retirement",
    question: "How much should I save for retirement?",
    answer:
      "This depends on your desired lifestyle, age, and expected lifespan. A common rule is to aim for 25-30 times your annual expenses. We use our retirement calculator to determine your specific needs and create a plan.",
  },
  {
    id: 10,
    category: "Services",
    question: "Do you provide insurance services?",
    answer:
      "Yes, we offer comprehensive life and health insurance solutions. Our insurance specialists help you select policies that provide optimal coverage, returns, and tax efficiency aligned with your financial goals.",
  },
];

export const getFaqByCategory = (category) => {
  return faqData.filter((item) => item.category === category);
};

export const getAllFaq = () => {
  return faqData;
};

export const getFaqCategories = () => {
  return [...new Set(faqData.map((item) => item.category))];
};
