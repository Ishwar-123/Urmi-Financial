export const teamData = [
  {
    id: 1,
    name: "Vikram Mehta",
    role: "Chief Financial Advisor",
    expertise: "Wealth Management & Portfolio Planning",
    experience: "18+ years",
    image: "/team/advisor-1.jpg",
    bio: "Vikram brings two decades of experience in creating comprehensive wealth strategies for high-net-worth individuals and families.",
  },
  {
    id: 2,
    name: "Anjali Kapoor",
    role: "Retirement Planning Specialist",
    expertise: "Retirement & Pension Planning",
    experience: "15+ years",
    image: "/team/advisor-2.jpg",
    bio: "Anjali specializes in creating secure retirement plans tailored to individual circumstances and long-term financial goals.",
  },
  {
    id: 3,
    name: "Arjun Nair",
    role: "Investment Strategist",
    expertise: "Equity & Alternative Investments",
    experience: "14+ years",
    image: "/team/advisor-3.jpg",
    bio: "Arjun's expertise in market analysis and investment selection has helped numerous clients achieve their financial objectives.",
  },
  {
    id: 4,
    name: "Divya Sharma",
    role: "Insurance & Protection Specialist",
    expertise: "Life & Health Insurance Planning",
    experience: "12+ years",
    image: "/team/advisor-4.jpg",
    bio: "Divya ensures that her clients have comprehensive protection against life's uncertainties through appropriate insurance solutions.",
  },
];

export const getTeamMember = (id) => {
  return teamData.find((member) => member.id === id);
};

export const getAllTeamMembers = () => {
  return teamData;
};
