// Edit this file to add, remove, or update books.
// status: "active", "archive", or "planned" (books you intend to read)
// slug: used in the URL, keep it lowercase-with-dashes, must be unique
// year: publication year, shown on the book's detail page
// cover: path or URL to the cover image; leave as "" if you don't have one yet
//   (a plain placeholder box is shown until you fill it in)
// blurb: your short review, a couple sentences
//   (use \n for a line break, \n\n for a blank line, \u00a0 for a space that won't wrap)
// notes: optional longer reading notes, between `backticks`, shown below the blurb
//   (blank line between paragraphs, "## " for a heading, ==text== to highlight)
// reference: optional full citation for the quotes, shown at the bottom
// *asterisks* make italics in notes and reference

const BOOKS = [
  {
    slug: "culture-of-narcissism",
    title: "The Culture of Narcissism",
    author: "Christopher Lasch",
    year: 1979,
    cover: "covers/Culture-of-Narcissism.webp",
    status: "active",
    blurb: "Start here to understand every problem with mass culture. Foundational post-left reading."
  },
  {
    slug: "interpretation-of-dreams",
    title: "The Interpretation of Dreams",
    author: "Sigmund Freud",
    year: 1899,
    cover: "covers/Interpretation-Of-Dreams.webp",
    status: "active",
    blurb: "",
    notes: `
## Chapter I: The Scientific Literature Dealing with the Problems of Dreams

Maury guillotine dream (pp.\u00a058–59)

## Chapter III: Dreams as Wish-Fulfillments

“I do not myself know what animals dream of. But a proverb, to which my attention was drawn by one of my students, does claim to know. ‘What,’ asks the proverb, ‘do geese dream of?’ And it replies, ‘Of maize.’ The whole theory that dreams are wish-fulfillments is contained in these two phrases.” (Freud, 1899/2010, pp.\u00a0155–157)

## Chapter IV: Distortion in Dreams

“I shall go back to the problem from which we started. The question raised was how dreams with a distressing content can be resolved into wish-fulfilments. We now see that ==this is possible if dream-distortion has occurred and if the distressing content serves only to disguise something that is wished for.== Bearing in mind our assumption of the existence of two psychical agencies, we can further say that distressing dreams do ==in fact contain something which is distressing to the *second* agency,== but something ==which at the same time fulfils a wish on the part of the *first* agency.== They are wishful dreams in so far as every dream arises from the first agency; ==the relation of the second agency towards dreams is of a *defensive* and not of a *creative* kind.== If we were to restrict ourselves to considering what the second agency contributes to dreams, we could never arrive at an understanding of them: all the conundrums which the authorities have observed in dreams would remain unsolved.” (Freud, 1899/2010, p.\u00a0170)

## Chapter V: The Material and Sources of Dreams

“Dreams are never concerned with trivialities; we do not allow our sleep to be disturbed by trifles.” (Freud, 1899/2010, p.\u00a0205)

Exhibitionism mentioned.

Footnote:

“This allusion to the perversions as remnants of infantile sexual activity foreshadows Freud’s analysis of the sexual instinct in his *Three Essays*.” (Freud, 1899/2010, p.\u00a0263)

“Children know nothing of the horrors of corruption, of freezing in the ice-cold grave, of the terrors of eternal nothingness—ideas which grown-up people find it so hard to tolerate, as is proved by all the myths of a future life.” (Freud, 1899/2010, p.\u00a0272)

“==In my experience, which is already extensive, the chief part in the mental lives of all children who later become psychoneurotics is played by their parents.== Being in love with the one parent and hating the other are among the essential constituents of the stock of psychical impulses which is formed at that time and which is of such importance in determining the symptoms of the later neurosis. It is not my belief, however, ==that psychoneurotics differ sharply in this respect from other human beings who remain normal==—that they are able, that is, to create something absolutely new and peculiar to themselves. ==It is far more probable—and this is confirmed by occasional observations on normal children—that they are only distinguished by exhibiting on a magnified scale feelings of love and hatred to their parents which occur less obviously and less intensely in the minds of most children.==” (Freud, 1899/2010, p.\u00a0278)

## Chapter VI: The Dream-Work

“The dream-thoughts and the dream-content are presented to us like two versions of the same subject matter in two different languages. Or, more properly, the dream-content seems like a transcript of the dream-thoughts into another mode of expression, whose characters and syntactic laws it is our business to discover by comparing the original and the translation. The dream-thoughts are immediately comprehensible as soon as we have learnt them. The dream-content, on the other hand, is expressed as it were in a pictographic script, the characters of which have to be transposed individually into the language of the dream-thoughts. If we attempted to read these characters according to their pictorial value instead of according to their symbolic relation, we should clearly be led into error.” (Freud, 1899/2010, pp.\u00a0295–296)

Then he goes on to describe the dream as a “picture-puzzle, a rebus”

Condensation

The dream “A lovely dream” (p.\u00a0302)
`,
    reference: "Freud, S. (2010). *The interpretation of dreams* (J. Strachey, Ed. & Trans.). Basic Books. (Original work published 1899)"
  },
  {
    slug: "females",
    title: "Females",
    author: "Andrea Long Chu",
    year: 2019,
    cover: "covers/Females.webp",
    status: "archive",
    blurb: "“Everyone is female, and everyone hates it.”"
  },
  {
    slug: "american-psycho",
    title: "American Psycho",
    author: "Bret Easton Ellis",
    year: 1991,
    cover: "covers/American-Psycho.webp",
    status: "archive",
    blurb: ""
  },
  {
    slug: "ethics-and-infinity",
    title: "Ethics and Infinity",
    author: "Emmanuel Levinas",
    year: 1982,
    cover: "covers/Ethics-and-Infinity.webp",
    status: "archive",
    blurb: ""
  },
  {
    slug: "myth-of-sisyphus",
    title: "The Myth of Sisyphus",
    author: "Albert Camus",
    year: 1942,
    cover: "covers/Myth-of-Sisyphus.webp",
    status: "archive",
    blurb: ""
  },
  {
    slug: "famesick",
    title: "Famesick",
    author: "Lena Dunham",
    year: 2026,
    cover: "covers/Famesick.webp",
    status: "archive",
    blurb: ""
  },
  {
    slug: "being-and-time",
    title: "Being and Time",
    author: "Martin Heidegger",
    year: 1927,
    cover: "covers/Being-and-Time.webp",
    status: "archive",
    blurb: ""
  },
  {
    slug: "civilization-and-its-discontents",
    title: "Civilization and Its Discontents",
    author: "Sigmund Freud",
    year: 1930,
    cover: "covers/Civilization-and-Its-Discontents.webp",
    status: "archive",
    blurb: "“A small minority are enabled by their constitution to find happiness, in spite of everything, along the path of love. But far-reaching mental changes in the function of love are necessary before this can happen. These people make themselves independent of their object's acquiescence by displacing what they mainly value from being loved on to loving; they protect themselves against the loss of the object by directing their love, not to single objects but to all men alike; and they avoid uncertainties and disappointments of genital love by turning away from its sexual aims and transforming the instinct into an impulse with an inhibited aim.”"
  },
  {
    slug: "three-essays-on-the-theory-of-sexuality",
    title: "Three Essays on the Theory of Sexuality",
    author: "Sigmund Freud",
    year: 1905,
    cover: "covers/Three-Essays-on-the-Theory-of-Sexuality.webp",
    status: "archive",
    blurb: ""
  },
  {
    slug: "platform",
    title: "Platform",
    author: "Michel Houellebecq",
    year: 2001,
    cover: "covers/Platform.webp",
    status: "archive",
    blurb: ""
  },
  {
    slug: "elementary-particles",
    title: "The Elementary Particles",
    author: "Michel Houellebecq",
    year: 1998,
    cover: "covers/Elementary-Particles.webp",
    status: "archive",
    blurb: "“Humor won’t save you; it doesn’t really do anything at all. You can look at life ironically for years, maybe decades; there are people who seem to go through most of their lives seeing the funny side, but in the end, life always breaks your heart. Doesn’t matter how brave you are, how reserved, or how much you’ve developed a sense of humor, you still end up with your heart broken. That’s when you stop laughing. In the end there’s just the cold, the silence and the loneliness. In the end, there’s only death.”"
  },
  {
    slug: "submission",
    title: "Submission",
    author: "Michel Houellebecq",
    year: 2015,
    cover: "covers/Submission.webp",
    status: "archive",
    blurb: ""
  },
  {
    slug: "bell-jar",
    title: "The Bell Jar",
    author: "Sylvia Plath",
    year: 1963,
    cover: "covers/Bell-Jar.webp",
    status: "archive",
    blurb: ""
  },
  {
    slug: "symposium",
    title: "The Symposium",
    author: "Plato",
    year: "c. 385 BC",
    cover: "covers/Symposium.webp",
    status: "archive",
    blurb: ""
  },
  {
    slug: "100-boyfriends",
    title: "100 Boyfriends",
    author: "Brontez Purnell",
    year: 2021,
    cover: "covers/100-Boyfriends.webp",
    status: "archive",
    blurb: ""
  },
  {
    slug: "catcher-in-the-rye",
    title: "The Catcher in the Rye",
    author: "J.D. Salinger",
    year: 1951,
    cover: "covers/Catcher-in-the-Rye.webp",
    status: "archive",
    blurb: ""
  },
  {
    slug: "slaughterhouse-five",
    title: "Slaughterhouse-Five",
    author: "Kurt Vonnegut",
    year: 1969,
    cover: "covers/Slaughterhouse-Five.webp",
    status: "archive",
    blurb: ""
  },
  {
    slug: "the-painted-word",
    title: "The Painted Word",
    author: "Tom Wolfe",
    year: 1975,
    cover: "covers/The-Painted-Word.webp",
    status: "archive",
    blurb: ""
  },
  {
    slug: "welcome-to-the-desert-of-the-real",
    title: "Welcome to the Desert of the Real",
    author: "Slavoj Žižek",
    year: 2002,
    cover: "covers/Welcome-to-the-Desert-of-the-Real.webp",
    status: "archive",
    blurb: ""
  },
  {
    slug: "heaven-in-disorder",
    title: "Heaven in Disorder",
    author: "Slavoj Žižek",
    year: 2021,
    cover: "covers/Heaven-in-Disorder.webp",
    status: "archive",
    blurb: ""
  },
  {
    slug: "bronze-age-mindset",
    title: "Bronze Age Mindset",
    author: "Bronze Age Pervert",
    year: 2018,
    cover: "covers/Bronze-Age-Mindset.webp",
    status: "archive",
    blurb: "“Many times I've wished, not so much that I was someone else, nor that I was immortal, but that I could live many different lives simultaneously and not be limited to being only one thing.”"
  },
  {
    slug: "revolt-of-the-elites",
    title: "The Revolt of the Elites and the Betrayal of Democracy",
    author: "Christopher Lasch",
    year: 1995,
    cover: "covers/Revolt-of-the-Elites.webp",
    status: "planned",
    blurb: ""
  },
  {
    slug: "tell-them-i-said-no",
    title: "Tell Them I Said No",
    author: "Martin Herbert",
    year: 2016,
    cover: "covers/Tell-Them-I-Said-No.webp",
    status: "planned",
    blurb: ""
  },
  {
    slug: "between-men",
    title: "Between Men: English Literature and Male Homosocial Desire",
    author: "Eve Kosofsky Sedgwick",
    year: 1985,
    cover: "covers/Between-Men.webp",
    status: "planned",
    blurb: ""
  },
  {
    slug: "play-it-as-it-lays",
    title: "Play It as It Lays",
    author: "Joan Didion",
    year: 1970,
    cover: "covers/Play-It-As-It-Lays.webp",
    status: "planned",
    blurb: ""
  },
  {
    slug: "sexual-personae",
    title: "Sexual Personae: Art and Decadence from Nefertiti to Emily Dickinson",
    author: "Camille Paglia",
    year: 1990,
    cover: "covers/Sexual-Personae.webp",
    status: "planned",
    blurb: ""
  },
  {
    slug: "serotonin",
    title: "Serotonin",
    author: "Michel Houellebecq",
    year: 2019,
    cover: "covers/Serotonin.webp",
    status: "planned",
    blurb: ""
  },
  {
    slug: "dirtbag",
    title: "Dirtbag: Essays",
    author: "Amber A'Lee Frost",
    year: 2023,
    cover: "covers/Dirtbag.webp",
    status: "planned",
    blurb: ""
  },
  {
    slug: "against-interpretation",
    title: "Against Interpretation and Other Essays",
    author: "Susan Sontag",
    year: 1966,
    cover: "covers/Against-Interpretation.webp",
    status: "planned",
    blurb: ""
  },
  {
    slug: "bonfire-of-the-vanities",
    title: "The Bonfire of the Vanities",
    author: "Tom Wolfe",
    year: 1987,
    cover: "covers/Bonfire-of-the-Vanities.webp",
    status: "planned",
    blurb: ""
  },
  {
    slug: "hannibal",
    title: "Hannibal",
    author: "Thomas Harris",
    year: 1999,
    cover: "covers/Hannibal.webp",
    status: "planned",
    blurb: ""
  },
  {
    slug: "sailor-who-fell-from-grace-with-the-sea",
    title: "The Sailor Who Fell from Grace with the Sea",
    author: "Yukio Mishima",
    year: 1963,
    cover: "covers/Sailor-Who-Fell-From-Grace-With-The-Sea.webp",
    status: "planned",
    blurb: ""
  }
];
