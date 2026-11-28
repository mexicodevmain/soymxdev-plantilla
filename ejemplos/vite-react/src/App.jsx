// Chuy Ramírez no existe: reemplaza todo este contenido por el tuyo.
export default function App() {
  return (
    <>
      <a className="skip-link" href="#contenido">Saltar al contenido</a>

      <p className="template-banner" role="note">
        Ejemplo de <strong>soymxdev</strong>: Chuy no existe. Cambia todo este contenido por el tuyo (y borra este aviso).
      </p>

      <main id="contenido" tabIndex={-1}>
        <section className="container" aria-labelledby="titulo-inicio">
          <p className="eyebrow">¡Qué onda! Soy</p>
          <h1 id="titulo-inicio">Chuy Ramírez</h1>
          <p className="role">Desarrollador Full Stack (y de lo que haga falta)</p>
          <p>
            Convierto café de olla en código y un “ahorita lo veo” en entregables.
            Disponible para proyectos web, migraciones de base de datos y XV años
            (llevo mi propio proyector).
          </p>
        </section>

        <section className="container" aria-labelledby="titulo-experiencia">
          <h2 id="titulo-experiencia">Experiencia</h2>
          <article className="job">
            <h3>Ingeniero de Soporte Familiar</h3>
            <p className="job-meta">Familia Ramírez (y anexas) · 2009 a la fecha</p>
            <ul>
              <li>Atendí más de 1,200 tickets de “se me borró el internet” (era el ícono del escritorio).</li>
              <li>Soporte 24/7 en las comidas del domingo, incluso con la boca llena de pozole.</li>
            </ul>
          </article>
          <article className="job">
            <h3>Líder de Deploys en Viernes</h3>
            <p className="job-meta">Taquería El Push Forzado · 2022 a 2025</p>
            <ul>
              <li>Construí el sistema de pedidos en línea. El menú se actualizaba con <code>git push --force</code>, de ahí el nombre del negocio.</li>
              <li>Estandaricé el procedimiento de rollback: desconectar el router, contar hasta diez y volverlo a conectar.</li>
            </ul>
          </article>
        </section>

        <section className="container" aria-labelledby="titulo-contacto">
          <h2 id="titulo-contacto">Contacto</h2>
          <p>¿Tienes un proyecto, un bug o una impresora que no imprime? Escríbeme y te contesto ahorita.</p>
          <ul className="contact-links">
            <li><a href="mailto:chuy@example.com">chuy@example.com</a></li>
            <li><a href="https://example.com/">GitHub<span className="visually-hidden"> de Chuy (enlace de ejemplo)</span></a></li>
            <li><a href="https://example.com/">LinkedIn<span className="visually-hidden"> de Chuy (enlace de ejemplo)</span></a></li>
          </ul>
        </section>
      </main>

      <footer className="container">
        <p>Hecho con Vite, React y café de olla. Publicado en <a href="https://soymxdev.com/">soymxdev.com</a>.</p>
        <p>Chuy Ramírez, sus empleos y sus empleadores son ficticios.</p>
      </footer>
    </>
  )
}
