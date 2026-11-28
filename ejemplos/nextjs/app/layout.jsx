import './globals.css'

export const metadata = {
  title: 'Chuy Ramírez · Desarrollador Full Stack (y de lo que haga falta)',
  description: 'Portafolio de ejemplo de Chuy Ramírez, desarrollador ficticio. Ejemplo de soymxdev.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  )
}
