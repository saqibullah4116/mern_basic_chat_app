import React, { useState, useEffect } from 'react';

const FlowingDesign = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: e.clientX / window.innerWidth,
        y: e.clientY / window.innerHeight,
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const features = [
    { title: 'Faster development', description: 'Build UI components quickly', active: true },
    { title: 'Cleaner HTML', description: 'Semantic class names', active: false },
    { title: 'Customizable', description: 'Easy theme configuration', active: false },
    { title: 'Themeable', description: 'Multiple built-in themes', active: false },
    { title: 'Pure CSS', description: 'No JS dependency', active: false },
  ];

  const colors = [
    { name: 'primary', class: 'bg-primary' },
    { name: 'secondary', class: 'bg-secondary' },
    { name: 'accent', class: 'bg-accent' },
    { name: 'success', class: 'bg-success' },
    { name: 'warning', class: 'bg-warning' },
    { name: 'error', class: 'bg-error' },
    { name: 'info', class: 'bg-info' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-base-100 to-base-200 relative overflow-hidden">
      {/* Animated Background Blob */}
      <div className="absolute inset-0 pointer-events-none">
        <svg
          width="100%"
          height="100%"
          viewBox="0 0 1000 1000"
          className="absolute inset-0"
        >
          <defs>
            <linearGradient id="blobGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#667eea" stopOpacity="0.6" />
              <stop offset="50%" stopColor="#764ba2" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#f093fb" stopOpacity="0.3" />
            </linearGradient>
          </defs>
          <path
            d={`M ${200 + mousePosition.x * 100},${150 + mousePosition.y * 50} 
                C ${400 + mousePosition.x * 80},${100 + mousePosition.y * 30} 
                  ${600 + mousePosition.x * 60},${200 + mousePosition.y * 40} 
                  ${750 + mousePosition.x * 40},${300 + mousePosition.y * 60}
                C ${800 + mousePosition.x * 30},${450 + mousePosition.y * 80} 
                  ${700 + mousePosition.x * 50},${600 + mousePosition.y * 70} 
                  ${500 + mousePosition.x * 70},${650 + mousePosition.y * 50}
                C ${300 + mousePosition.x * 90},${680 + mousePosition.y * 40} 
                  ${150 + mousePosition.x * 110},${500 + mousePosition.y * 60} 
                  ${200 + mousePosition.x * 100},${150 + mousePosition.y * 50} Z`}
            fill="url(#blobGradient)"
            className="transition-all duration-500 ease-out"
          />
          
          {/* Secondary flowing shape */}
          <path
            d={`M ${300 + mousePosition.x * 60},${400 + mousePosition.y * 40} 
                C ${500 + mousePosition.x * 40},${350 + mousePosition.y * 50} 
                  ${650 + mousePosition.x * 30},${450 + mousePosition.y * 30} 
                  ${720 + mousePosition.x * 20},${550 + mousePosition.y * 40}
                C ${750 + mousePosition.x * 10},${650 + mousePosition.y * 50} 
                  ${650 + mousePosition.x * 25},${720 + mousePosition.y * 35} 
                  ${500 + mousePosition.x * 45},${750 + mousePosition.y * 25}
                C ${350 + mousePosition.x * 65},${730 + mousePosition.y * 30} 
                  ${250 + mousePosition.x * 75},${600 + mousePosition.y * 45} 
                  ${300 + mousePosition.x * 60},${400 + mousePosition.y * 40} Z`}
            fill="url(#blobGradient)"
            opacity="0.5"
            className="transition-all duration-700 ease-out"
          />
        </svg>
      </div>

      <div className="container mx-auto px-4 py-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-screen">
          {/* Left Content */}
          <div className="space-y-8">
            <div>
              <div className="text-sm font-mono text-base-content/60 mb-4">
                npm i -D daisyui@latest
              </div>
              <h1 className="text-6xl font-bold text-base-content mb-4 leading-tight">
                Faster, cleaner, easier
              </h1>
              <h2 className="text-4xl font-semibold text-primary mb-6">
                Tailwind CSS development
              </h2>
              <div className="space-y-2 text-lg text-base-content/80">
                <p>daisyUI is the Tailwind CSS plugin you will love!</p>
                <p>It provides useful component class names</p>
                <p>to help you write less code and build faster.</p>
              </div>
            </div>

            <div className="flex gap-4">
              <button className="btn btn-neutral">
                <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515a.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0a12.64 12.64 0 0 0-.617-1.25a.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057a19.9 19.9 0 0 0 5.993 3.03a.078.078 0 0 0 .084-.028a14.09 14.09 0 0 0 1.226-1.994a.076.076 0 0 0-.041-.106a13.107 13.107 0 0 1-1.872-.892a.077.077 0 0 1-.008-.128a10.2 10.2 0 0 0 .372-.292a.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127a12.299 12.299 0 0 1-1.873.892a.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028a19.839 19.839 0 0 0 6.002-3.03a.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.956-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.955-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.946 2.418-2.157 2.418z"/>
                </svg>
                Discord
              </button>
              <button className="btn btn-primary">
                How to use? →
              </button>
            </div>
          </div>

          {/* Right Content - Interactive Cards */}
          <div className="space-y-8">
            {/* Features Card */}
            <div 
              className="card bg-base-100/80 backdrop-blur-sm shadow-2xl border border-base-content/10 transition-all duration-300 hover:shadow-3xl hover:scale-105"
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              <div className="card-body">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  <span className="ml-auto text-sm text-base-content/60">Message</span>
                </div>
                
                <div className="space-y-3">
                  {features.map((feature, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <input 
                          type="checkbox" 
                          checked={feature.active} 
                          className="checkbox checkbox-primary checkbox-sm" 
                          readOnly
                        />
                        <div>
                          <div className="font-medium text-sm">{feature.title}</div>
                          <div className="text-xs text-base-content/60">{feature.description}</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="divider"></div>
                
                <div className="flex items-center gap-2 text-sm">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Pure CSS</span>
                  <span className="text-base-content/60">No JS dependency</span>
                </div>

                <div className="flex items-center gap-2 text-sm">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 12.172V5L8 4z" />
                  </svg>
                  <span>Works on all</span>
                  <span className="text-base-content/60">frameworks</span>
                </div>
              </div>
            </div>

            {/* Design System Card */}
            <div className="card bg-base-100/80 backdrop-blur-sm shadow-2xl border border-base-content/10">
              <div className="card-body">
                <h3 className="card-title text-lg mb-4">Design System</h3>
                
                <div className="space-y-4">
                  <div>
                    <div className="text-sm font-medium mb-2">Semantic colors</div>
                    <div className="grid grid-cols-4 gap-2">
                      {colors.map((color, index) => (
                        <div key={index} className="text-center">
                          <div className={`w-8 h-8 rounded-lg ${color.class} mx-auto mb-1 transition-transform hover:scale-110 cursor-pointer`}></div>
                          <div className="text-xs text-base-content/60">{color.name}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="divider"></div>

                  <div className="text-center">
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full">
                      <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                      </svg>
                      <span className="text-sm font-medium">Check out the latest remote job</span>
                    </div>
                    <div className="text-xs text-base-content/60 mt-1">listings from Authentic Jobs.</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-20 right-20 animate-bounce">
        <div className="w-4 h-4 bg-primary rounded-full opacity-60"></div>
      </div>
      <div className="absolute bottom-32 left-20 animate-pulse">
        <div className="w-6 h-6 bg-secondary rounded-full opacity-40"></div>
      </div>
      <div className="absolute top-1/2 right-10 animate-ping">
        <div className="w-2 h-2 bg-accent rounded-full"></div>
      </div>
    </div>
  );
};

export default FlowingDesign;