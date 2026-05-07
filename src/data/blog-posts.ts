export interface BlogPost {
  title: string;
  excerpt: string;
  date: string;
  category: string;
  image?: string;
  readTime?: string;
  slug: string;
}

export const blogPosts: BlogPost[] = [
  {
    title: "Understanding Hypertension & Holistic Approach to Control",
    excerpt:
      "Written By : DR. ISHWARYA Hypertension - In simple terms is when the pressure of your blood against the walls of your arteries is consistently too high.",
    date: "May 17, 2024",
    category: "Health Awareness",
    image: "/blog/hypertension.png",
    slug: "understanding-hypertension",
  },
  {
    title: "Debunking Organ Donation Myths and Concerns",
    excerpt:
      "Here are answers to some common organ donation myths and concerns. Myth: If I agree to donate my organs, the hospital staff won't work as hard to save my life.",
    date: "August 8, 2023",
    category: "Health Awareness",
    image: "/blog/organ-donation.png",
    slug: "organ-donation-myths",
  },
  {
    title: "All about Thalassemia",
    excerpt:
      "What is Thalassemia? Thalassemia (thal-uh-SEE-me-uh) is an inherited blood disorder. It affects your body's ability to produce normal hemoglobin. Hemoglobin is a protein in red blood cells.",
    date: "May 8, 2023",
    category: "Health Awareness",
    image: "/blog/thalassemia.png",
    slug: "all-about-thalassemia",
  },
  {
    title: "Immunization protects people against diseases.",
    excerpt:
      "What is immunization? Immunization is the process of giving a vaccine to a person to protect them against disease. Immunity (protection) by immunization is similar to the natural immunity.",
    date: "April 25, 2023",
    category: "Health Awareness",
    image: "/blog/immunization.png",
    slug: "immunization-protects",
  },
  {
    title: "Fatty Liver",
    excerpt:
      "The liver, located on the upper-right side of the abdomen, is the largest internal organ of the human body. The main functions of the liver include processing nutrients.",
    date: "April 18, 2023",
    category: "Health Issues",
    image: "/blog/fatty-liver.png",
    slug: "fatty-liver",
  },
  {
    title: "Safe Motherhood",
    excerpt:
      "Safe motherhood is ensuring that all women receive the care they need to be safe and healthy throughout pregnancy and childbirth.",
    date: "April 4, 2023",
    category: "Health Awareness",
    image: "/blog/safe-motherhood.png",
    slug: "safe-motherhood",
  },
  {
    title: "Tuberculosis - Get the Facts!",
    excerpt:
      "What is Tuberculosis? Tuberculosis (TB) is a disease that usually affects the lungs. TB sometimes affects other parts of the body, such as the brain.",
    date: "March 23, 2023",
    category: "Health Issues",
    image: "/blog/tuberculosis.png",
    slug: "tuberculosis-facts",
  },
  {
    title: "Sleep is essential for Health",
    excerpt:
      "As we celebrate world sleep day on March 17th, 2023, the theme for this year is sleep is essential for health. Healthy sleep is sleep which is essential.",
    date: "March 14, 2023",
    category: "Health Awareness",
    image: "/blog/sleep-day.png",
    slug: "sleep-essential-health",
  },
  {
    title: "Things you should know about Diabetes",
    excerpt:
      "India is often referred to as the \"Diabetes Capital of the World\" as India consists of 17% of the total number of diabetes patients in the world. About 80 million people have diabetes in India.",
    date: "February 15, 2023",
    category: "Health Issues",
    image: "/blog/diabetes.png",
    slug: "diabetes-awareness",
  },
];
