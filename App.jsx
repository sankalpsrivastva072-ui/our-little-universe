
import React, { useState, useRef, useEffect } from 'react';

const navItems = [
  ['Home', '⌂'], ['Scrapbook', '▧'], ['Video Memories', '▶'], ['Our Story', '♡'], ['Letters', '✉'],
  ['Reasons', '✿'], ['Bucket List', '☼'], ['Soundtrack', '♫'], ['Surprise', '✧']
];

const memories = [
  {
    image: '/photos/her-smile-1.jpg',
    date: 'A day to remember',
    title: 'Your beautiful smile',
    note: 'One of my favourite views in the world.',
    color: 'peach'
  },
  {
    image: '/photos/her-smile-2.jpg',
    date: 'One of my favourites',
    title: 'My favourite girl',
    note: 'You make every moment special.',
    color: 'lilac'
  },
  {
    image: '/photos/beautiful-memory-1.jpg',
    date: 'Forever in my mind',
    title: 'A lovely memory',
    note: 'A moment I want to keep forever.',
    color: 'yellow'
  },
  {
    image: '/photos/beautiful-memory-2-1.jpg',
    date: 'A favourite chapter',
    title: 'Our little adventure',
    note: 'Every memory with you is precious.',
    color: 'mint'
  },
];

const reasons = [
  'Your smile has this quiet magic: somehow, even an ordinary day feels brighter the moment I see it.',
  'I love how the smallest moments with you become the memories I want to keep forever.',
  'Your laugh is one of my favourite sounds, and making you smile will never stop being one of my favourite things.',
  'I love the little details about you — the things you may not even notice, but that make you so wonderfully you.',
  'With you, I never feel like I have to pretend to be someone else. I can simply be me, and that means more than I can explain.',
  'You bring a kind of warmth into my life that makes even the difficult days feel a little easier.',
  'I admire your heart, your strength, your softness, and all the beautiful things that make you who you are.',
  'And most of all, I love that the more I know you, the more reasons I find to choose you — again and again.'
];

const letters = [
  ['For when you need a smile', 'If I could, I would save every little thing that makes you smile and bring them to you whenever you need them. Until then, let this note remind you that you are someone’s favourite thought, favourite smile, and favourite kind of happiness. You make my world lovelier just by being in it. ♡'],
  ['For a difficult day', 'Hey sweetheart, pause for a moment and take a slow breath. You do not have to be strong every second, and you do not have to figure everything out today. It is okay to rest, to feel, and to take things one little step at a time. I believe in you more than you know. Whatever today looks like, I hope you remember that you deserve patience, kindness, and so much love.'],
  ['Just because', 'No anniversary, no celebration, no special reason — just a heart that wanted to remind you how much you mean to me. I love the way you make ordinary days feel worth remembering. I love having you to laugh with, think about, and make new memories with. If I had to choose all over again, I would still be happy that life brought me to you.']
];

function App() {
  const [page, setPage] = useState('Home');
  const [openedLetter, setOpenedLetter] = useState(-1);
  const [revealed, setRevealed] = useState([]);
  const [checked, setChecked] = useState([false, false, false, false, false, false]);
  const [surprise, setSurprise] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const musicRef = useRef(null);

  useEffect(() => {
    const audio = musicRef.current;
    if (!audio) return;

    audio.volume = 0.7;
    audio.play()
      .then(() => setMusicOn(true))
      .catch(() => setMusicOn(false));
  }, []);

  const toggleMusic = () => {
    const audio = musicRef.current;
    if (!audio) return;

    if (audio.paused) {
      audio.play()
        .then(() => setMusicOn(true))
        .catch(() => setMusicOn(false));
    } else {
      audio.pause();
      setMusicOn(false);
    }
  };

  const go = (name) => {
    setPage(name);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleReason = (i) =>
    setRevealed(old =>
      old.includes(i) ? old.filter(x => x !== i) : [...old, i]
    );

  const toggleTask = (i) =>
    setChecked(old => old.map((v, n) => n === i ? !v : v));

  return (
    <div className="site-shell">
      <audio
        ref={musicRef}
        src="/music/ReelAudio-95698.mp3"
        loop
        preload="auto"
      />

      <div className="top-ribbon">
        made with a little extra love <span>♡</span>
      </div>

      <header className="header">
        <button className="brand" onClick={() => go('Home')} aria-label="Go home">
          <span className="brand-mark">♡</span>
          <span>our little universe</span>
        </button>
        <button
          className="music-toggle"
          onClick={toggleMusic}
          aria-label={musicOn ? 'Pause background music' : 'Play background music'}
          aria-pressed={musicOn}
        >
          {musicOn ? '♫ Pause music' : '♫ Play our song'}
        </button>
      </header>

      <nav className="nav" aria-label="Main navigation">
        {navItems.map(([name, icon]) => (
          <button
            key={name}
            className={page === name ? 'nav-link active' : 'nav-link'}
            onClick={() => go(name)}
          >
            <span>{icon}</span>{name}
          </button>
        ))}
      </nav>

      <main>
        {page === 'Home' && (
          <section className="hero page-in">
            <div className="hero-copy">
              <div className="eyebrow">
                <span>✿</span> a tiny place, just for us <span>✿</span>
              </div>
              <h1>Welcome to<br/><em>our little</em> universe.</h1>
              <p className="hero-text">
                A collection of moments, memories, silly things, and all the little reasons I’m glad it’s you.
              </p>
              <button className="primary-btn" onClick={() => go('Scrapbook')}>
                Come on in <span>♡</span>
              </button>
              <div className="signature">made just for you <span>♥</span></div>
            </div>

            <div className="hero-art">
              <div className="sunburst">✳</div>
              <div className="orbit orbit-one"></div>
              <div className="orbit orbit-two"></div>
              <div className="hero-card">
                <div className="hero-photo">
  <img
    src="/photos/her-smile-1.jpg"
    alt="My favourite person"
    style={{
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      borderRadius: '12px'
    }}
  />
  <small>our favourite kind of magic</small>
</div>
                <div className="hero-caption">you + me, always</div>
              </div>
              <span className="float flower">✿</span>
              <span className="float sparkle">✧</span>
              <span className="float heart">♥</span>
              <div className="tiny-note">psst...<br/>you're my<br/>favourite.</div>
            </div>
          </section>
        )}

        {page === 'Scrapbook' && (
          <section className="content-page page-in">
            <PageHeading
              kicker="little pieces of forever"
              title="Our scrapbook"
              subtitle="A home for the moments I never want to forget."
            />

            <div className="scrap-grid">
              {memories.map((m) => (
                <article className={`memory-card ${m.color}`} key={m.image}>
                  <div className="tape"></div>

                  <div className="memory-image">
                    <img
                      src={m.image}
                      alt={m.title}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        borderRadius: '8px'
                      }}
                    />
                  </div>

                  <div className="hand-date">{m.date}</div>
                  <h3>{m.title}</h3>
                  <p>{m.note}</p>
                  <span className="card-heart">♡</span>
                </article>
              ))}
            </div>

            <p className="helper-note">
              ♡ Four little memories, with a million more to come.
            </p>
          </section>
        )}

        {page === 'Video Memories' && (
          <section className="content-page page-in">
            <PageHeading
              kicker="little moments on repeat"
              title="Our video memories"
              subtitle="Five tiny windows into moments I wish I could replay forever."
            />
            <div className="video-grid">
              {[
                ['/videos/beautiful-eyes.mp4', 'Beautiful eyes', 'I could get lost in them.'],
                ['/videos/cutie-moments.mp4', 'Cutie moments', 'The little things that make me smile.'],
                ['/videos/sweetest-smile.mp4', 'Your sweetest smile', 'My favourite view, every time.'],
                ['/videos/my-favourite-girl.mp4', 'My favourite girl', 'Always you, in every frame.'],
                ['/videos/endless-us.mp4', 'Endless us', 'Here is to all the moments still to come.']
              ].map(([src, title, note]) => (
                <article className="video-memory-card" key={src}>
                  <div className="video-frame">
                    <video className="video-backdrop" autoPlay muted loop playsInline preload="auto" aria-hidden="true">
                      <source src={src} type="video/mp4" />
                    </video>
                    <video className="video-foreground" autoPlay muted loop playsInline preload="auto">
                      <source src={src} type="video/mp4" />
                      Your browser does not support this video.
                    </video>
                  </div>
                  <div className="video-memory-copy">
                    <span className="hand-date">a little memory ♡</span>
                    <h3>{title}</h3>
                    <p>{note}</p>
                  </div>
                </article>
              ))}
            </div>
            <p className="helper-note">♡ Some moments deserve to be watched a thousand times.</p>
          </section>
        )}

        {page === 'Our Story' && (
          <section className="content-page page-in">
            <PageHeading
              kicker="one year, a thousand memories"
              title="Our story"
              subtitle="We didn't have a perfect story — we had a real one. And every laugh, every difficult conversation, and every time we found our way back to understanding each other became part of ours."
            />
            <div className="timeline">
              {[
                ['The beginning of us', 'Somewhere along the way, two people found each other and started building something neither of us could fully understand yet. What began as a little connection slowly became a big part of our lives.', '🌱'],
                ['Learning each other', 'We had beautiful days, silly moments, and memories that still make me smile. We also had fights and misunderstandings. Sometimes we struggled to understand what the other was feeling, but every moment taught us a little more about each other.', '💌'],
                ['10 November · One whole year', 'Our first anniversary. One year of us — not perfect, not always easy, but real and ours. We made it through so many ups and downs, and that date became a reminder of how far we had come together.', '♡'],
                ['A little wiser, a lot closer', 'Today, we know each other so much better than we did at the beginning. We have learned more about each other’s hearts, feelings, and ways of thinking. We are still growing, still learning, and still writing our story — one day at a time.', '🌷']
              ].map((x, i) => (
                <div className="timeline-item" key={x[0]}>
                  <div className="timeline-dot">{x[2]}</div>
                  <div className="timeline-card">
                    <span className="hand-date">CHAPTER 0{i+1}</span>
                    <h3>{x[0]}</h3>
                    <p>{x[1]}</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="helper-note">
              One year down, so many chapters still waiting for us. Here’s to choosing understanding, growing together, and making the next memories even sweeter. ♡
            </p>
          </section>
        )}

        {page === 'Letters' && (
          <section className="content-page page-in">
            <PageHeading
              kicker="sealed with a kiss"
              title="Letters for you"
              subtitle="Open a note whenever you need a reminder that you are loved, believed in, and thought of."
            />
            <div className="letter-grid">
              {letters.map(([title, body], i) => (
                <button
                  className={`envelope ${openedLetter === i ? 'opened' : ''}`}
                  key={title}
                  onClick={() => setOpenedLetter(openedLetter === i ? -1 : i)}
                >
                  <span className="envelope-icon">
                    {openedLetter === i ? '💌' : '✉️'}
                  </span>
                  <span className="letter-title">{title}</span>
                  <span className="letter-hint">
                    {openedLetter === i ? 'tap to close' : 'tap to open'}
                  </span>
                  {openedLetter === i && (
                    <span className="letter-body">{body}</span>
                  )}
                </button>
              ))}
            </div>
          </section>
        )}

        {page === 'Reasons' && (
          <section className="content-page page-in">
            <PageHeading
              kicker="a list that could go on forever"
              title="Reasons I love you"
              subtitle="Eight little reminders, each one holding a piece of what makes you so special to me."
            />
            <div className="reason-grid">
              {reasons.map((r, i) => (
                <button
                  className={`reason-card ${revealed.includes(i) ? 'revealed' : ''}`}
                  key={i}
                  onClick={() => toggleReason(i)}
                >
                  {revealed.includes(i) ? (
                    <>
                      <span className="reason-number">♡</span>
                      <p>{r}</p>
                    </>
                  ) : (
                    <>
                      <span className="reason-number">
                        {String(i+1).padStart(2,'0')}
                      </span>
                      <span className="reason-prompt">a little reason</span>
                      <span className="reason-flower">✿</span>
                    </>
                  )}
                </button>
              ))}
            </div>
            <p className="helper-note">
              Eight reasons for now, and a hundred more waiting to be written. ♡
            </p>
          </section>
        )}

        {page === 'Bucket List' && (
          <section className="content-page page-in">
            <PageHeading
              kicker="a thousand little tomorrows"
              title="Our bucket list"
              subtitle="A collection of things I want to experience with you — from the simplest little dates to the adventures we'll remember forever."
            />
            <div className="bucket-list">
              {[
                'Watch the sunset together and stay until the sky fills with stars',
                'Take a spontaneous road trip with our favourite songs playing',
                'Plan a cute picnic, share snacks, and talk about everything',
                'Make a scrapbook filled with photos, notes, and little memories',
                'Explore a new café and order something neither of us has tried',
                'Take silly photo-booth pictures and keep them forever',
                'Dance together to our favourite song, even if there is no music',
                'Go somewhere new and make it our special little place',
                'Celebrate a tiny achievement like it is the biggest occasion',
                'Spend a whole day together with no plans and no rush',
                'Watch a movie under one blanket with all our favourite snacks',
                'Look back at this list one day and smile at everything we did'
              ].map((item, i) => (
                <button
                  className={`bucket-item ${checked[i] ? 'done' : ''}`}
                  onClick={() => toggleTask(i)}
                  key={item}
                >
                  <span className="check">{checked[i] ? '✓' : ''}</span>
                  <span>{item}</span>
                  <span className="bucket-star">✧</span>
                </button>
              ))}
            </div>
            <p className="helper-note">
              Tap a little circle whenever we make one of these dreams a memory. And whenever we think of something new, it belongs on this list too. ♡
            </p>
          </section>
        )}

        
{page === 'Soundtrack' && (
  <section className="content-page page-in">
    <PageHeading
      kicker="songs that sound like us"
      title="Our soundtrack"
      subtitle="A little music for every moment of us."
    />

    <div className="playlist-card">
      <div className="record">♫</div>
      <div>
        <span className="hand-date">SIDE A · THE FEELINGS</span>
        <h3>Our little playlist</h3>
        <p>For slow evenings, warm hugs, and thinking of you.</p>
      </div>
    </div>

    
<div style={{
  width: '100%',
  maxWidth: '600px',
  margin: '30px auto',
  textAlign: 'center'
}}>
  <p className="helper-note">
    ♡ Bacha — Prabh Gill · playing throughout our little universe ♡
  </p>
</div>


    <div className="song-note">
      "Some songs just feel like a person."
      <span> — a little thought</span>
    </div>

    <p className="helper-note">
      ♡ Press play and let the music remind you of us.
    </p>
  </section>
)}


        {page === 'Surprise' && (
          <section className="content-page surprise-page page-in">
            <div className="surprise-box">
              <span className="surprise-stars">✧　♡　✧</span>
              <div className="eyebrow">one last little thing</div>
              <h1>A tiny surprise<br/><em>for my favourite person.</em></h1>

              {!surprise ? (
                <>
                  <p>There is something waiting for you behind this button...</p>
                  <button className="primary-btn" onClick={() => setSurprise(true)}>
                    Open your surprise ♡
                  </button>
                </>
              ) : (
                <div className="final-message">
                  <div className="big-heart">♥</div>
                  <h2>Meri Betu Bubu, meri Janeman ♡</h2>
                  <div className="shayari">
                    <p>
                      Teri aankhon mein kuch aisa sukoon milta hai,<br/>
                      Jaise thaki hui rooh ko apna jahaan milta hai.<br/>
                      Kabhi jheel si gehri, kabhi taaron si roshan,<br/>
                      Inmein dekhun toh har baar ek naya khwaab khilta hai.
                    </p>
                    <p>
                      Teri khoobsurati ko lafzon mein kaise bayaan karun,<br/>
                      Chaand se poochhun ya phoolon se tera zikr karun?<br/>
                      Teri muskurahat ke aage har nazara feeka lage,<br/>
                      Tu saamne ho toh bas tujhe hi dekha karun.
                    </p>
                    <p>
                      Par jaan, teri khoobsurati sirf chehre tak nahi,<br/>
                      Tera dil bhi kisi khoobsurat dua se kam nahi.<br/>
                      Teri narmi, tera pyaar, tera sabka khayaal rakhna,<br/>
                      Teri chhoti si fikr mein bhi kitna apnapan chhupa hai.
                    </p>
                    <p>
                      Kabhi meri galtiyon par bhi tune pyaar se samjhaya,<br/>
                      Kabhi meri khamoshi mein chhupa dard bhi pehchaan paaya.<br/>
                      Har baar sab kuch aasaan nahi tha hum dono ke liye,<br/>
                      Phir bhi tune apne pyaar se mera haath thaam kar dikhaya.
                    </p>
                    <p>
                      Shukriya meri Betu Bubu, itna beintehaa pyaar dene ke liye,<br/>
                      Mere nakhron, meri baaton aur mujhe yun apnane ke liye.<br/>
                      Mere din ka sukoon, meri muskaan ki wajah banne ke liye,<br/>
                      Aur bina gine itna pyaar lutaane ke liye.
                    </p>
                    <p>
                      Bas itni si khwahish hai, tera chehra yunhi muskurata rahe,<br/>
                      Tere dil ka har ek khoobsurat khwaab haqeeqat ban jaaye.<br/>
                      Main bhi har din tujhe samajhne ki koshish karta rahun,<br/>
                      Aur humara yeh pyaara sa rishta har din aur gehra hota jaaye.
                    </p>
                    <p>
                      Tu meri Betu, meri Bubu, meri pyaari si Janeman hai,<br/>
                      Tujhse hi meri duniya mein itni saari roshni hai.<br/>
                      Aaj, kal aur har aane wale kal mein bas yahi kehna hai —<br/>
                      Tera hona mere liye ek bahut khoobsurat rehmat hai. ♡
                    </p>
                  </div>
                  <span className="signature">Hamesha tumhara, with endless love ♡</span>
                </div>
              )}
            </div>
          </section>
        )}
      </main>

      <footer className="footer">
        <span>made with love, just for you</span>
        <span>♡</span>
        <span>our little universe · forever in progress</span>
      </footer>
    </div>
  );
}

function PageHeading({ kicker, title, subtitle }) {
  return (
    <div className="page-heading">
      <div className="eyebrow">
        <span>✿</span> {kicker} <span>✿</span>
      </div>
      <h1>{title}</h1>
      <p>{subtitle}</p>
    </div>
  );
}

export default App;
              
