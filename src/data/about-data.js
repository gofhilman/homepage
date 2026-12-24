import aboutImage from "../assets/about-hilman.jpg?as=webp";

const aboutData = [
  {
    type: "image",
    src: aboutImage,
    alt: "Hilman Fikry at a museum",
  },
  {
    type: "paragraph",
    text: [
      "I'm a software engineer, data engineer, and quantum physicist. My latest project is " +
        "Seken, an in-person secondhand marketplace for Indonesia. I help people buy and sell " +
        "secondhand items safely and easily in person, so usable things don't go to waste.",
      "I'm pragmatic about software. I build it to solve problems, so I prefer the simplest " +
        "and most direct approach, while designing a suitable architecture that allows it to " +
        "evolve. I believe 20% of the work is writing code and 80% is maintaining it, so I " +
        "favor maintainability over premature optimization. I'm all in on AI, but I don't vibe " +
        "code. I read every line I ship, because code is read far more often than it's written, " +
        "and clear code is easier to change and maintain.",
      "I like to apply physics concepts to software engineering, such as orthogonality. In " +
        "physics, choosing an orthogonal basis breaks a complex system into independent axes " +
        "and avoids messy cross-terms in the equations. I take the same approach in software, " +
        "keeping boundaries clear, interfaces small, and side effects contained, so changing " +
        "one part doesn't break the rest. That makes code easier to test, reason about, and " +
        "maintain.",
    ],
  },
];

export default aboutData;
