// Edit this file to add, remove, or update books.
// status: "active", "archive", or "planned" (books you intend to read)
// slug: used in the URL, keep it lowercase-with-dashes, must be unique
// year: publication year, shown on the book's detail page
// cover: path or URL to the cover image; leave as "" if you don't have one yet
//   (a plain placeholder box is shown until you fill it in)
// Notes and quotes for each book live in notes/<slug>.md (see README.md)

const BOOKS = [
  {
    slug: "culture-of-narcissism",
    title: "The Culture of Narcissism",
    author: "Christopher Lasch",
    year: 1979,
    cover: "covers/Culture-of-Narcissism.webp",
    status: "active"
  },
  {
    slug: "interpretation-of-dreams",
    title: "The Interpretation of Dreams",
    author: "Sigmund Freud",
    year: 1899,
    cover: "covers/Interpretation-Of-Dreams.webp",
    status: "active"
  },
  {
    slug: "females",
    title: "Females",
    author: "Andrea Long Chu",
    year: 2019,
    cover: "covers/Females.webp",
    status: "archive"
  },
  {
    slug: "american-psycho",
    title: "American Psycho",
    author: "Bret Easton Ellis",
    year: 1991,
    cover: "covers/American-Psycho.webp",
    status: "archive"
  },
  {
    slug: "ethics-and-infinity",
    title: "Ethics and Infinity",
    author: "Emmanuel Levinas",
    year: 1982,
    cover: "covers/Ethics-and-Infinity.webp",
    status: "archive"
  },
  {
    slug: "myth-of-sisyphus",
    title: "The Myth of Sisyphus",
    author: "Albert Camus",
    year: 1942,
    cover: "covers/Myth-of-Sisyphus.webp",
    status: "archive"
  },
  {
    slug: "famesick",
    title: "Famesick",
    author: "Lena Dunham",
    year: 2026,
    cover: "covers/Famesick.webp",
    status: "archive"
  },
  {
    slug: "being-and-time",
    title: "Being and Time",
    author: "Martin Heidegger",
    year: 1927,
    cover: "covers/Being-and-Time.webp",
    status: "archive"
  },
  {
    slug: "civilization-and-its-discontents",
    title: "Civilization and Its Discontents",
    author: "Sigmund Freud",
    year: 1930,
    cover: "covers/Civilization-and-Its-Discontents.webp",
    status: "archive"
  },
  {
    slug: "three-essays-on-the-theory-of-sexuality",
    title: "Three Essays on the Theory of Sexuality",
    author: "Sigmund Freud",
    year: 1905,
    cover: "covers/Three-Essays-on-the-Theory-of-Sexuality.webp",
    status: "archive"
  },
  {
    slug: "platform",
    title: "Platform",
    author: "Michel Houellebecq",
    year: 2001,
    cover: "covers/Platform.webp",
    status: "archive"
  },
  {
    slug: "elementary-particles",
    title: "The Elementary Particles",
    author: "Michel Houellebecq",
    year: 1998,
    cover: "covers/Elementary-Particles.webp",
    status: "archive"
  },
  {
    slug: "submission",
    title: "Submission",
    author: "Michel Houellebecq",
    year: 2015,
    cover: "covers/Submission.webp",
    status: "archive"
  },
  {
    slug: "bell-jar",
    title: "The Bell Jar",
    author: "Sylvia Plath",
    year: 1963,
    cover: "covers/Bell-Jar.webp",
    status: "archive"
  },
  {
    slug: "symposium",
    title: "The Symposium",
    author: "Plato",
    year: "c. 385 BC",
    cover: "covers/Symposium.webp",
    status: "archive"
  },
  {
    slug: "100-boyfriends",
    title: "100 Boyfriends",
    author: "Brontez Purnell",
    year: 2021,
    cover: "covers/100-Boyfriends.webp",
    status: "archive"
  },
  {
    slug: "catcher-in-the-rye",
    title: "The Catcher in the Rye",
    author: "J.D. Salinger",
    year: 1951,
    cover: "covers/Catcher-in-the-Rye.webp",
    status: "archive"
  },
  {
    slug: "slaughterhouse-five",
    title: "Slaughterhouse-Five",
    author: "Kurt Vonnegut",
    year: 1969,
    cover: "covers/Slaughterhouse-Five.webp",
    status: "archive"
  },
  {
    slug: "the-painted-word",
    title: "The Painted Word",
    author: "Tom Wolfe",
    year: 1975,
    cover: "covers/The-Painted-Word.webp",
    status: "archive"
  },
  {
    slug: "welcome-to-the-desert-of-the-real",
    title: "Welcome to the Desert of the Real",
    author: "Slavoj Žižek",
    year: 2002,
    cover: "covers/Welcome-to-the-Desert-of-the-Real.webp",
    status: "archive"
  },
  {
    slug: "heaven-in-disorder",
    title: "Heaven in Disorder",
    author: "Slavoj Žižek",
    year: 2021,
    cover: "covers/Heaven-in-Disorder.webp",
    status: "archive"
  },
  {
    slug: "bronze-age-mindset",
    title: "Bronze Age Mindset",
    author: "Bronze Age Pervert",
    year: 2018,
    cover: "covers/Bronze-Age-Mindset.webp",
    status: "archive"
  },
  {
    slug: "revolt-of-the-elites",
    title: "The Revolt of the Elites and the Betrayal of Democracy",
    author: "Christopher Lasch",
    year: 1995,
    cover: "covers/Revolt-of-the-Elites.webp",
    status: "planned"
  },
  {
    slug: "tell-them-i-said-no",
    title: "Tell Them I Said No",
    author: "Martin Herbert",
    year: 2016,
    cover: "covers/Tell-Them-I-Said-No.webp",
    status: "planned"
  },
  {
    slug: "between-men",
    title: "Between Men: English Literature and Male Homosocial Desire",
    author: "Eve Kosofsky Sedgwick",
    year: 1985,
    cover: "covers/Between-Men.webp",
    status: "planned"
  },
  {
    slug: "play-it-as-it-lays",
    title: "Play It as It Lays",
    author: "Joan Didion",
    year: 1970,
    cover: "covers/Play-It-As-It-Lays.webp",
    status: "planned"
  },
  {
    slug: "sexual-personae",
    title: "Sexual Personae: Art and Decadence from Nefertiti to Emily Dickinson",
    author: "Camille Paglia",
    year: 1990,
    cover: "covers/Sexual-Personae.webp",
    status: "planned"
  },
  {
    slug: "serotonin",
    title: "Serotonin",
    author: "Michel Houellebecq",
    year: 2019,
    cover: "covers/Serotonin.webp",
    status: "planned"
  },
  {
    slug: "dirtbag",
    title: "Dirtbag: Essays",
    author: "Amber A'Lee Frost",
    year: 2023,
    cover: "covers/Dirtbag.webp",
    status: "planned"
  },
  {
    slug: "against-interpretation",
    title: "Against Interpretation and Other Essays",
    author: "Susan Sontag",
    year: 1966,
    cover: "covers/Against-Interpretation.webp",
    status: "planned"
  },
  {
    slug: "bonfire-of-the-vanities",
    title: "The Bonfire of the Vanities",
    author: "Tom Wolfe",
    year: 1987,
    cover: "covers/Bonfire-of-the-Vanities.webp",
    status: "planned"
  },
  {
    slug: "hannibal",
    title: "Hannibal",
    author: "Thomas Harris",
    year: 1999,
    cover: "covers/Hannibal.webp",
    status: "planned"
  },
  {
    slug: "sailor-who-fell-from-grace-with-the-sea",
    title: "The Sailor Who Fell from Grace with the Sea",
    author: "Yukio Mishima",
    year: 1963,
    cover: "covers/Sailor-Who-Fell-From-Grace-With-The-Sea.webp",
    status: "planned"
  }
];
