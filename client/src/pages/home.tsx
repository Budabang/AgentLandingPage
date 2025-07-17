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
    
    // Agent loading state management
    const timer = setTimeout(() => {
      const container = document.getElementById('did-agent-container');
      const agent = document.querySelector('[data-name="did-agent"]');
      
      if (agent && container) {
        container.innerHTML = '';
        container.appendChild(agent);
        
        // Apply custom styling to agent
        (agent as HTMLElement).style.width = '100%';
        (agent as HTMLElement).style.height = '100%';
        (agent as HTMLElement).style.borderRadius = '12px';
      } else {
        // Fallback if agent doesn't load
        if (container) {
          container.innerHTML = `
            <div class="text-center py-8">
              <div class="w-16 h-16 bg-red-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span class="text-red-500 text-2xl">⚠️</span>
              </div>
              <p class="text-gray-600">Agent konnte nicht geladen werden</p>
              <p class="text-sm text-gray-500 mt-2">Bitte versuchen Sie es später erneut</p>
            </div>
          `;
        }
      }
    }, 3000);
    
    return () => {
      clearTimeout(timer);
      document.head.removeChild(script);
    };
  }, []);

  return (
    <div className="min-h-screen bg-[hsl(60,4.8%,96%)]">
      {/* Hero Section */}
      <div className="hero-gradient text-white py-20 px-10 text-center relative overflow-hidden">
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
        <h2 className="text-5xl gradient-text font-light text-center mb-16">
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
      
      {/* Agent Section */}
      <div className="bg-gradient-to-br from-gray-50 to-[hsl(60,4.8%,96%)] py-20 px-10 text-center relative">
        <div className="absolute top-0 left-0 right-0 h-1 border-gradient"></div>
        
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl gradient-text font-light mb-5">
            Erleben Sie den ADAC Service-Berater
          </h2>
          <p className="text-xl text-gray-600 font-light mb-12">
            Interaktiver KI-Agent für sofortige Hilfe und Beratung
          </p>
          
          {/* Agent Container */}
          <div className="agent-container bg-white rounded-2xl p-8 shadow-2xl mx-auto max-w-4xl">
            <div id="did-agent-container" className="w-full h-96 flex items-center justify-center bg-gray-100 rounded-xl">
              <div className="text-center">
                <div className="animate-pulse mb-4">
                  <div className="w-16 h-16 bg-[hsl(15,100%,60%)] rounded-full mx-auto mb-4 flex items-center justify-center">
                    <span className="text-white text-2xl">🤖</span>
                  </div>
                </div>
                <p className="text-gray-600 text-lg">Agent wird geladen...</p>
                <p className="text-sm text-gray-500 mt-2">D-ID Agent startet in wenigen Sekunden</p>
              </div>
            </div>
            
            <div className="mt-6 text-center">
              <p className="text-lg text-[hsl(240,10%,18%)] font-medium">
                <span className="text-[hsl(15,100%,60%)] font-bold">→</span> 
                Starten Sie jetzt Ihr Gespräch mit dem ADAC Service-Berater
              </p>
              <p className="text-sm text-gray-600 mt-2">
                Verfügbar 24/7 für alle Ihre Fragen zu ADAC-Services
              </p>
            </div>
          </div>
          
          {/* Feature Highlights */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            <div className="text-center">
              <div className="w-12 h-12 bg-[hsl(15,100%,60%)] rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-white text-2xl">⚡</span>
              </div>
              <h3 className="text-xl font-semibold text-[hsl(240,10%,18%)] mb-2">Sofortige Hilfe</h3>
              <p className="text-gray-600">Keine Wartezeiten, direkte Antworten auf Ihre Fragen</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-[hsl(15,100%,60%)] rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-white text-2xl">🌍</span>
              </div>
              <h3 className="text-xl font-semibold text-[hsl(240,10%,18%)] mb-2">24/7 Verfügbar</h3>
              <p className="text-gray-600">Rund um die Uhr erreichbar, auch an Feiertagen</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-[hsl(15,100%,60%)] rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-white text-2xl">🔒</span>
              </div>
              <h3 className="text-xl font-semibold text-[hsl(240,10%,18%)] mb-2">DSGVO-konform</h3>
              <p className="text-gray-600">Sichere Datenverarbeitung nach deutschen Standards</p>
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
