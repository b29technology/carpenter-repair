/**
 * Site-level FAQ content. The same arrays feed both the visible FAQ accordion
 * and the FAQPage structured data, so the schema text always matches the page.
 */

export interface FaqEntry {
  question: string;
  answer: string;
}

export const HOME_FAQS: FaqEntry[] = [
  {
    question: "How fast can a carpenter reach my home in Hyderabad?",
    answer: "Our technicians serve 35+ localities across West, Central, North, and East Hyderabad (Miyapur, Kukatpally, Gachibowli, Kondapur, Manikonda, Secunderabad, etc.). On average, a technician reaches your doorstep within 25 to 35 minutes."
  },
  {
    question: "What are the carpenter inspection charges in Hyderabad?",
    answer: "Our visiting charge is ₹149. It is charged on jobs under ₹500. If the work comes to ₹500 or more, the ₹149 is adjusted in your final bill, so you pay only for the work. If you decide not to go ahead after the carpenter has inspected the job, the ₹149 visiting charge is still payable."
  },
  {
    question: "Do your carpenters carry genuine replacement hardware (Hettich, Godrej, Hafele)?",
    answer: "Yes, our carpenters carry a comprehensive hardware toolkit with genuine branded soft-close hinges, sliding wardrobe wheels, drawer channels, and Godrej/Europa locks. You pay actual hardware prices with zero retail markup."
  },
  {
    question: "Do you provide a warranty on carpentry repairs in Hyderabad?",
    answer: "Yes, all carpentry and furniture repairs come with a 30-Day Doorstep Service Guarantee. If the same issue recurs within 30 days, our carpenter will revisit and rectify it at zero additional labor cost."
  },
  {
    question: "Can I book a carpenter on Sunday or in the evening?",
    answer: "Yes, we operate 7 days a week from 8:00 AM to 9:30 PM across all Hyderabad localities, including Sundays and public holidays."
  }
];

export const PRICING_FAQS: FaqEntry[] = [
  {
    question: "What are the carpenter inspection charges in Hyderabad?",
    answer: "Our visiting charge across Hyderabad is ₹149. It is charged on jobs under ₹500. If the work comes to ₹500 or more, the ₹149 is adjusted in your final bill, so you pay only for the work. If you decide not to go ahead after the carpenter has inspected the job, the ₹149 visiting charge is still payable."
  },
  {
    question: "Do your carpentry prices include replacement hardware (screws, hinges, channels)?",
    answer: "Our published rates are transparent, fixed labor charges. If any replacement hardware is required (e.g., Godrej locks, Hettich soft-close hinges, Ebco telescopic channels), you pay the actual printed MRP with zero retail markup. Alternatively, you are free to provide your own hardware."
  },
  {
    question: "Are there any hidden costs, weekend fees, or distant locality surcharges?",
    answer: "No. We have zero distant travel surcharges across all 35+ Hyderabad localities (from Miyapur and Kukatpally to Gachibowli, Kondapur, and Secunderabad). Our prices remain identical on Sundays and public holidays with zero surge pricing."
  },
  {
    question: "What if the repair issue recurs after the carpenter leaves?",
    answer: "Every repair is covered by our 30-Day Doorstep Service Guarantee. If a repaired door, hinge, drawer channel, or lock loosens or malfunctions within 30 days, our technician revisits and rectifies it at zero additional labor cost."
  },
  {
    question: "What payment methods are accepted?",
    answer: "You can pay securely after satisfactory job completion via UPI (Google Pay, PhonePe, Paytm), Net Banking, Credit/Debit cards, or Cash. You receive an instant digital invoice on your WhatsApp and email."
  },
  {
    question: "How quickly can a carpenter arrive after booking?",
    answer: "Technicians serving 35+ localities (Miyapur, Gachibowli, Kondapur, Kukatpally, Madhapur, Manikonda, Banjara Hills, Secunderabad) arrive within 25 to 35 minutes of booking."
  }
];
