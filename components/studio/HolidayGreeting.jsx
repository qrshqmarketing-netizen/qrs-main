import './HolidayGreeting.css';

export default function HolidayGreeting({ lang = 'en' }) {
  const spanish = lang === 'es';

  return (
    <section className="holiday-greeting" aria-labelledby="holiday-greeting-title" lang={spanish ? 'es' : 'en'}>
      <div className="container holiday-greeting-inner">
        <span className="holiday-greeting-star" aria-hidden="true">✦</span>
        <div className="holiday-greeting-copy">
          <p className="holiday-greeting-label">{spanish ? 'Un saludo de la familia QRS' : 'A note from the QRS family'}</p>
          <h2 id="holiday-greeting-title">{spanish ? 'Felices fiestas' : 'Season’s greetings'}</h2>
          <p>
            {spanish
              ? 'A los propietarios y clientes que confiaron sus proyectos de techado a QRS este año, gracias. Que ustedes y sus seres queridos disfruten de unas fiestas tranquilas y un próspero Año Nuevo.'
              : 'To the homeowners and clients who trusted QRS with their roofing projects this year, thank you. Wishing you and your loved ones a peaceful holiday season and a bright New Year.'}
          </p>
        </div>
        <span className="holiday-greeting-star holiday-greeting-star-last" aria-hidden="true">✦</span>
      </div>
    </section>
  );
}
