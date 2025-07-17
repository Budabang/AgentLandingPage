import { useEffect } from 'react';
import { Card } from '@/components/ui/card';

export default function Home() {
  useEffect(() => {
    // D-ID Agent Script Integration
    const script = document.createElement('script');
    script.type = 'module';
    script.src = 'https://agent.d-id.com/v2/index.js';
    script.setAttribute('data-mode', 'fabio');
    script.setAttribute('data-client-key', 'YXV0aDB8Njc2MjdhN2I1MzJjNTllZjBmZDE2YzgwOnJOSjc5V2g3OVNxOXZCUGxaV212aw==');
    script.setAttribute('data-agent-id', 'v2_agt_BhNhLfJH');
    script.setAttribute('data-name', 'did-agent');
    script.setAttribute('data-monitor', 'true');
    script.setAttribute('data-orientation', 'horizontal');
    script.setAttribute('data-position', 'right');
    
    document.head.appendChild(script);
    
    return () => {
      // Cleanup on unmount
      const existingScript = document.querySelector('script[src="https://agent.d-id.com/v2/index.js"]');
      if (existingScript) {
        document.head.removeChild(existingScript);
      }
    };
  }, []);

  return (
    <div className="min-h-screen bg-[hsl(60,4.8%,96%)]">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-[hsl(48,100%,50%)] via-[hsl(45,100%,55%)] to-[hsl(48,100%,50%)] text-[hsl(240,10%,18%)] py-4 px-4 text-center font-semibold text-sm md:text-base shadow-sm">
        <div className="max-w-6xl mx-auto flex items-center justify-center space-x-2 flex-wrap">
          <span className="text-lg">🚀</span>
          <span>Revolutionieren Sie Ihren Kundenservice mit KI-gestützten Digital Agents</span>
          <span className="hidden md:inline">-</span>
          <a 
            href="https://meetings.salesloft.com/simpleshow/lukasdemski" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-[hsl(15,100%,60%)] font-bold hover:text-[hsl(15,100%,50%)] transition-colors underline"
          >
            Jetzt kostenlose Demo vereinbaren!
          </a>
        </div>
      </div>
      
      {/* Hero Section */}
      <div className="hero-gradient text-white py-24 px-10 text-center relative overflow-hidden">
        <div className="absolute top-4 right-4">
          <a 
            href="/dashboard" 
            className="bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-lg transition-colors backdrop-blur-sm border border-white/20"
          >
            Dashboard
          </a>
        </div>
        <div className="relative z-10">
          <h1 className="text-6xl font-light mb-5 tracking-tight drop-shadow-lg">
            Landing Page Builder
          </h1>
          <p className="text-2xl opacity-90 font-light">
            Erstellen Sie dynamische Landing Pages mit D-ID Agenten für jeden Kunden
            <span className="text-[hsl(15,100%,60%)] font-bold"> •</span>
          </p>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-1 border-gradient"></div>
      </div>

      {/* Main Content Container */}
      <div className="max-w-7xl mx-auto py-16 px-10">
        <h2 className="text-3xl md:text-4xl lg:text-5xl gradient-text font-light text-center mb-16 px-4 leading-tight">
          Wie funktioniert der Landing Page Builder?
        </h2>
        
        {/* Three Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 mb-20">
          {/* Step 1 */}
          <Card className="card-hover bg-white p-10 rounded-xl shadow-lg border border-transparent">
            <h2 className="text-[hsl(15,100%,60%)] text-4xl font-light mb-8">
              1. Kundendaten eingeben
            </h2>
            
            <p className="text-gray-700 leading-relaxed mb-4 text-lg">
              Geben Sie einfach die <strong className="text-[hsl(15,100%,60%)]">Firmeninformationen</strong> 
              Ihres Kunden in das Dashboard ein.
            </p>
            
            <p className="text-gray-600 leading-relaxed mb-4">
              <strong className="text-[hsl(15,100%,60%)]">Firmenname</strong>, Logo-URL und 
              den gewünschten URL-Slug für die personalisierte Landing Page.
            </p>
            
            <p className="text-gray-600 leading-relaxed mb-4">
              <strong className="text-[hsl(15,100%,60%)]">D-ID Agent Credentials</strong> 
              (Agent ID und Client Key) für die KI-Integration.
            </p>
            
            <p className="text-gray-600 leading-relaxed">
              <strong className="text-[hsl(15,100%,60%)]">Meeting Link</strong> 
              für Terminbuchungen direkt in der Landing Page.
            </p>
          </Card>
          
          {/* Step 2 */}
          <Card className="card-hover bg-white p-10 rounded-xl shadow-lg border border-transparent">
            <h2 className="text-[hsl(15,100%,60%)] text-4xl font-light mb-8">
              2. Landing Page erstellen
            </h2>
            
            <div className="space-y-6">
              <div>
                <h3 className="text-[hsl(240,10%,18%)] text-xl font-semibold mb-3 border-l-4 border-[hsl(15,100%,60%)] pl-4 transition-all duration-300">
                  Automatische Generierung:
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Das System erstellt automatisch eine personalisierte Landing Page mit allen Kundendaten.
                </p>
              </div>
              
              <div>
                <h3 className="text-[hsl(240,10%,18%)] text-xl font-semibold mb-3 border-l-4 border-[hsl(15,100%,60%)] pl-4 transition-all duration-300">
                  D-ID Integration:
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Der KI-Agent wird automatisch mit den Kundendaten konfiguriert und eingebettet.
                </p>
              </div>
              
              <div>
                <h3 className="text-[hsl(240,10%,18%)] text-xl font-semibold mb-3 border-l-4 border-[hsl(15,100%,60%)] pl-4 transition-all duration-300">
                  Branded Design:
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Logo, Firmenname und Branding werden nahtlos in das professionelle Design integriert.
                </p>
              </div>
              
              <div>
                <h3 className="text-[hsl(240,10%,18%)] text-xl font-semibold mb-3 border-l-4 border-[hsl(15,100%,60%)] pl-4 transition-all duration-300">
                  Call-to-Action:
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Meeting-Links werden automatisch in Banner und CTA-Bereiche eingebunden.
                </p>
              </div>
              
              <div>
                <h3 className="text-[hsl(240,10%,18%)] text-xl font-semibold mb-3 border-l-4 border-[hsl(15,100%,60%)] pl-4 transition-all duration-300">
                  Sofort verfügbar:
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Die Landing Page ist sofort unter /page/ihr-slug erreichbar und einsatzbereit.
                </p>
              </div>
            </div>
          </Card>
          
          {/* Step 3 */}
          <Card className="card-hover bg-white p-10 rounded-xl shadow-lg border border-transparent">
            <h2 className="text-[hsl(15,100%,60%)] text-4xl font-light mb-8">
              3. Kunden überzeugen
            </h2>
            
            <p className="text-gray-700 leading-relaxed mb-6 text-lg">
              Jede <strong className="text-[hsl(15,100%,60%)]">Landing Page</strong> zeigt automatisch 
              die Vorteile eines D-ID Agenten für das jeweilige Unternehmen.
            </p>
            
            <div className="mb-6">
              <h3 className="text-[hsl(240,10%,18%)] text-xl font-semibold mb-4 border-l-4 border-[hsl(15,100%,60%)] pl-4">
                Automatisch personalisierte Inhalte:
              </h3>
              <ul className="space-y-2">
                <li className="flex items-start">
                  <span className="text-[hsl(15,100%,60%)] font-bold text-xl mr-3 mt-1">•</span>
                  <span className="text-gray-600">
                    <strong className="text-[hsl(15,100%,60%)]">Firmenspezifische Headlines</strong> mit Kundenbranding
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-[hsl(15,100%,60%)] font-bold text-xl mr-3 mt-1">•</span>
                  <span className="text-gray-600">
                    <strong className="text-[hsl(15,100%,60%)]">Integrierter Live-Agent</strong> direkt auf der Seite
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-[hsl(15,100%,60%)] font-bold text-xl mr-3 mt-1">•</span>
                  <span className="text-gray-600">
                    <strong className="text-[hsl(15,100%,60%)]">Terminbuchung</strong> im Banner und CTA-Bereich
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-[hsl(15,100%,60%)] font-bold text-xl mr-3 mt-1">•</span>
                  <span className="text-gray-600">
                    <strong className="text-[hsl(15,100%,60%)]">Professionelles Design</strong> mit ADAC x D-ID Branding
                  </span>
                </li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-[hsl(240,10%,18%)] text-xl font-semibold mb-4 border-l-4 border-[hsl(15,100%,60%)] pl-4">
                Sofort einsatzbereit:
              </h3>
              <ul className="space-y-2">
                <li className="flex items-start">
                  <span className="text-[hsl(15,100%,60%)] font-bold text-xl mr-3 mt-1">•</span>
                  <span className="text-gray-600">
                    <strong className="text-[hsl(15,100%,60%)]">Responsive Design</strong> für alle Geräte optimiert
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-[hsl(15,100%,60%)] font-bold text-xl mr-3 mt-1">•</span>
                  <span className="text-gray-600">
                    <strong className="text-[hsl(15,100%,60%)]">Schnelle Ladezeiten</strong> und SEO-optimiert
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-[hsl(15,100%,60%)] font-bold text-xl mr-3 mt-1">•</span>
                  <span className="text-gray-600">
                    <strong className="text-[hsl(15,100%,60%)]">Eindeutige URL</strong> für jeden Kunden
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-[hsl(15,100%,60%)] font-bold text-xl mr-3 mt-1">•</span>
                  <span className="text-gray-600">
                    <strong className="text-[hsl(15,100%,60%)]">Verwaltung</strong> über zentrales Dashboard
                  </span>
                </li>
              </ul>
            </div>
          </Card>
        </div>
        
        {/* Partner Section */}
        <div className="bg-white rounded-xl p-16 flex items-center justify-center gap-12 shadow-lg mb-20">
          <div className="bg-[hsl(48,100%,50%)] text-black px-10 py-4 rounded-lg font-black text-4xl tracking-tight">
            ADAC
          </div>
          <span className="text-4xl text-gray-300 font-light">+</span>
          <div className="bg-[hsl(240,10%,18%)] text-white px-10 py-4 rounded-lg relative">
            <span className="text-4xl font-bold tracking-tight">D-iD</span>
            <div className="absolute -top-2 right-4 flex space-x-2">
              <div className="w-2 h-2 bg-[hsl(15,100%,60%)] rounded-full"></div>
              <div className="w-2 h-2 bg-[hsl(15,100%,60%)] rounded-full"></div>
              <div className="w-2 h-2 bg-[hsl(15,100%,60%)] rounded-full"></div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Call-to-Action Section */}
      <div className="bg-gradient-to-br from-gray-50 to-[hsl(60,4.8%,96%)] py-20 px-10 text-center relative">
        <div className="absolute top-0 left-0 right-0 h-1 border-gradient"></div>
        
        <div className="max-w-4xl mx-auto">
          <h2 className="text-5xl gradient-text font-light mb-8">
            Lassen Sie uns jetzt über Ihren Service-Berater sprechen
          </h2>
          <p className="text-xl text-gray-600 font-light mb-12">
            Gemeinsam entwickeln wir die perfekte KI-Lösung für Ihr Unternehmen
          </p>
          
          {/* CTA Container */}
          <div className="bg-white rounded-2xl p-12 shadow-2xl mx-auto">
            <div className="mb-8">
              <div className="w-20 h-20 bg-[hsl(15,100%,60%)] rounded-full mx-auto mb-6 flex items-center justify-center">
                <span className="text-white text-3xl">📅</span>
              </div>
              <h3 className="text-3xl font-semibold text-[hsl(240,10%,18%)] mb-4">
                Termin buchen
              </h3>
              <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
                Entdecken Sie die Möglichkeiten eines digitalen Service-Beraters für Ihr Unternehmen. 
                In einem persönlichen Gespräch zeigen wir Ihnen, wie D-ID Ihre Kundenbetreuung revolutionieren kann.
              </p>
            </div>
            
            <a 
              href="https://meetings.salesloft.com/simpleshow/lukasdemski" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-block bg-[hsl(15,100%,60%)] hover:bg-[hsl(15,100%,55%)] text-white text-xl font-semibold px-12 py-4 rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-xl"
            >
              <span className="mr-3">→</span>
              Jetzt kostenloses Beratungsgespräch buchen
            </a>
            
            <div className="mt-8 text-sm text-gray-500">
              <p>✓ 30 Minuten persönliche Beratung</p>
              <p>✓ Individuelle Lösungskonzepte</p>
              <p>✓ Sofortige Umsetzungsmöglichkeiten</p>
            </div>
          </div>
          
          {/* Feature Highlights */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            <div className="text-center">
              <div className="w-12 h-12 bg-[hsl(15,100%,60%)] rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-white text-2xl">⚡</span>
              </div>
              <h3 className="text-xl font-semibold text-[hsl(240,10%,18%)] mb-2">Sofortige Implementierung</h3>
              <p className="text-gray-600">Schnelle Integration in bestehende Systeme</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-[hsl(15,100%,60%)] rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-white text-2xl">🎯</span>
              </div>
              <h3 className="text-xl font-semibold text-[hsl(240,10%,18%)] mb-2">Maßgeschneidert</h3>
              <p className="text-gray-600">Individuelle Anpassung an Ihre Bedürfnisse</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-[hsl(15,100%,60%)] rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-white text-2xl">📈</span>
              </div>
              <h3 className="text-xl font-semibold text-[hsl(240,10%,18%)] mb-2">Messbare Erfolge</h3>
              <p className="text-gray-600">ROI-Tracking und Performance-Analyse</p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Footer */}
      <footer className="bg-[hsl(240,10%,18%)] text-white py-10 px-10 text-center">
        <div className="max-w-4xl mx-auto">
          <p className="text-sm opacity-80">
            © 2025 ADAC e.V. - Powered by{' '}
            <a href="https://www.d-id.com" className="text-[hsl(15,100%,60%)] hover:underline">
              D-ID Digital Agents
            </a>
          </p>
          <p className="text-xs opacity-60 mt-2">
            Alle Rechte vorbehalten. DSGVO-konforme Datenverarbeitung.
          </p>
        </div>
      </footer>
    </div>
  );
}
