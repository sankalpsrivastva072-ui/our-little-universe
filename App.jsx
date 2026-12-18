
import React, { useState } from 'react';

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
  'The way your smile changes my whole day.',
  'How you make ordinary moments feel special.',
  'Your laugh — especially when it catches you by surprise.',
  'The little things you remember.',
  'Because I can be completely myself with you.',
  'The way you make the world feel softer.',
  'All the tiny, beautiful things that make you you.',
  'Because every day gives me another reason.'
];

const letters = [
  ['For when you need a smile', 'Hey love, I hope this little note reminds you how special you are. Even on the days that feel a bit heavy, please remember that you are loved, appreciated, and never ordinary to me. ♡'],
  ['For a difficult day', 'Take a breath, sweetheart. You do not have to have everything figured out today. Be gentle with yourself. I believe in you, and I am always cheering for you.'],
  ['Just because', 'There is no special occasion today. I just wanted another excuse to tell you that having you in my life is one of my favourite things.']
];

function App() {
  const [page, setPage] = useState('Home');
  const [openedLetter, setOpenedLetter] = useState(-1);
  const [revealed, setRevealed] = useState([]);
  const [checked, setChecked] = useState([false, false, false, false, false, false]);
  const [surprise, setSurprise] = useState(false);
  const [musicOn, setMusicOn] = useState(false);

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
      <div className="top-ribbon">
        made with a little extra love <span>♡</span>
      </div>

      <header className="header">
        <button className="brand" onClick={() => go('Home')} aria-label="Go home">
          <span className="brand-mark">♡</span>
          <span>our little universe</span>
        </button>
        <button className="music-toggle" onClick={() => setMusicOn(!musicOn)}>
          {musicOn ? '♫ Music on' : '♫ Our soundtrack'}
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
              kicker="chapter by chapter"
              title="Our story"
              subtitle="Every love story has its little moments. These are ours."
            />
            <div className="timeline">
              {[
                ['The beginning', 'The day our paths crossed.', '🌱'],
                ['The first hello', 'A conversation that became something lovely.', '💌'],
                ['A favourite memory', 'One of those days I wish I could replay.', '📸'],
                ['Right now', 'Still learning, laughing, and making memories.', '🌷']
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
              Add your real dates and milestones to make this timeline yours.
            </p>
          </section>
        )}

        {page === 'Letters' && (
          <section className="content-page page-in">
            <PageHeading
              kicker="sealed with a kiss"
              title="Letters for you"
              subtitle="Little notes for whenever you need them."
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
              subtitle="Tap a little note to turn it over."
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
              There are 8 starter notes here — add your own until you reach 100!
            </p>
          </section>
        )}

        {page === 'Bucket List' && (
          <section className="content-page page-in">
            <PageHeading
              kicker="someday, somewhere, together"
              title="Our bucket list"
              subtitle="Little adventures and big dreams waiting for us."
            />
            <div className="bucket-list">
              {[
                'Watch the sunset somewhere beautiful',
                'Take a spontaneous little road trip',
                'Have a picnic under the trees',
                'Make a scrapbook together',
                'Try a new dessert place',
                'Take a photo booth picture'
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
              Tap the circle when you've done one together. Add more dreams in the code later.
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
      margin: '30px auto'
    }}>
      <iframe
        title="Our romantic playlist"
        src="https://open.spotify.com/embed/playlist/25abFah0dD0J5e8mm7UYVA?utm_source=generator"
        width="100%"
        height="380"
        style={{ borderRadius: '12px', border: 'none' }}
        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
        loading="lazy"
      ></iframe>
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
                  <h2>It's you. It's always been you.</h2>
                  <p>
                    Thank you for being part of my world. I hope this little website makes you smile whenever you visit it.
                  </p>
                  <span className="signature">all my love, always ♡</span>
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
              
