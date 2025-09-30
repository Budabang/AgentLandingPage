import { useEffect, useState, useRef } from 'react';
import { useParams } from 'wouter';
import { useQuery } from '@tanstack/react-query';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { type LandingPage } from '@shared/schema';
import { X, Mic, MicOff } from 'lucide-react';
import * as sdk from '@d-id/client-sdk';
import simpleshowLogo from '@assets/logo_simpleshow_D-ID_V2_1758761504859.png';
import aiAvatarBg from '@assets/lukasdertester_hnliches_Bild._Es_geht_um_AI_Avatare_--ar_21_-_039b4986-77e9-421a-bc33-342a9acecc2b_0_1758849640090.png';
import didLogo from '@assets/D-iD Logo_1759018172354.png';
import agentThumbnail from '@assets/thumbnail (3)_1759018178357.png';

// KAM Template - Embedded Avatar Style Interface
function renderKAMTemplate(
  landingPage: LandingPage, 
  isVideoPlaying: boolean, 
  setIsVideoPlaying: (playing: boolean) => void,
  activateAgent: () => void,
  chatMessages: Array<{role: 'user' | 'agent', text: string}>,
  setChatMessages: (messages: Array<{role: 'user' | 'agent', text: string}> | ((prev: Array<{role: 'user' | 'agent', text: string}>) => Array<{role: 'user' | 'agent', text: string}>)) => void,
  chatInput: string,
  setChatInput: (input: string) => void,
  isAgentSpeaking: boolean,
  setIsAgentSpeaking: (speaking: boolean) => void,
  agentManagerRef: React.MutableRefObject<any>,
  audioEnabled: boolean,
  setAudioEnabled: (enabled: boolean) => void,
  isRecording: boolean,
  toggleSpeechRecognition: () => void,
  speechSupported: boolean,
  isChatOpen: boolean,
  setIsChatOpen: (open: boolean) => void,
  isAudioMuted: boolean,
  setIsAudioMuted: (muted: boolean) => void,
  toggleAudioMute: () => void
) {
  return (
    <div className="min-h-screen bg-did-black text-white relative flex">
      {/* Main Video Container - Full Width */}
      <div className={`flex-1 relative ${isChatOpen ? 'mr-96' : ''} transition-all duration-300`}>
        {/* D-ID Agent Video */}
        <div className="relative h-screen flex items-center justify-center">
          <div className="relative w-full max-w-4xl aspect-video">
            <video 
              id="did-stream-video"
              autoPlay
              muted
              playsInline
              className="absolute inset-0 w-full h-full object-contain"
              style={{ zIndex: 1 }}
              data-testid="agent-video"
            />
            <video 
              id="did-idle-video"
              autoPlay
              muted
              loop
              playsInline
              className="absolute inset-0 w-full h-full object-contain"
              style={{ zIndex: 2 }}
              data-testid="agent-idle-video"
            />
          
          {/* Audio Enable Overlay */}
          {!audioEnabled && (
            <button
              onClick={() => {
                const videoEl = document.getElementById('did-stream-video') as HTMLVideoElement;
                if (videoEl) {
                  videoEl.muted = false;
                  videoEl.play().catch(e => console.log('Play failed:', e));
                  setAudioEnabled(true);
                  setIsAudioMuted(false); // Also update mute state
                  console.log('Audio enabled by user interaction');
                }
              }}
              className="absolute inset-0 w-full h-full bg-black/30 hover:bg-black/40 flex items-center justify-center transition-all duration-200 cursor-pointer"
              style={{ zIndex: 9 }}
              data-testid="button-enable-audio"
            >
              <div className="bg-did-orange text-white px-8 py-4 rounded-xl font-semibold text-lg shadow-2xl">
                🔊 Klicken für Audio
              </div>
            </button>
          )}
          
          {/* Top Controls */}
          <div className="absolute top-6 right-6 flex gap-3" style={{ zIndex: 10 }}>
            <div className="bg-gray-800/80 backdrop-blur-sm px-4 py-2 rounded-lg text-sm font-medium">
              DE
            </div>
            <button 
              onClick={toggleAudioMute}
              className="bg-gray-800/80 backdrop-blur-sm px-3 py-2 rounded-lg hover:bg-gray-700/80 transition-colors"
              data-testid="button-audio-toggle"
            >
              {isAudioMuted ? (
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M9.383 3.076A1 1 0 0110 4v12a1 1 0 01-1.707.707L4.586 13H2a1 1 0 01-1-1V8a1 1 0 011-1h2.586l3.707-3.707a1 1 0 011.09-.217zM12.293 7.293a1 1 0 011.414 0L15 8.586l1.293-1.293a1 1 0 111.414 1.414L16.414 10l1.293 1.293a1 1 0 01-1.414 1.414L15 11.414l-1.293 1.293a1 1 0 01-1.414-1.414L13.586 10l-1.293-1.293a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.383 3.076A1 1 0 0110 4v12a1 1 0 01-1.707.707L4.586 13H2a1 1 0 01-1-1V8a1 1 0 011-1h2.586l3.707-3.707a1 1 0 011.09-.217zM14.657 2.929a1 1 0 011.414 0A9.972 9.972 0 0119 10a9.972 9.972 0 01-2.929 7.071 1 1 0 01-1.414-1.414A7.971 7.971 0 0017 10c0-2.21-.894-4.208-2.343-5.657a1 1 0 010-1.414zm-2.829 2.828a1 1 0 011.415 0A5.983 5.983 0 0115 10a5.984 5.984 0 01-1.757 4.243 1 1 0 01-1.415-1.415A3.984 3.984 0 0013 10a3.983 3.983 0 00-1.172-2.828 1 1 0 010-1.415z" />
                </svg>
              )}
            </button>
          </div>
          
          {/* Avatar Name - Bottom Left */}
          <div className="absolute bottom-24 left-6" style={{ zIndex: 10 }}>
            <h3 className="text-2xl font-semibold text-white drop-shadow-lg">Ambassador Amber</h3>
          </div>
          
          {/* Bottom Controls */}
          <div className="absolute bottom-6 left-0 right-0 flex items-center justify-center gap-6" style={{ zIndex: 10 }}>
            {/* Microphone Button */}
            {speechSupported && (
              <button
                onClick={toggleSpeechRecognition}
                className={`w-14 h-14 rounded-full flex items-center justify-center transition-all duration-200 ${
                  isRecording ? 'bg-red-600 hover:bg-red-700' : 'bg-gray-800/80 hover:bg-gray-700/80 backdrop-blur-sm'
                }`}
                data-testid="button-microphone"
              >
                <Mic className="w-6 h-6 text-white" />
              </button>
            )}
            
            {/* Center Area - Audio Visualization or "Talk to interrupt" */}
            <div className="flex items-center justify-center min-w-[200px]">
              {isRecording ? (
                <div className="flex items-center gap-1">
                  {[...Array(10)].map((_, i) => (
                    <div
                      key={i}
                      className="w-1 bg-white rounded-full animate-pulse"
                      style={{
                        height: `${Math.random() * 24 + 8}px`,
                        animationDelay: `${i * 0.1}s`,
                        animationDuration: '0.6s'
                      }}
                    />
                  ))}
                </div>
              ) : (
                <span className="text-white/80 text-sm font-medium">Talk to interrupt</span>
              )}
            </div>
            
            {/* Chat Button */}
            <button
              onClick={() => setIsChatOpen(!isChatOpen)}
              className="w-14 h-14 rounded-full bg-gray-800/80 hover:bg-gray-700/80 backdrop-blur-sm flex items-center justify-center transition-all duration-200"
              data-testid="button-toggle-chat"
            >
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
              </svg>
            </button>
          </div>
          </div>
        </div>
      </div>
      
      {/* Chat Sidebar - Opens from right */}
      {isChatOpen && (
        <div className="fixed right-0 top-0 bottom-0 w-96 bg-white shadow-2xl z-50 flex flex-col">
          {/* Chat Header */}
          <div className="bg-white border-b border-gray-200 p-4 flex items-center justify-between">
            <h3 className="text-xl font-semibold text-gray-900">Chat</h3>
            <button
              onClick={() => setIsChatOpen(false)}
              className="text-gray-500 hover:text-gray-700 transition-colors"
              data-testid="button-close-chat"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
          
          {/* Chat Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50" data-testid="chat-messages">
            {chatMessages.length === 0 ? (
              <div className="text-center text-gray-500 py-8">
                <p>Hey, I'm Amber your D-ID Avatar — Here to sprinkle some avatar...</p>
              </div>
            ) : (
              chatMessages.map((msg, idx) => (
                <div 
                  key={idx}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div 
                    className={`max-w-[80%] px-4 py-2 rounded-2xl ${
                      msg.role === 'user' 
                        ? 'bg-gray-200 text-gray-900' 
                        : 'bg-white text-gray-900 border border-gray-200'
                    }`}
                    data-testid={`chat-message-${msg.role}-${idx}`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))
            )}
            {isAgentSpeaking && (
              <div className="flex justify-start">
                <div className="bg-white text-gray-900 px-4 py-2 rounded-2xl border border-gray-200">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0ms'}}></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '150ms'}}></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '300ms'}}></div>
                  </div>
                </div>
              </div>
            )}
          </div>
          
          {/* Chat Input */}
          <div className="border-t border-gray-200 p-4 bg-white">
            <form 
              onSubmit={(e) => {
                e.preventDefault();
                if (chatInput.trim() && agentManagerRef.current) {
                  if (!audioEnabled) {
                    const videoEl = document.getElementById('did-stream-video') as HTMLVideoElement;
                    if (videoEl) {
                      videoEl.muted = false;
                      videoEl.play().catch(err => console.log('Play failed:', err));
                      setAudioEnabled(true);
                    }
                  }
                  
                  setChatMessages(prev => [...prev, { role: 'user', text: chatInput }]);
                  setIsAgentSpeaking(true);
                  agentManagerRef.current.chat(chatInput);
                  setChatInput('');
                }
              }}
              className="flex gap-2"
            >
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Type your message here"
                className="flex-1 bg-gray-100 text-gray-900 border-0 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gray-300"
                data-testid="input-chat"
              />
              <button
                type="submit"
                disabled={!chatInput.trim() || !agentManagerRef.current}
                className="bg-gray-200 hover:bg-gray-300 text-gray-700 p-3 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                data-testid="button-send-chat"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </button>
            </form>
          </div>
        </div>
      )}
      
    </div>
  );
}

export default function DynamicLanding() {
  const { slug } = useParams<{ slug: string }>();
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const agentManagerRef = useRef<any>(null);
  const [chatMessages, setChatMessages] = useState<Array<{role: 'user' | 'agent', text: string}>>([]);
  const [chatInput, setChatInput] = useState('');
  const [isAgentSpeaking, setIsAgentSpeaking] = useState(false);
  const lastMessageIdRef = useRef<string | null>(null);
  const [audioEnabled, setAudioEnabled] = useState(false);
  const streamVideoRef = useRef<HTMLVideoElement | null>(null);
  
  // Speech Recognition State
  const [isRecording, setIsRecording] = useState(false);
  const recognitionRef = useRef<any>(null);
  const [speechSupported, setSpeechSupported] = useState(false);
  
  // Chat State
  const [isChatOpen, setIsChatOpen] = useState(false);
  
  // Audio Mute State for toggle button
  const [isAudioMuted, setIsAudioMuted] = useState(true);

  const { data: landingPage, isLoading, error } = useQuery<LandingPage>({
    queryKey: ['/api/landing-pages', slug],
    queryFn: async () => {
      const response = await fetch(`/api/landing-pages/${slug}`);
      if (!response.ok) {
        throw new Error('Landing page not found');
      }
      return response.json();
    },
  });

  // Helper function to check if element is visible and clickable
  const isElementVisible = (element: HTMLElement): boolean => {
    return element.offsetWidth > 0 && element.offsetHeight > 0 && 
           getComputedStyle(element).visibility !== 'hidden' &&
           getComputedStyle(element).display !== 'none';
  };
  
  // Helper function to find visible buttons within a container
  const findVisibleButtons = (container: HTMLElement, selectors: string[]): HTMLElement | null => {
    for (const selector of selectors) {
      const buttons = container.querySelectorAll(selector);
      for (let i = 0; i < buttons.length; i++) {
        const button = buttons[i];
        if (button instanceof HTMLElement && isElementVisible(button)) {
          return button;
        }
      }
    }
    return null;
  };
  
  // Helper function to ensure widget visibility (handles lazy widget creation)
  const ensureWidgetVisible = (maxRetries = 5, delay = 500): Promise<boolean> => {
    return new Promise((resolve) => {
      let retries = 0;
      
      const checkAndActivate = () => {
        const didWidget = document.querySelector('[data-name="did-agent"]');
        if (didWidget) {
          didWidget.classList.add('agent-activated');
          console.log('D-ID widget found and activated');
          resolve(true);
        } else if (retries < maxRetries) {
          retries++;
          console.log(`D-ID widget not found, retrying in ${delay}ms (${retries}/${maxRetries})`);
          setTimeout(checkAndActivate, delay);
        } else {
          console.warn('D-ID widget was not created after maximum retries');
          resolve(false);
        }
      };
      
      checkAndActivate();
    });
  };

  // Function to activate the D-ID agent by clicking its specific button
  const activateAgent = () => {
    console.log('Attempting to activate D-ID agent...');
    
    // Strategy 1: Look for the specific D-ID agent button by data-testid
    const specificSelectors = [
      '[data-testid="didagent__fabio__button"]',
      '[data-testid*="didagent"][data-testid*="fabio"]',
      '[data-testid*="didagent"][data-testid*="button"]'
    ];
    
    for (const selector of specificSelectors) {
      const button = document.querySelector(selector);
      if (button instanceof HTMLElement && isElementVisible(button)) {
        console.log(`D-ID agent button found via selector: ${selector}`, button);
        button.click();
        
        // Handle both immediate and lazy widget creation
        ensureWidgetVisible().then(success => {
          if (!success) {
            console.warn('Widget activation may have failed');
          }
        });
        
        console.log('D-ID agent button clicked successfully');
        return;
      }
    }
    
    // Strategy 2: Search within the D-ID widget for visible buttons
    const didWidget = document.querySelector('[data-name="did-agent"]');
    if (didWidget instanceof HTMLElement) {
      console.log('D-ID widget found, searching for visible buttons...');
      
      const buttonSelectors = [
        'button[data-testid*="didagent"]',
        'button[data-testid*="fabio"]',
        'button[aria-label*="chat"]',
        'button[aria-label*="video"]',
        'button[role="button"]',
        'button',
        '[role="button"]',
        '.agent-button',
        '.chat-button',
        '.start-button',
        '.launcher',
        '.trigger'
      ];
      
      const visibleButton = findVisibleButtons(didWidget, buttonSelectors);
      if (visibleButton) {
        console.log('Visible button found in D-ID widget:', visibleButton);
        visibleButton.click();
        didWidget.classList.add('agent-activated');
        console.log('D-ID agent activated via widget button');
        return;
      }
      
      // If no button found but widget exists, try clicking the widget itself
      if (isElementVisible(didWidget)) {
        console.log('No visible button found, clicking D-ID widget directly');
        didWidget.click();
        didWidget.classList.add('agent-activated');
        return;
      }
    }
    
    // Strategy 3: Global search for any visible D-ID agent button
    console.log('Widget approach failed, trying global search...');
    const globalSelectors = [
      'button[data-testid*="didagent"]',
      'button[data-testid*="fabio"]',
      'button[aria-label*="chat"]',
      'button[aria-label*="video"]'
    ];
    
    for (const selector of globalSelectors) {
      const buttons = document.querySelectorAll(selector);
      for (let i = 0; i < buttons.length; i++) {
        const button = buttons[i];
        if (button instanceof HTMLElement && isElementVisible(button)) {
          console.log(`Visible D-ID button found globally via ${selector}:`, button);
          button.click();
          
          // Handle both immediate and lazy widget creation
          ensureWidgetVisible();
          
          console.log('D-ID agent button clicked successfully');
          return;
        }
      }
    }
    
    // Strategy 4: Retry after short delay (for delayed widget renders)
    console.log('No visible D-ID agent found, retrying after delay...');
    setTimeout(() => {
      const retryButton = document.querySelector('[data-testid="didagent__fabio__button"]');
      if (retryButton instanceof HTMLElement && isElementVisible(retryButton)) {
        console.log('D-ID agent button found on retry:', retryButton);
        retryButton.click();
        
        // Handle both immediate and lazy widget creation
        ensureWidgetVisible().then(success => {
          if (!success) {
            console.warn('Widget activation may have failed');
          }
        });
      } else {
        console.error('D-ID agent activation failed: No visible, clickable agent button found');
      }
    }, 1000);
  };

  useEffect(() => {
    if (!landingPage?.embedCode) return;
    if (landingPage.templateType !== 'kam') return; // Only for KAM templates
    
    // Parse embed code to extract agentId and clientKey
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = landingPage.embedCode;
    const scriptElement = tempDiv.querySelector('script');
    
    if (!scriptElement) return;
    
    const agentId = scriptElement.getAttribute('data-agent-id') || '';
    const clientKey = scriptElement.getAttribute('data-client-key') || '';
    
    if (!agentId || !clientKey) {
      console.error('Missing agentId or clientKey in embed code');
      return;
    }
    
    console.log('Initializing D-ID Agent SDK...');
    
    // Get video elements
    const streamVideoElement = document.getElementById('did-stream-video') as HTMLVideoElement;
    const idleVideoElement = document.getElementById('did-idle-video') as HTMLVideoElement;
    const connectionStatus = document.getElementById('did-connection-status');
    const videoWrapper = document.getElementById('did-agent-video-wrapper');
    
    if (!streamVideoElement || !idleVideoElement) {
      console.error('Video elements not found');
      return;
    }
    
    // Define SDK callbacks
    const callbacks = {
      // Link the HTML Video element with the WebRTC Stream Object
      onSrcObjectReady(value: MediaStream) {
        console.log('SrcObject Ready');
        streamVideoElement.srcObject = value;
        
        // Unmute after a short delay to ensure the stream is ready
        setTimeout(() => {
          streamVideoElement.muted = false;
          streamVideoElement.play().catch(e => console.log('Stream video play failed:', e));
          console.log('Stream video unmuted and playing');
        }, 100);
        
        return value;
      },
      
      // Connection States callback method
      onConnectionStateChange(state: string) {
        console.log('Connection State:', state);
        
        if (connectionStatus) {
          if (state === 'connecting') {
            connectionStatus.textContent = 'Verbinde...';
            connectionStatus.className = 'absolute top-4 right-4 px-4 py-2 rounded-full bg-yellow-500/80 backdrop-blur-sm text-sm font-medium text-white';
          } else if (state === 'connected') {
            connectionStatus.textContent = 'Verbunden';
            connectionStatus.className = 'absolute top-4 right-4 px-4 py-2 rounded-full bg-green-500/80 backdrop-blur-sm text-sm font-medium text-white';
            
            // Set idle video if available from agent manager
            const agent = agentManagerRef.current?.agent;
            if (agent?.presenter?.idle_video) {
              idleVideoElement.src = agent.presenter.idle_video;
              idleVideoElement.play().catch(e => console.log('Idle video play failed:', e));
            }
          } else if (state === 'disconnected' || state === 'closed') {
            connectionStatus.textContent = 'Getrennt';
            connectionStatus.className = 'absolute top-4 right-4 px-4 py-2 rounded-full bg-red-500/80 backdrop-blur-sm text-sm font-medium text-white';
          }
        }
      },
      
      // Video State callback method
      onVideoStateChange(state: string) {
        console.log('Video State:', state);
        
        // Don't hide videos - keep both visible and let the stream naturally overlay the idle
        // The stream video will show content when the agent speaks
        if (state === 'START' || state === 'start' || state === 'playing') {
          // Agent is speaking - ensure stream video is on top
          streamVideoElement.style.zIndex = '2';
          idleVideoElement.style.zIndex = '1';
          console.log('Agent speaking - stream video on top');
        } else if (state === 'STOP' || state === 'stop' || state === 'idle') {
          // Agent stopped - show idle video on top
          streamVideoElement.style.zIndex = '1';
          idleVideoElement.style.zIndex = '2';
          console.log('Agent idle - idle video on top');
        }
      },
      
      // New messages callback
      onNewMessage(messages: any[], type: string) {
        console.log('New Message - Type:', type, 'Messages:', messages);
        
        // Only process 'final' or 'complete' messages, ignore partial/streaming updates
        if (type !== 'final' && type !== 'complete' && type !== 'answer') {
          console.log('Skipping non-final message type:', type);
          return;
        }
        
        if (messages && messages.length > 0) {
          const latestMessage = messages[messages.length - 1];
          
          // Only process assistant messages and deduplicate by message ID
          if (latestMessage.role === 'assistant' && latestMessage.content) {
            const messageId = latestMessage.id || JSON.stringify(latestMessage.content);
            
            // Skip if we already processed this message
            if (lastMessageIdRef.current === messageId) {
              console.log('Skipping duplicate message:', messageId);
              return;
            }
            
            lastMessageIdRef.current = messageId;
            setIsAgentSpeaking(false);
            
            // D-ID content is an array of objects like { type: 'output_text', text: '...' }
            let messageText = '';
            
            if (Array.isArray(latestMessage.content)) {
              messageText = latestMessage.content
                .filter((item: any) => item.type === 'output_text' && item.text)
                .map((item: any) => item.text)
                .join(' ');
            } else if (typeof latestMessage.content === 'string') {
              messageText = latestMessage.content;
            }
            
            if (messageText.trim()) {
              console.log('Adding agent message:', messageText);
              setChatMessages(prev => [...prev, { role: 'agent', text: messageText }]);
            }
          }
        }
      },
      
      // Error handling
      onError(error: Error, errorData?: any) {
        console.error('Agent Error:', error, errorData);
        if (connectionStatus) {
          connectionStatus.textContent = 'Fehler';
          connectionStatus.className = 'absolute top-4 right-4 px-4 py-2 rounded-full bg-red-500/80 backdrop-blur-sm text-sm font-medium text-white';
        }
      }
    };
    
    // Define stream options
    const streamOptions = {
      compatibilityMode: 'on' as const,
      streamWarmup: true
    };
    
    // Initialize Agent Manager (async)
    const initializeAgent = async () => {
      try {
        console.log('Creating Agent Manager with ID:', agentId);
        
        agentManagerRef.current = await sdk.createAgentManager(agentId, {
          mode: 'webrtc' as any,
          auth: { type: 'key', clientKey },
          callbacks,
          streamOptions
        });
        
        console.log('Agent Manager created, connecting...');
        
        // Connect to agent
        await agentManagerRef.current.connect();
        console.log('Agent connected successfully');
      } catch (error) {
        console.error('Failed to create/connect Agent Manager:', error);
      }
    };
    
    initializeAgent();
    
    // Load YouCanBookMe embed code for KAM template
    const ycbContainer = document.getElementById('ycb-booking-container');
    if (ycbContainer) {
      // Create and insert the script element directly
      const ycbScript = document.createElement('script');
      ycbScript.src = 'https://embed.ycb.me';
      ycbScript.async = true;
      ycbScript.setAttribute('data-domain', 'svengabbertmysimpleshow');
      ycbScript.setAttribute('data-displaymode', 'auto');
      ycbContainer.appendChild(ycbScript);
      
      console.log('YouCanBookMe embed code inserted into container');
    }
    
    // Cleanup function
    return () => {
      console.log('Cleaning up Agent Manager...');
      
      if (agentManagerRef.current) {
        try {
          agentManagerRef.current.disconnect();
        } catch (error) {
          console.error('Error disconnecting agent:', error);
        }
        agentManagerRef.current = null;
      }
      
      // Cleanup YouCanBookMe embed
      const ycbContainer = document.getElementById('ycb-booking-container');
      if (ycbContainer) {
        ycbContainer.innerHTML = '';
      }
    };
  }, [landingPage, agentManagerRef]);

  // Speech Recognition initialization
  useEffect(() => {
    // Check browser support for Web Speech API
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    
    if (SpeechRecognition) {
      setSpeechSupported(true);
      const recognition = new SpeechRecognition();
      
      recognition.continuous = true; // Continuous listening mode - can speak continuously
      recognition.interimResults = true; // Show real-time results
      recognition.lang = 'de-DE'; // German language
      
      recognition.onstart = () => {
        console.log('Speech recognition started');
        setIsRecording(true);
      };
      
      recognition.onresult = (event: any) => {
        const transcript = event.results[event.results.length - 1][0].transcript;
        console.log('Speech result:', transcript);
        
        // If it's a final result, send to agent
        if (event.results[event.results.length - 1].isFinal) {
          console.log('Final transcript:', transcript);
          
          // Enable audio on first speech send if not already enabled
          if (!audioEnabled) {
            const videoEl = document.getElementById('did-stream-video') as HTMLVideoElement;
            if (videoEl) {
              videoEl.muted = false;
              videoEl.play().catch(err => console.log('Play failed:', err));
              setAudioEnabled(true);
              console.log('Audio enabled via speech input');
            }
          }
          
          // Add user message and send to agent
          setChatMessages(prev => [...prev, { role: 'user', text: transcript }]);
          if (agentManagerRef.current) {
            setIsAgentSpeaking(true);
            agentManagerRef.current.chat(transcript);
          }
          
          setIsRecording(false);
        } else {
          // Update input field with interim result
          setChatInput(transcript);
        }
      };
      
      recognition.onerror = (event: any) => {
        console.error('Speech recognition error:', event.error);
        setIsRecording(false);
      };
      
      recognition.onend = () => {
        console.log('Speech recognition ended');
        setIsRecording(false);
      };
      
      recognitionRef.current = recognition;
    } else {
      console.warn('Speech recognition not supported in this browser');
      setSpeechSupported(false);
    }
    
    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.abort();
      }
    };
  }, [audioEnabled, agentManagerRef]);
  
  // Speech recognition start/stop function
  const toggleSpeechRecognition = () => {
    if (!recognitionRef.current) return;
    
    if (isRecording) {
      recognitionRef.current.stop();
      setIsRecording(false);
    } else {
      recognitionRef.current.start();
      setIsRecording(true);
    }
  };
  
  // Audio mute/unmute toggle function
  const toggleAudioMute = () => {
    const videoEl = document.getElementById('did-stream-video') as HTMLVideoElement;
    if (videoEl) {
      videoEl.muted = !videoEl.muted;
      setIsAudioMuted(videoEl.muted);
      
      // If unmuting, also set audioEnabled to true
      if (!videoEl.muted && !audioEnabled) {
        setAudioEnabled(true);
      }
      
      console.log('Audio', videoEl.muted ? 'muted' : 'unmuted');
    }
  };

  // Auto-pause microphone when avatar is speaking to prevent echo
  useEffect(() => {
    if (!recognitionRef.current) return;
    
    if (isAgentSpeaking && isRecording) {
      // Avatar is speaking and mic is on - stop mic to prevent echo
      console.log('Pausing microphone - avatar is speaking');
      recognitionRef.current.stop();
      setIsRecording(false);
    }
  }, [isAgentSpeaking, isRecording]);

  // Old useEffect for non-KAM templates (customer template)
  useEffect(() => {
    if (!landingPage?.embedCode) return;
    if (landingPage.templateType === 'kam') return; // Skip for KAM templates
    
    // Parse and inject the embed code for customer templates
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = landingPage.embedCode;
    const scriptElement = tempDiv.querySelector('script');
    
    if (scriptElement) {
      const newScript = document.createElement('script');
      newScript.type = scriptElement.type || 'module';
      newScript.src = scriptElement.src || '';
      
      // Copy all data attributes - keep original names for compatibility
      Array.from(scriptElement.attributes).forEach(attr => {
        if (attr.name.startsWith('data-')) {
          newScript.setAttribute(attr.name, attr.value);
        }
      });
      
      document.head.appendChild(newScript);
      
      // Add custom CSS for agent styling and control
      const customStyles = document.createElement('style');
      customStyles.innerHTML = `
        /* Initially hide the D-ID agent */
        [data-name="did-agent"] {
          display: none !important;
          opacity: 0 !important;
          visibility: hidden !important;
        }
        
        /* When activated, show agent in sidebar position */
        [data-name="did-agent"].agent-activated {
          display: block !important;
          opacity: 1 !important;
          visibility: visible !important;
          position: fixed !important;
          right: 20px !important;
          bottom: 20px !important;
          z-index: 9999 !important;
          width: 400px !important;
          max-width: 90vw !important;
          max-height: 600px !important;
          border-radius: 12px !important;
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2) !important;
          animation: slideIn 0.3s ease-out !important;
        }
        
        /* Slide in animation */
        @keyframes slideIn {
          from {
            transform: translateX(100%) translateY(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0) translateY(0);
            opacity: 1;
          }
        }
        
        /* Override D-ID widget logo with simpleshow logo */
        [data-name="did-agent"].agent-activated .agent-header .logo,
        [data-name="did-agent"].agent-activated .branding,
        [data-name="did-agent"].agent-activated .powered-by,
        [data-name="did-agent"].agent-activated [class*="logo"],
        [data-name="did-agent"].agent-activated [class*="branding"] {
          background-image: url('${simpleshowLogo}') !important;
          background-size: contain !important;
          background-repeat: no-repeat !important;
          background-position: center !important;
          width: 120px !important;
          height: 40px !important;
          text-indent: -9999px !important;
          overflow: hidden !important;
          color: transparent !important;
        }
        
        /* Hide D-ID text completely */
        [data-name="did-agent"].agent-activated .agent-header .logo span,
        [data-name="did-agent"].agent-activated .branding span,
        [data-name="did-agent"].agent-activated .powered-by span {
          display: none !important;
          visibility: hidden !important;
        }
        
        /* Style iframe in activated agent */
        [data-name="did-agent"].agent-activated iframe[src*="agent.d-id.com"] {
          border-radius: 12px !important;
          width: 100% !important;
          height: 100% !important;
        }
        
        /* Mobile responsive */
        @media (max-width: 768px) {
          [data-name="did-agent"].agent-activated {
            right: 10px !important;
            bottom: 10px !important;
            width: calc(100vw - 20px) !important;
            max-height: 500px !important;
          }
        }
      `;
      document.head.appendChild(customStyles);
      
      // Load YouCanBookMe embed code for KAM template
      if (landingPage.templateType === 'kam') {
        const container = document.getElementById('ycb-booking-container');
        if (container) {
          // Create and insert the script element directly
          const ycbScript = document.createElement('script');
          ycbScript.src = 'https://embed.ycb.me';
          ycbScript.async = true;
          ycbScript.setAttribute('data-domain', 'svengabbertmysimpleshow');
          ycbScript.setAttribute('data-displaymode', 'auto');
          container.appendChild(ycbScript);
          
          console.log('YouCanBookMe embed code inserted into container');
        }
      }
      
      
      // Function to activate the D-ID agent by clicking its button
      const activateAgent = () => {
        // Find and click the actual D-ID agent button/trigger
        const didWidget = document.querySelector('[data-name="did-agent"]');
        if (didWidget) {
          // Try multiple selectors to find the clickable element
          const possibleButtons = [
            'button',
            '[role="button"]',
            '.agent-button',
            '.chat-button',
            '.start-button',
            'div[onclick]',
            '[data-testid*="button"]',
            '[class*="button"]',
            '[class*="trigger"]',
            '[class*="launcher"]'
          ];
          
          let buttonFound = false;
          
          for (const selector of possibleButtons) {
            const buttons = didWidget.querySelectorAll(selector);
            for (let i = 0; i < buttons.length; i++) {
              const button = buttons[i];
              if (button instanceof HTMLElement && 
                  (button.offsetWidth > 0 && button.offsetHeight > 0) && // Must be visible
                  !button.style.display?.includes('none')) {
                console.log('Clicking D-ID Agent button:', button);
                button.click();
                buttonFound = true;
                break;
              }
            }
            if (buttonFound) break;
          }
          
          // If no button found, try clicking the widget itself
          if (!buttonFound && didWidget instanceof HTMLElement) {
            console.log('No button found, clicking widget directly');
            didWidget.click();
          }
          
          // Apply branding after a short delay
          setTimeout(() => {
            const logoSelectors = [
              '[data-name="did-agent"] .agent-header .logo',
              '[data-name="did-agent"] .branding',
              '[data-name="did-agent"] .powered-by',
              '[data-name="did-agent"] [class*="logo"]',
              '[data-name="did-agent"] [class*="branding"]'
            ];
            
            logoSelectors.forEach(selector => {
              const elements = document.querySelectorAll(selector);
              elements.forEach(element => {
                if (element instanceof HTMLElement) {
                  element.style.backgroundImage = `url('${simpleshowLogo}')`;
                  element.style.backgroundSize = 'contain';
                  element.style.backgroundRepeat = 'no-repeat';
                  element.style.backgroundPosition = 'center';
                  element.style.width = '120px';
                  element.style.height = '40px';
                  element.style.textIndent = '-9999px';
                  element.style.overflow = 'hidden';
                  element.innerHTML = '';
                }
              });
            });
          }, 1000);
        } else {
          console.log('D-ID widget not found');
        }
      };
      
      // Event listener for agent activation
      const handleActivateAgent = () => {
        activateAgent();
        // Also ensure widget becomes visible for event-driven activation
        ensureWidgetVisible().then(success => {
          if (success) {
            console.log('Widget activated via event listener');
          } else {
            console.warn('Widget activation via event listener may have failed');
          }
        });
      };
      
      // Add event listener for thumbnail click
      window.addEventListener('activateAgent', handleActivateAgent);
      
      // Let D-ID agent load normally - no need to hide it
      
      // Allow D-ID agent to function normally
      
      return () => {
        // Cleanup on unmount
        const existingScript = document.querySelector('script[src="https://agent.d-id.com/v2/index.js"]');
        if (existingScript) {
          document.head.removeChild(existingScript);
        }
        
        // Cleanup YouCanBookMe embed
        const ycbContainer = document.getElementById('ycb-booking-container');
        if (ycbContainer) {
          ycbContainer.innerHTML = '';
        }
        
        
        if (customStyles && document.head.contains(customStyles)) {
          document.head.removeChild(customStyles);
        }
        
        // Remove event listener
        window.removeEventListener('activateAgent', handleActivateAgent);
      };
    }
  }, [landingPage]);

  if (isLoading) {
    return (
      <div className="min-h-screen text-white flex items-center justify-center" style={{backgroundColor: '#f8f9fa'}}>
        <div className="text-center">
          <div className="animate-pulse mb-4">
            <div className="w-16 h-16 bg-[hsl(15,100%,60%)] rounded-full mx-auto mb-4 flex items-center justify-center">
              <span className="text-white text-2xl">🚀</span>
            </div>
          </div>
          <p className="text-gray-400 text-lg">Landing Page wird geladen...</p>
        </div>
      </div>
    );
  }

  if (error || !landingPage) {
    return (
      <div className="min-h-screen text-white flex items-center justify-center" style={{backgroundColor: '#f8f9fa'}}>
        <Card className="p-8 text-center max-w-md bg-white border-gray-200">
          <div className="w-16 h-16 bg-red-100 rounded-full mx-auto mb-4 flex items-center justify-center">
            <span className="text-red-500 text-2xl">❌</span>
          </div>
          <h1 className="text-2xl font-bold text-white mb-2">Seite nicht gefunden</h1>
          <p className="text-gray-400 mb-4">Die angeforderte Landing Page existiert nicht.</p>
          <a 
            href="/" 
            className="inline-block bg-orange-500 hover:bg-orange-600 text-black px-6 py-2 rounded-lg transition-colors font-bold"
          >
            Zur Startseite
          </a>
        </Card>
      </div>
    );
  }

  // Render KAM template if templateType is 'kam'
  if (landingPage.templateType === 'kam') {
    return renderKAMTemplate(
      landingPage, 
      isVideoPlaying, 
      setIsVideoPlaying, 
      activateAgent,
      chatMessages,
      setChatMessages,
      chatInput,
      setChatInput,
      isAgentSpeaking,
      setIsAgentSpeaking,
      agentManagerRef,
      audioEnabled,
      setAudioEnabled,
      isRecording,
      toggleSpeechRecognition,
      speechSupported,
      isChatOpen,
      setIsChatOpen,
      isAudioMuted,
      setIsAudioMuted,
      toggleAudioMute
    );
  }

  // Default customer template with D-ID styling
  return (
    <div className="min-h-screen bg-did-black text-white">
      {/* Top Banner with D-ID styling */}
      <div className="bg-did-dark border-b border-gray-800 text-white py-5 px-4 text-center font-semibold text-sm md:text-base">
        <div className="max-w-6xl mx-auto flex items-center justify-center space-x-3 flex-wrap">
          <span className="text-xl">🚀</span>
          <span className="tracking-wide">Revolutionieren Sie Ihren Kundenservice mit KI-gestützten Digital Agents</span>
          <span className="hidden md:inline text-did-orange">-</span>
          <a 
            href={landingPage.meetingLink} 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-did-orange font-bold hover:text-orange-300 transition-colors underline decoration-2 underline-offset-4"
          >
            Jetzt kostenlose Demo vereinbaren!
          </a>
        </div>
      </div>
      
      {/* Hero Section - AI Avatar Background with D-ID styling */}
      <div 
        className="py-32 px-10 text-center relative overflow-hidden"
        style={{
          backgroundImage: `url(${aiAvatarBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          minHeight: '600px'
        }}
      >
        {/* Dark overlay for better text contrast */}
        <div className="absolute inset-0 bg-black bg-opacity-70"></div>
        <div className="relative z-10 max-w-5xl mx-auto">
          <h1 className="text-7xl text-white font-bold mb-8 tracking-tight drop-shadow-2xl leading-tight">
            {landingPage.companyName} <br/>
            <span className="text-did-orange">Digital Agent</span>
          </h1>
          <p className="text-3xl text-white font-light drop-shadow-lg mb-8 max-w-4xl mx-auto leading-relaxed">
            Ihr KI-gestützter Assistent für alle {landingPage.companyName}-Services
          </p>
          <p className="text-xl text-gray-300 mb-8">
            Powered by <span className="text-did-orange font-semibold">D-ID Technology</span>
          </p>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-2 bg-gradient-to-r from-did-orange to-did-orange"></div>
      </div>

      {/* Main Content Container */}
      <div className="max-w-7xl mx-auto py-20 px-10">
        <h2 className="text-4xl md:text-5xl lg:text-6xl text-white font-bold text-center mb-20 px-4 leading-tight">
          {landingPage.companyName}'s <span className="text-did-orange">Digital Journey</span>
        </h2>
        
        {/* Three Column Layout with D-ID styling */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-20">
          {/* Problem Statement */}
          <Card className="card-hover bg-did-dark p-12 rounded-2xl shadow-2xl border border-gray-700">
            <h2 className="text-did-orange text-4xl font-bold mb-8">
              1. Problem Statement
            </h2>
            
            <p className="text-gray-300 leading-relaxed mb-6 text-lg">
              {landingPage.companyName} erhält täglich <strong className="text-did-orange">tausende Anfragen</strong> zu 
              Services, Support und Beratung über verschiedene Kanäle.
            </p>
            
            <p className="text-gray-400 leading-relaxed mb-6">
              Die <strong className="text-did-orange">Servicehotlines</strong> sind häufig überlastet, 
              besonders in Stoßzeiten, was zu langen Wartezeiten führt.
            </p>
            
            <p className="text-gray-400 leading-relaxed mb-6">
              Kunden erwarten <strong className="text-did-orange">sofortige Hilfe</strong>, 
              insbesondere bei dringenden Anfragen - 24 Stunden am Tag, 7 Tage die Woche.
            </p>
            
            <p className="text-gray-400 leading-relaxed">
              Die <strong className="text-did-orange">Komplexität</strong> der verschiedenen Services 
              und Leistungen überfordert viele Kunden und Interessenten.
            </p>
          </Card>
          
          {/* The Challenge */}
          <Card className="card-hover bg-did-dark p-12 rounded-2xl shadow-2xl border border-gray-700">
            <h2 className="text-did-orange text-4xl font-bold mb-8">
              2. The Challenge
            </h2>
            
            <div className="space-y-8">
              <div>
                <h3 className="text-white text-xl font-semibold mb-4 border-l-4 border-did-orange pl-4 transition-all duration-300">
                  Service-Kapazität:
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  Begrenzte Anzahl von Service-Mitarbeitern bei steigenden Anfragen.
                </p>
              </div>
              
              <div>
                <h3 className="text-white text-xl font-semibold mb-4 border-l-4 border-did-orange pl-4 transition-all duration-300">
                  Reaktionszeit:
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  Bei dringenden Anfragen zählt jede Minute - manuelle Prozesse verzögern die Hilfe.
                </p>
              </div>
              
              <div>
                <h3 className="text-white text-xl font-semibold mb-4 border-l-4 border-did-orange pl-4 transition-all duration-300">
                  Informationskomplexität:
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  Verschiedene Services mit jeweils unterschiedlichen Leistungen und Konditionen.
                </p>
              </div>
              
              <div>
                <h3 className="text-white text-xl font-semibold mb-4 border-l-4 border-did-orange pl-4 transition-all duration-300">
                  Verfügbarkeit:
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  Anfragen kommen rund um die Uhr - Service muss immer erreichbar sein.
                </p>
              </div>
              
              <div>
                <h3 className="text-white text-xl font-semibold mb-4 border-l-4 border-did-orange pl-4 transition-all duration-300">
                  Konsistenz:
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  Einheitliche, korrekte Beratung über alle Kanäle hinweg sicherstellen.
                </p>
              </div>
            </div>
          </Card>
          
          {/* The Solution */}
          <Card className="card-hover bg-did-dark p-12 rounded-2xl shadow-2xl border border-gray-700">
            <h2 className="text-did-orange text-4xl font-bold mb-8">
              3. The Solution
            </h2>
            
            <p className="text-gray-300 leading-relaxed mb-8 text-lg">
              Ein <strong className="text-did-orange">KI-gestützter Digital Agent</strong> powered by D-ID 
              als digitaler Erstansprechpartner für {landingPage.companyName}.
            </p>
            
            <div className="mb-8">
              <h3 className="text-white text-xl font-semibold mb-6 border-l-4 border-did-orange pl-4">
                Warum <span className="text-did-orange">D-ID</span> Digital Agent:
              </h3>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <span className="text-did-orange font-bold text-xl mr-3 mt-1">•</span>
                  <span className="text-gray-400">
                    <strong className="text-did-orange">24/7 Verfügbarkeit</strong> ohne Wartezeiten
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-did-orange font-bold text-xl mr-3 mt-1">•</span>
                  <span className="text-gray-400">
                    <strong className="text-did-orange">Sofortige Antworten</strong> auf häufige Fragen
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-did-orange font-bold text-xl mr-3 mt-1">•</span>
                  <span className="text-gray-400">
                    <strong className="text-did-orange">Prioritäre Behandlung</strong> für kritische Situationen
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-did-orange font-bold text-xl mr-3 mt-1">•</span>
                  <span className="text-gray-400">
                    <strong className="text-did-orange">Konsistente Beratung</strong> basierend auf aktuellen Daten
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-did-orange font-bold text-xl mr-3 mt-1">•</span>
                  <span className="text-gray-400">
                    <strong className="text-did-orange">Mehrsprachiger Support</strong> für internationale Kunden
                  </span>
                </li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-white text-xl font-semibold mb-6 border-l-4 border-did-orange pl-4">
                Technologie-Vorteile:
              </h3>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <span className="text-did-orange font-bold text-xl mr-3 mt-1">•</span>
                  <span className="text-gray-400">
                    <strong className="text-did-orange">Natürliche Konversation</strong> mit empathischem Verständnis
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-did-orange font-bold text-xl mr-3 mt-1">•</span>
                  <span className="text-gray-400">
                    <strong className="text-did-orange">Komplexe Beratung</strong> zu Services und Leistungen
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-did-orange font-bold text-xl mr-3 mt-1">•</span>
                  <span className="text-gray-400">
                    <strong className="text-did-orange">Sichere Datenverarbeitung</strong> gemäß DSGVO
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-did-orange font-bold text-xl mr-3 mt-1">•</span>
                  <span className="text-gray-400">
                    <strong className="text-did-orange">Skalierbarkeit</strong> für alle Kunden
                  </span>
                </li>
              </ul>
            </div>
          </Card>
        </div>
        
        {/* Partner Section - simpleshow/D-ID Branding */}
        <div style={{backgroundColor: '#f8f9fa'}} className="rounded-xl p-16 flex items-center justify-center gap-12 shadow-lg mb-20 border border-gray-200">
          <div className="flex items-center justify-center">
            <img 
              src={simpleshowLogo} 
              alt="simpleshow - Now part of D-ID"
              className="h-16 w-auto object-contain"
            />
          </div>
          <span className="text-4xl text-gray-600 font-light">×</span>
          <div className="flex items-center justify-center">
            {landingPage.logoUrl && (
              <img 
                src={landingPage.logoUrl} 
                alt={`${landingPage.companyName} Logo`}
                className="h-24 w-auto object-contain"
              />
            )}
          </div>
        </div>

        {/* Video Thumbnail Section */}
        {landingPage.thumbnailUrl && (
          <div className="bg-gray-900 rounded-2xl p-12 shadow-xl mb-20 border border-gray-800">
            <div className="text-center mb-8">
              <h2 className="text-4xl text-white font-light mb-4">
                Sprechen Sie mit dem {landingPage.companyName} Service-Berater
              </h2>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                Klicken Sie auf das Video, um direkt mit unserem KI-gestützten Service-Berater zu sprechen. 
                Er steht Ihnen rund um die Uhr zur Verfügung und hilft Ihnen bei allen Anliegen zu {landingPage.companyName}.
              </p>
            </div>
            
            {/* Thumbnail Container */}
            <div className="flex justify-center">
              <div 
                className="relative cursor-pointer group w-full max-w-4xl"
                onClick={() => {
                  // Play video if available, otherwise activate agent
                  if (landingPage.videoUrl) {
                    setIsVideoPlaying(true);
                  } else {
                    // Fallback to D-ID agent
                    const event = new CustomEvent('activateAgent');
                    window.dispatchEvent(event);
                  }
                }}
                data-testid="video-thumbnail"
              >
                <img 
                  src={landingPage.thumbnailUrl} 
                  alt={`${landingPage.companyName} Service-Berater Video`}
                  className="w-full h-auto rounded-xl shadow-lg object-cover transition-transform group-hover:scale-105"
                  style={{ aspectRatio: '16/9', maxHeight: '500px', objectFit: 'cover' }}
                />
                
                {/* Play Button Overlay */}
                <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-30 rounded-xl transition-opacity group-hover:bg-opacity-20">
                  <div className="w-20 h-20 bg-orange-500 rounded-full flex items-center justify-center shadow-lg transition-transform group-hover:scale-110">
                    <svg 
                      className="w-8 h-8 text-white ml-1" 
                      fill="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path d="M8 5v14l11-7z"/>
                    </svg>
                  </div>
                </div>
                
                {/* Hover Overlay */}
                <div className="absolute bottom-4 left-4 right-4 bg-black bg-opacity-95 rounded-lg p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <p className="text-white font-semibold">
                    🎬 Klicken Sie hier, um den Service-Berater zu aktivieren
                  </p>
                </div>
              </div>
            </div>
            
            <div className="text-center mt-8">
              <p className="text-sm text-gray-400">
                ✓ Sofortige Antworten ✓ 24/7 verfügbar ✓ Mehrsprachig ✓ DSGVO-konform
              </p>
            </div>
          </div>
        )}
      </div>
      
      {/* Call-to-Action Section */}
      <div className="bg-gray-950 py-20 px-10 text-center relative">
        <div className="absolute top-0 left-0 right-0 h-1 border-gradient"></div>
        
        <div className="max-w-4xl mx-auto">
          <h2 className="text-5xl text-white font-light mb-8">
            Lassen Sie uns jetzt über Ihren Service-Berater sprechen
          </h2>
          <p className="text-xl text-gray-300 font-light mb-12">
            Gemeinsam entwickeln wir die perfekte KI-Lösung für {landingPage.companyName}
          </p>
          
          {/* CTA Container - Dark Theme */}
          <div className="bg-gray-900 rounded-2xl p-12 shadow-2xl mx-auto border border-gray-700">
            <div className="mb-8">
              <div className="w-20 h-20 bg-orange-500 rounded-full mx-auto mb-6 flex items-center justify-center">
                <span className="text-white text-3xl">📅</span>
              </div>
              <h3 className="text-3xl font-semibold text-white mb-4">
                Termin buchen
              </h3>
              <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
                Entdecken Sie die Möglichkeiten eines digitalen Service-Beraters für {landingPage.companyName}. 
                In einem persönlichen Gespräch zeigen wir Ihnen, wie D-ID Ihre Kundenbetreuung revolutionieren kann.
              </p>
            </div>
            
            <a 
              href={landingPage.meetingLink} 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-block bg-orange-500 hover:bg-orange-600 text-black text-xl font-bold px-12 py-4 rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-xl"
            >
              <span className="mr-3">→</span>
              Jetzt kostenloses Beratungsgespräch buchen
            </a>
            
            <div className="mt-8 text-sm text-gray-400">
              <p>✓ 30 Minuten persönliche Beratung</p>
              <p>✓ Individuelle Lösungskonzepte für {landingPage.companyName}</p>
              <p>✓ Sofortige Umsetzungsmöglichkeiten</p>
            </div>
          </div>
          
          {/* Feature Highlights */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            <div className="text-center">
              <div className="w-12 h-12 bg-orange-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-white text-2xl">⚡</span>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Sofortige Implementierung</h3>
              <p className="text-gray-300">Schnelle Integration in bestehende {landingPage.companyName} Systeme</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-orange-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-white text-2xl">🎯</span>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Maßgeschneidert</h3>
              <p className="text-gray-300">Individuelle Anpassung an {landingPage.companyName} Bedürfnisse</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-orange-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-white text-2xl">📈</span>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Messbare Erfolge</h3>
              <p className="text-gray-300">ROI-Tracking und Performance-Analyse</p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Footer */}
      <footer className="bg-black text-white py-10 px-10 text-center border-t border-gray-800">
        <div className="max-w-4xl mx-auto">
          {/* Powered by Logo */}
          <div className="mb-6">
            <p className="text-xs opacity-60 mb-3">Powered by</p>
            <img 
              src={simpleshowLogo} 
              alt="simpleshow - Now part of D-ID" 
              className="h-16 mx-auto opacity-90 hover:opacity-100 transition-opacity"
            />
          </div>
          
          <p className="text-sm opacity-75">
            © 2025 simpleshow × D-ID. Powered by künstlicher Intelligenz.
          </p>
          <p className="text-xs opacity-60 mt-2">
            <a href={landingPage.meetingLink} target="_blank" rel="noopener noreferrer" className="text-orange-500 hover:underline">
              Kostenloses Beratungsgespräch vereinbaren
            </a>
          </p>
        </div>
      </footer>
      
      {/* Video Player Modal */}
      {isVideoPlaying && landingPage.videoUrl && (
        <div className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4" onClick={() => setIsVideoPlaying(false)}>
          <div className="relative w-full max-w-4xl bg-black rounded-lg overflow-hidden">
            {/* Close Button */}
            <Button
              onClick={() => setIsVideoPlaying(false)}
              className="absolute top-4 right-4 z-10 bg-black bg-opacity-50 hover:bg-opacity-70 text-white border-0 w-10 h-10 rounded-full flex items-center justify-center"
            >
              <X className="w-5 h-5" />
            </Button>
            
            {/* Video Player */}
            <video
              src={landingPage.videoUrl}
              controls
              autoPlay
              className="w-full h-auto"
              onClick={(e) => e.stopPropagation()}
            >
              Ihr Browser unterstützt das Video-Element nicht.
            </video>
          </div>
        </div>
      )}
    </div>
  );
}