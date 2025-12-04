export const testimonialsData = [
  {
    id: 1,
    name: "Rajesh Kumar",
    role: "Business Owner",
    location: "Mumbai",
    image: "/testimonials/client-1.jpg",
    rating: 5,
    content:
      "Impressed with their financial expertise. They've made a significant difference in my investments, and their strategies have maximized my returns with confidence and transparency.",
    highlighted: true,
  },
  {
    id: 2,
    name: "Priya Sharma",
    role: "IT Professional",
    location: "Bangalore",
    image: "/testimonials/client-2.jpg",
    rating: 5,
    content:
      "Incredible support and guidance – they've helped me achieve financial stability and growth quickly. I'm a highly satisfied client and recommend them to all my friends.",
    highlighted: true,
  },
  {
    id: 3,
    name: "Amit Patel",
    role: "Entrepreneur",
    location: "Ahmedabad",
    image: "/testimonials/client-3.jpg",
    rating: 5,
    content:
      "The team's professionalism and dedication are outstanding. They understood my goals perfectly and created a tailored investment strategy that has delivered excellent results.",
    highlighted: false,
  },
  {
    id: 4,
    name: "Neha Singh",
    role: "Doctor",
    location: "Delhi",
    image: "/testimonials/client-4.jpg",
    rating: 5,
    content:
      "As a busy professional, I needed someone I could trust completely. Urmi Financial Services provided exactly that – expert advice, regular updates, and peace of mind.",
    highlighted: false,
  },
  {
    id: 5,
    name: "Vikram Desai",
    role: "Consultant",
    location: "Pune",
    image: "/testimonials/client-5.jpg",
    rating: 5,
    content:
      "Their proactive approach to wealth management is exceptional. They don't just invest your money; they educate you and help you make better financial decisions.",
    highlighted: false,
  },
];

export const getHighlightedTestimonials = () => {
  return testimonialsData.filter((testimonial) => testimonial.highlighted);
};

export const getAllTestimonials = () => {
  return testimonialsData;
};
