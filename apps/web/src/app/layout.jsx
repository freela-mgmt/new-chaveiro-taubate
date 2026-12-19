import "@fontsource-variable/inter"
import "@fontsource-variable/playfair-display"
import './globals.css'
import info from './info.json'
export const metadata={title:info.brand+' | '+info.headline,description:info.lead,robots:{index:false,follow:false},alternates:{canonical:info.url},icons:{icon:'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><circle cx="16" cy="16" r="15" fill="navy"/></svg>'}}
export default function Root({children}){return <html lang="pt-BR"><body>{children}</body></html>}
