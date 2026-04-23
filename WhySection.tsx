export function WhySection() {
  const cards = [
    {
      title: 'show power fast',
      text: 'hero copy should make the user feel there is a whole system behind the bot, not just a slash command list.',
    },
    {
      title: 'sell outcomes, not commands',
      text: 'say “build a money grind” and “run your server from one screen,” not “use /daily and /automod”.',
    },
    {
      title: 'make the app feel scarce',
      text: 'premium-looking layout, strong visuals, and confident copy make the bot feel more valuable before anyone even invites it.',
    },
  ];

  return (
    <section id="why" className="section-space tight-top">
      <div className="container split-section">
        <div className="section-heading left">
          <span className="eyebrow">why this kind of site converts better</span>
          <h2>you are not just building a dashboard. you are building desire.</h2>
          <p>
            the landing page should make people imagine their own server with progression, chaos, control,
            and status. that fantasy is what gets the install.
          </p>
        </div>
        <div className="stack-list">
          {cards.map((card) => (
            <article key={card.title} className="glass stack-card">
              <h3>{card.title}</h3>
              <p>{card.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}