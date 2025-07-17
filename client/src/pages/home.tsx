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
        <div className="relative z-10">
          <h1 className="text-6xl font-light mb-5 tracking-tight drop-shadow-lg">
            ADAC Service-Berater
          </h1>
          <p className="text-2xl opacity-90 font-light">
            Ihr digitaler Assistent für alle ADAC-Services - Powered by D-ID
            <span className="text-[hsl(15,100%,60%)] font-bold"> •</span>
          </p>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-1 border-gradient"></div>
      </div>

      {/* Main Content Container */}
      <div className="max-w-7xl mx-auto py-16 px-10">
        <h2 className="text-3xl md:text-4xl lg:text-5xl gradient-text font-light text-center mb-16 px-4 leading-tight">
          ADAC's Digital Journey
        </h2>
        
        {/* Three Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 mb-20">
          {/* Problem Statement */}
          <Card className="card-hover bg-white p-10 rounded-xl shadow-lg border border-transparent">
            <h2 className="text-[hsl(15,100%,60%)] text-4xl font-light mb-8">
              1. Problem Statement
            </h2>
            
            <p className="text-gray-700 leading-relaxed mb-4 text-lg">
              Der ADAC erhält täglich <strong className="text-[hsl(15,100%,60%)]">tausende Anfragen</strong> zu 
              Mitgliedschaften, Pannenhilfe und Versicherungen über verschiedene Kanäle.
            </p>
            
            <p className="text-gray-600 leading-relaxed mb-4">
              Die <strong className="text-[hsl(15,100%,60%)]">Servicehotlines</strong> sind häufig überlastet, 
              besonders in Stoßzeiten und bei Notfällen, was zu langen Wartezeiten führt.
            </p>
            
            <p className="text-gray-600 leading-relaxed mb-4">
              Kunden erwarten <strong className="text-[hsl(15,100%,60%)]">sofortige Hilfe</strong>, 
              insbesondere bei Pannen oder Unfällen - 24 Stunden am Tag, 7 Tage die Woche.
            </p>
            
            <p className="text-gray-600 leading-relaxed">
              Die <strong className="text-[hsl(15,100%,60%)]">Komplexität</strong> der verschiedenen Tarife, 
              Leistungen und Zusatzservices überfordert viele Mitglieder und Interessenten.
            </p>
          </Card>
          
          {/* The Challenge */}
          <Card className="card-hover bg-white p-10 rounded-xl shadow-lg border border-transparent">
            <h2 className="text-[hsl(15,100%,60%)] text-4xl font-light mb-8">
              2. The Challenge
            </h2>
            
            <div className="space-y-6">
              <div>
                <h3 className="text-[hsl(240,10%,18%)] text-xl font-semibold mb-3 border-l-4 border-[hsl(15,100%,60%)] pl-4 transition-all duration-300">
                  Service-Kapazität:
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Begrenzte Anzahl von Service-Mitarbeitern bei steigenden Anfragen.
                </p>
              </div>
              
              <div>
                <h3 className="text-[hsl(240,10%,18%)] text-xl font-semibold mb-3 border-l-4 border-[hsl(15,100%,60%)] pl-4 transition-all duration-300">
                  Reaktionszeit:
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Bei Notfällen zählt jede Minute - manuelle Prozesse verzögern die Hilfe.
                </p>
              </div>
              
              <div>
                <h3 className="text-[hsl(240,10%,18%)] text-xl font-semibold mb-3 border-l-4 border-[hsl(15,100%,60%)] pl-4 transition-all duration-300">
                  Informationskomplexität:
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Über 10 verschiedene Tarife mit jeweils unterschiedlichen Leistungen und Konditionen.
                </p>
              </div>
              
              <div>
                <h3 className="text-[hsl(240,10%,18%)] text-xl font-semibold mb-3 border-l-4 border-[hsl(15,100%,60%)] pl-4 transition-all duration-300">
                  Verfügbarkeit:
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Pannen passieren rund um die Uhr - Service muss immer erreichbar sein.
                </p>
              </div>
              
              <div>
                <h3 className="text-[hsl(240,10%,18%)] text-xl font-semibold mb-3 border-l-4 border-[hsl(15,100%,60%)] pl-4 transition-all duration-300">
                  Konsistenz:
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Einheitliche, korrekte Beratung über alle Kanäle hinweg sicherstellen.
                </p>
              </div>
            </div>
          </Card>
          
          {/* The Solution */}
          <Card className="card-hover bg-white p-10 rounded-xl shadow-lg border border-transparent">
            <h2 className="text-[hsl(15,100%,60%)] text-4xl font-light mb-8">
              3. The Solution
            </h2>
            
            <p className="text-gray-700 leading-relaxed mb-6 text-lg">
              Ein <strong className="text-[hsl(15,100%,60%)]">KI-gestützter Digital Agent</strong> powered by D-ID 
              als digitaler Erstansprechpartner.
            </p>
            
            <div className="mb-6">
              <h3 className="text-[hsl(240,10%,18%)] text-xl font-semibold mb-4 border-l-4 border-[hsl(15,100%,60%)] pl-4">
                Warum <span className="text-[hsl(15,100%,60%)]">D-ID</span> Digital Agent:
              </h3>
              <ul className="space-y-2">
                <li className="flex items-start">
                  <span className="text-[hsl(15,100%,60%)] font-bold text-xl mr-3 mt-1">•</span>
                  <span className="text-gray-600">
                    <strong className="text-[hsl(15,100%,60%)]">24/7 Verfügbarkeit</strong> ohne Wartezeiten
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-[hsl(15,100%,60%)] font-bold text-xl mr-3 mt-1">•</span>
                  <span className="text-gray-600">
                    <strong className="text-[hsl(15,100%,60%)]">Sofortige Antworten</strong> auf häufige Fragen
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-[hsl(15,100%,60%)] font-bold text-xl mr-3 mt-1">•</span>
                  <span className="text-gray-600">
                    <strong className="text-[hsl(15,100%,60%)]">Notfall-Priorisierung</strong> für kritische Situationen
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-[hsl(15,100%,60%)] font-bold text-xl mr-3 mt-1">•</span>
                  <span className="text-gray-600">
                    <strong className="text-[hsl(15,100%,60%)]">Konsistente Beratung</strong> basierend auf aktuellen Daten
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-[hsl(15,100%,60%)] font-bold text-xl mr-3 mt-1">•</span>
                  <span className="text-gray-600">
                    <strong className="text-[hsl(15,100%,60%)]">Mehrsprachiger Support</strong> für internationale Mitglieder
                  </span>
                </li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-[hsl(240,10%,18%)] text-xl font-semibold mb-4 border-l-4 border-[hsl(15,100%,60%)] pl-4">
                Technologie-Vorteile:
              </h3>
              <ul className="space-y-2">
                <li className="flex items-start">
                  <span className="text-[hsl(15,100%,60%)] font-bold text-xl mr-3 mt-1">•</span>
                  <span className="text-gray-600">
                    <strong className="text-[hsl(15,100%,60%)]">Natürliche Konversation</strong> mit empathischem Verständnis
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-[hsl(15,100%,60%)] font-bold text-xl mr-3 mt-1">•</span>
                  <span className="text-gray-600">
                    <strong className="text-[hsl(15,100%,60%)]">Komplexe Beratung</strong> zu Tarifen und Leistungen
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-[hsl(15,100%,60%)] font-bold text-xl mr-3 mt-1">•</span>
                  <span className="text-gray-600">
                    <strong className="text-[hsl(15,100%,60%)]">Sichere Datenverarbeitung</strong> gemäß DSGVO
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-[hsl(15,100%,60%)] font-bold text-xl mr-3 mt-1">•</span>
                  <span className="text-gray-600">
                    <strong className="text-[hsl(15,100%,60%)]">Skalierbarkeit</strong> für Millionen von Mitgliedern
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
