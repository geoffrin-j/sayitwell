import { href } from "../lib/hooks";

/**
 * "Where to find more" (#/more): free outside sources for extra reading and listening, by how far the learner has
 * got, plus how to use them. docs/vision.md: the site's ultimate goal is an independent learner. Every link was
 * checked before it was added (2026-11-16, British Council pages 2026-11-18: loads, and the part we point to is free;
 * BBC Learning English could not be checked yet, so it is not listed); recheck them each release, and
 * only add sites that are free to use without paying.
 */

interface Source {
  name: string;
  url: string;
  what: string;
}

const SOURCES: { level: string; when: string; list: Source[] }[] = [
  {
    level: "Starting out",
    when: "While you're in the first units of your path",
    list: [
      {
        name: "VOA Learning English",
        url: "https://learningenglish.voanews.com/",
        what: "Free lessons and news in slower, simpler English, at beginning, intermediate and advanced levels. Start with the beginning level.",
      },
      {
        name: "LearnEnglish (British Council)",
        url: "https://learnenglish.britishcouncil.org/",
        what: "Free reading, listening, grammar and vocabulary practice, sorted by level. Some courses are paid; the practice pages are free.",
      },
      {
        name: "LearnEnglish: listening practice",
        url: "https://learnenglish.britishcouncil.org/skills/listening",
        what: "Short recordings of real voices with tasks, from level A1 up. Start with A1 and A2: a different voice from the browser voices in our lessons.",
      },
      {
        name: "Your nearest public library",
        url: "",
        what: "Ask for easy English readers or children's books in English. Short books with pictures are perfect at first, whatever your age.",
      },
    ],
  },
  {
    level: "Building up",
    when: "Once you can tell a short story and give an opinion",
    list: [
      {
        name: "VOA Learning English: intermediate news",
        url: "https://learningenglish.voanews.com/",
        what: "Real news written in clear English, with audio. Read and listen to one story a day.",
      },
      {
        name: "TED talks",
        url: "https://www.ted.com/talks",
        what: "Free talks on almost any subject. Pick short ones (under 10 minutes) on topics you like, and use subtitles at first.",
      },
      {
        name: "LearnEnglish: podcasts",
        url: "https://learnenglish.britishcouncil.org/general-english/podcasts",
        what: "Free episodes of people chatting about everyday life, at A2 and B1 level. Good for hearing natural, friendly speech.",
      },
      {
        name: "LearnEnglish: speaking practice",
        url: "https://learnenglish.britishcouncil.org/skills/speaking",
        what: "Short videos of everyday conversations, A1 to B2, with the useful phrases picked out. Watch, then say the phrases aloud.",
      },
    ],
  },
  {
    level: "Going further",
    when: "When you're working through English at work, writing and giving a talk",
    list: [
      {
        name: "TED talks",
        url: "https://www.ted.com/talks",
        what: "Watch without subtitles first, then with them. Notice how speakers open, signpost and close (as in Unit 25).",
      },
      {
        name: "LearnEnglish: Business English",
        url: "https://learnenglish.britishcouncil.org/business-english",
        what: "Free work English: emails, a magazine, podcasts for professionals and a series about starting a new job. Skip the corporate training part: it's for companies.",
      },
      {
        name: "Project Gutenberg",
        url: "https://www.gutenberg.org/",
        what: "Thousands of free classic books in English. The English is older and harder, so choose short works first.",
      },
      {
        name: "English newspapers and news sites",
        url: "",
        what: "Read one news story a day. Notice who is quoted, where facts come from, and which words show opinion (Unit 11).",
      },
    ],
  },
];

export function MorePage() {
  return (
    <main className="narrow more-page">
      <a className="back" href={href.library()}>
        Read and listen
      </a>
      <h1 className="page-title">Where to find more</h1>
      <p className="muted">
        The lessons get you started; real English everywhere else makes you fluent. These free sources are a good next
        step. They're outside this site, so they open in a new tab.
      </p>

      <section aria-labelledby="more-how">
        <h2 id="more-how" className="section-title">
          How to use them well
        </h2>
        <ul>
          <li>
            <strong>Choose the right level.</strong> If you don't know more than about one word in ten, choose something
            easier. Too hard is tiring; a little hard is perfect.
          </li>
          <li>
            <strong>Listen twice.</strong> First for the main idea, then again with subtitles or the text.
          </li>
          <li>
            <strong>Keep a phrase notebook.</strong> One useful phrase a day, with its meaning and an example (or save
            words in <a href={href.words}>My words</a>).
          </li>
          <li>
            <strong>Little and often.</strong> Ten minutes every day beats two hours once a week. Log your minutes in{" "}
            <a href={href.today}>Today's plan</a>.
          </li>
        </ul>
      </section>

      <section aria-labelledby="more-gaps">
        <h2 id="more-gaps" className="section-title">
          What this site can't give you
        </h2>
        <ul>
          <li>
            <strong>Real human voices.</strong> Our lessons use your browser's voices. Listen to real people too: the
            podcasts and listening practice below.
          </li>
          <li>
            <strong>Someone to talk to.</strong> Nothing replaces real conversation. Use English with friends, family or
            colleagues who are learning too, and try the <a href={href.missions()}>missions</a>.
          </li>
          <li>
            <strong>A teacher's ear.</strong> The checkers here catch common slips, not everything. When you can, ask
            someone whose English you trust to read or listen to your work.
          </li>
        </ul>
      </section>

      {SOURCES.map((s) => (
        <section key={s.level} className="more-level" aria-labelledby={`more-${s.level}`}>
          <h2 id={`more-${s.level}`} className="section-title">
            {s.level}
          </h2>
          <p className="muted">{s.when}</p>
          <ul className="more-list">
            {s.list.map((x) => (
              <li key={x.name}>
                {x.url ? (
                  <a href={x.url} target="_blank" rel="noopener noreferrer">
                    {x.name}
                  </a>
                ) : (
                  <strong>{x.name}</strong>
                )}
                <p>{x.what}</p>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </main>
  );
}
