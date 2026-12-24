import sekenImage from "../assets/seken.png?as=webp";
import sekenCustomerImage from "../assets/seken-customer.jpg?as=webp";
import aeiImage from "../assets/aei.png?as=webp";
import aeiDiscordImage from "../assets/aei-discord.png?as=webp";
import scorpionImage from "../assets/where-s-scorpion.png?as=webp";
import scorpionReviewsImage from "../assets/ws-reviews.png?as=webp";

const projectsData = [
  {
    type: "subheader",
    text:
      "<a href='https://seken.web.id/en' target='_blank' " +
      "rel='noopener noreferrer'>Seken</a>",
  },
  {
    type: "image",
    src: sekenImage,
    alt: "Seken homepage showing secondhand item listings",
  },
  {
    type: "paragraph",
    text: [
      "Seken is an in-person secondhand marketplace for Indonesia that makes buying and " +
        "selling used items safe and easy. I built it because existing platforms stop at " +
        "ads and chat, leaving people to arrange the meetup and payment themselves, then " +
        "hope the other side shows up. Seken covers the whole transaction, from AI-assisted " +
        "listings and real-time offers to reservations with a small fee, a planned meetup, " +
        "QR handover, a seller wallet, and reviews after a handover. Users can " +
        "report items from product pages or chat, and report other users in chat. Reports " +
        "are reviewed in an admin console that also handles user monitoring, bans, session " +
        "revocation, and an audit trail. " +
        "The goal is to make in-person secondhand deals safe enough to try, so usable items " +
        "stay in circulation instead of going to waste.",
    ],
  },
  {
    type: "image",
    src: sekenCustomerImage,
    alt: "Hilman Fikry with a Seken customer after an in-person handover",
  },
  {
    type: "paragraph",
    text: [
      "Right now I'm focused on marketing Seken and making it more accessible by building " +
        "the native Android app, while adding other important features. When I have time, " +
        "I'll write about the technical side of the app on <a href='#blog'>my blog</a>. " +
        "If the mission resonates with you, I'd love to collaborate in any way. You can " +
        "reach me through my <a href='mailto:hilman12fikry@gmail.com'>email</a> or the " +
        "<a href='#contact'>contact page</a>.",
    ],
  },
  {
    type: "subheader",
    text:
      "<a href='https://gofhilman.github.io/ai-economic-index/' target='_blank' " +
      "rel='noopener noreferrer'>AI Economic Index</a>",
  },
  {
    type: "image",
    src: aeiImage,
    alt: "AI Economic Index dashboard with automation vs augmentation and usage share charts",
  },
  {
    type: "paragraph",
    text: [
      "AI Economic Index is a data project that asks whether AI is really replacing human work " +
        "or changing how people work. I use the Anthropic Economic Index raw data, enriched " +
        "with country population, GDP, and O*NET occupation data, to measure how people use AI " +
        "across jobs and regions. The pipeline runs on Kestra with a Google Cloud Storage data " +
        "lake and BigQuery warehouse, dbt builds tested and documented staging, intermediate, " +
        "and marts layers, and an Evidence dashboard turns the results into reports on " +
        "automation versus augmentation, usage share, and effectiveness at work. I wrote about " +
        "the <a href='https://blog.gofhilman.my.id/ai-economic-index-pipelines-12/' " +
        "target='_blank' rel='noopener noreferrer'>pipelines</a> and the " +
        "<a href='https://blog.gofhilman.my.id/ai-economic-index-reports-13/' " +
        "target='_blank' rel='noopener noreferrer'>reports</a> on my blog.",
    ],
  },
  {
    type: "image",
    src: aeiDiscordImage,
    alt: "Bruin AI data analyst in the AI Economic Index Discord server answering questions about the data",
  },
  {
    type: "paragraph",
    text: [
      "You can also explore the data directly on the " +
        "<a href='https://gofhilman.github.io/ai-economic-index/' target='_blank' " +
        "rel='noopener noreferrer'>dashboard</a> or talk to it in Discord. An AI data analyst " +
        "built with Bruin answers questions by querying the actual pipeline tables, so replies " +
        "come from real query results instead of guesses. Join the server on " +
        "<a href='https://discord.gg/N4RBw6nkwE' target='_blank' rel='noopener noreferrer'>" +
        "Discord</a>.",
    ],
  },
  {
    type: "subheader",
    text:
      "<a href='https://where-s-scorpion.pages.dev/' target='_blank' " +
      "rel='noopener noreferrer'>Where's Scorpion</a>",
  },
  {
    type: "image",
    src: scorpionImage,
    alt: "Where's Scorpion game board with characters hidden throughout a Mortal Kombat poster",
  },
  {
    type: "paragraph",
    text: [
      "Where's Scorpion is a hidden object game with the same idea as a photo tagging app. " +
        "Players search a dense Mortal Kombat poster by " +
        "<a href='https://gus-morais.com/' target='_blank' rel='noopener noreferrer'>" +
        "Gus Morais</a> and tag every character while the clock records their time. I built " +
        "it over a few days, and it has since been " +
        "played more than 1,500 times with over 750 completed runs, while an update expanded " +
        "the cast from 25 to 78 characters.",
    ],
  },
  {
    type: "image",
    src: scorpionReviewsImage,
    alt: "Positive Reddit comments about Where's Scorpion praising the game and its leaderboard",
  },
  {
    type: "paragraph",
    text: [
      "People on Reddit were surprisingly enthusiastic, with many chasing faster times on the " +
        "leaderboard, where the top 50 players finish in under 15 seconds. You can play it " +
        "for free at <a href='https://where-s-scorpion.pages.dev/' target='_blank' " +
        "rel='noopener noreferrer'>where-s-scorpion.pages.dev</a> or read the source on " +
        "<a href='https://github.com/gofhilman/where-s-scorpion' target='_blank' " +
        "rel='noopener noreferrer'>GitHub</a>.",
    ],
  },
];

export default projectsData;
