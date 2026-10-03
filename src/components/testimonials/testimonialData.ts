
export interface Testimonial {
  name: string;
  location: string;
  quote: string;
  rating: number;
  time: string;
  image?: string;
}

export const testimonials: Testimonial[] = [
  {
    name: "Brandon Gros",
    location: "Broadview Heights, OH",
    quote: "If you're looking for reliable, professional, and skilled landscapers in the Broadview Heights area, I highly recommend Apex Landscaping. Whether you're looking for a simple lawn care service or a complete landscape redesign, Ryan and his team deliver exceptional results.",
    rating: 5,
    time: "1 week ago",
    image: "https://lh3.googleusercontent.com/a-/ALV-UjUKrzZKdE60rn1QSd-149gc5XTo22WTe3UHcLgOGi66oqFjmu5Q=w75-h75-p-rp-mo-br100"
  },
  {
    name: "Noah Cooper",
    location: "Cleveland, OH",
    quote: "Asked Ryan if he could do my parents' leaves, he was able to squeeze us in his schedule that same week! Was able to do the entire yard in 1hr. My parents were super impressed! Thanks Ryan and Apex Landscaping for your hard great work!",
    rating: 5,
    time: "3 months ago",
    image: "https://lh3.googleusercontent.com/a-/ALV-UjV_ilaAO588saRmMipp4JN86dS1kQRalaSNWFGqrSHrjq6TPZM4=w75-h75-p-rp-mo-ba2-br100"
  },
  {
    name: "James King",
    location: "Beachwood, OH",
    quote: "Apex came out to remove an old concrete patio, replace it with a bigger one, and added a sidewalk from our driveway, around the house, and connected it to the patio. From the beginning Ryan was super responsive, willing to answer all my questions, and explain exactly what his plans were for our project. Now that the project is finished we cannot be more happy with the results. I highly recommend working with Ryan and Apex.",
    rating: 5,
    time: "8 months ago",
    image: "https://lh3.googleusercontent.com/a-/ALV-UjWzXaG2yjZ6VZ5KwGRw4Q2lhTEHQOzCrztMRaFHORA4FGT2p5ANog=w75-h75-p-rp-mo-ba2-br100"
  }
];
