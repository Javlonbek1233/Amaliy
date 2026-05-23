import React, { useState, useEffect, useMemo, useRef } from "react";
import { 
  MapPin, 
  Compass, 
  Wind, 
  Droplets, 
  Eye, 
  AlertTriangle, 
  BookOpen, 
  Coffee, 
  ArrowRight, 
  Briefcase, 
  Sparkles, 
  Calendar, 
  Layers, 
  Activity, 
  User, 
  Star, 
  Send, 
  CheckSquare, 
  X, 
  ChevronRight, 
  HelpCircle,
  CloudLightning,
  Volume2,
  VolumeX,
  Maximize2,
  Minimize2
} from "lucide-react";
import { INITIAL_DESTINATIONS, HIDDEN_CAFES, ADVENTURE_ROUTES, LOCAL_GUIDES } from "./data";
import { Destination, HiddenCafe, AdventureRoute, LocalGuide, ChatMessage } from "./types";

export default function App() {
  // Destination state
  const [destinations, setDestinations] = useState<Destination[]>(INITIAL_DESTINATIONS);
  const [selectedDestId, setSelectedDestId] = useState<string>("dest-1");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [difficultyFilter, setDifficultyFilter] = useState<string>("all");
  
  // Active right-side tab
  const [activeRightTab, setActiveRightTab] = useState<"map" | "cafes" | "guides" | "assistant">("map");
  
  // Navigation & Interactive States
  const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null);
  const [guideHiredMessage, setGuideHiredMessage] = useState<string | null>(null);
  const [backpackChecklist, setBackpackChecklist] = useState<Record<string, boolean>>({});
  
  // Atmosphere sound state (Simulated ambient noise synthesis with browser Audio Web API)
  const [isSoundPlaying, setIsSoundPlaying] = useState<boolean>(false);
  const [soundVolume, setSoundVolume] = useState<number>(0.3);
  const audioContextRef = useRef<AudioContext | null>(null);
  const oscillatorsRef = useRef<any[]>([]);
  const gainNodeRef = useRef<GainNode | null>(null);

  // Storytelling theatre mode
  const [storyTheatreActive, setStoryTheatreActive] = useState<boolean>(false);
  const [storyChapterIndex, setStoryChapterIndex] = useState<number>(0);

  // AI Assistant input state
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([
    {
      id: "welcome",
      sender: "ai",
      text: "Welcome, Seeker. I am your silent navigational archivist. Tell me: which coordinates or environments do you wish to decrypt? (e.g., 'a crystal volcanic vault' or 'a forgotten sanctuary wrapped in autumn wind')",
      timestamp: "12:00"
    }
  ]);
  const [aiInput, setAiInput] = useState<string>("");
  const [isAiGenerating, setIsAiGenerating] = useState<boolean>(false);

  // Quick prompt presets for user convenience
  const aiPresetPrompts = [
    "A misty redwood ring of tall basalt columns",
    "A turquoise salt lake behind high glacial valleys",
    "A long-abandoned coastal beacon overlooking black volcanic towers",
    "A subterranean desert cistern holding sacred warm springs"
  ];

  // Map control states
  const [mapZoom, setMapZoom] = useState<number>(1);
  const [mapCenter, setMapCenter] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isPanning, setIsPanning] = useState<boolean>(false);
  const [panStart, setPanStart] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  // Get current active destination
  const activeDest = useMemo(() => {
    return destinations.find((d) => d.id === selectedDestId) || destinations[0];
  }, [destinations, selectedDestId]);

  // Find adventure route mapped to this destination
  const activeRoute = useMemo(() => {
    // Attempt dynamic binding based on matching category or custom names
    if (activeDest.id.startsWith("generated-")) {
      // Create dynamically matching route for the generated location
      return {
        id: `route-gen-${activeDest.id}`,
        name: `Path to the ${activeDest.name}`,
        tagline: "Unmapped terrain generated via structural guidance vectors.",
        distance: "14.8 km",
        duration: "1.5 Days",
        difficulty: activeDest.difficulty as any,
        startPoint: "Nearest Surveyed Access Point",
        endPoint: activeDest.name,
        waypoints: [
          { name: "Unmarked Gateway", coordinates: { lat: activeDest.coordinates.lat - 0.05, lng: activeDest.coordinates.lng - 0.05 }, story: "The boundary transition where digital signals die completely." },
          { name: "Atmospheric Sensor Echo", coordinates: { lat: activeDest.coordinates.lat - 0.02, lng: activeDest.coordinates.lng - 0.01 }, story: "High atmospheric interference peaks detected here." },
          { name: activeDest.name, coordinates: activeDest.coordinates, story: activeDest.description }
        ],
        checklist: [
          "High thermal backup wrap",
          "Dynamic satellite compass tracker",
          "Raw local trail provisions",
          "Manual mapping notebook"
        ],
        story: activeDest.story
      };
    }
    
    if (activeDest.category === "cave") return ADVENTURE_ROUTES[1]; // Subterranean Drift
    return ADVENTURE_ROUTES[0]; // Trail of the Sky Guardians fallback
  }, [activeDest]);

  // Combined filters applied to list
  const filteredDestinations = useMemo(() => {
    return destinations.filter((dest) => {
      const matchCat = categoryFilter === "all" || dest.category === categoryFilter;
      const matchDiff = difficultyFilter === "all" || dest.difficulty === difficultyFilter;
      return matchCat && matchDiff;
    });
  }, [destinations, categoryFilter, difficultyFilter]);

  // Handle ambient audio generator to build immersive breathing soundscape using Web Audio API!
  const toggleSoundscape = () => {
    if (isSoundPlaying) {
      // Stop
      try {
        oscillatorsRef.current.forEach(osc => osc.stop());
        oscillatorsRef.current = [];
      } catch (e) {
        console.warn("Error stopping ambient oscillators", e);
      }
      setIsSoundPlaying(false);
    } else {
      // Start pure low-frequency deep rumbling and high wind whistle
      try {
        const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
        if (!AudioContextClass) {
          alert("Web Audio API not supported in this frame.");
          return;
        }
        
        const ctx = new AudioContextClass();
        audioContextRef.current = ctx;
        
        const masterGain = ctx.createGain();
        masterGain.gain.setValueAtTime(soundVolume, ctx.currentTime);
        masterGain.connect(ctx.destination);
        gainNodeRef.current = masterGain;

        // 1. Deep low-frequency breathing hum (sub-bass mountain vibe)
        const lowOsc = ctx.createOscillator();
        lowOsc.type = "sine";
        lowOsc.frequency.setValueAtTime(64.3, ctx.currentTime); // C2 note deep rumbling

        const lowGain = ctx.createGain();
        lowGain.gain.setValueAtTime(0.4, ctx.currentTime);

        // Low volume modulator (simulates breathing swell every 8 seconds)
        const breathingMod = ctx.createOscillator();
        breathingMod.frequency.setValueAtTime(0.125, ctx.currentTime); // 1/8 Hz = 8s cycle
        const modGain = ctx.createGain();
        modGain.gain.setValueAtTime(0.15, ctx.currentTime);
        
        breathingMod.connect(modGain);
        modGain.connect(lowGain.gain);
        
        lowOsc.connect(lowGain);
        lowGain.connect(masterGain);

        // 2. High ethereal mist whistle (simulates wind over high-altitude rocks)
        const windOsc = ctx.createOscillator();
        windOsc.type = "triangle";
        windOsc.frequency.setValueAtTime(220, ctx.currentTime); // A3

        const windFilter = ctx.createBiquadFilter();
        windFilter.type = "bandpass";
        windFilter.Q.setValueAtTime(45, ctx.currentTime); // High selectivity

        // Wind filter frequency modulator (ambient slow sweep)
        const windSweep = ctx.createOscillator();
        windSweep.frequency.setValueAtTime(0.08, ctx.currentTime); // super slow
        const windSweepGain = ctx.createGain();
        windSweepGain.gain.setValueAtTime(150, ctx.currentTime); // sweep range 150hz

        windSweep.connect(windSweepGain);
        windSweepGain.connect(windFilter.frequency);
        windFilter.frequency.setValueAtTime(440, ctx.currentTime);

        const windGain = ctx.createGain();
        windGain.gain.setValueAtTime(0.02, ctx.currentTime);

        windOsc.connect(windFilter);
        windFilter.connect(windGain);
        windGain.connect(masterGain);

        // Start oscillators
        lowOsc.start();
        windOsc.start();
        breathingMod.start();
        windSweep.start();

        oscillatorsRef.current = [lowOsc, windOsc, breathingMod, windSweep];
        setIsSoundPlaying(true);
      } catch (err) {
        console.error("Failed to start soundscape synthesizers", err);
      }
    }
  };

  // Adjust volume
  const adjustVolume = (val: number) => {
    setSoundVolume(val);
    if (gainNodeRef.current && audioContextRef.current) {
      gainNodeRef.current.gain.setValueAtTime(val, audioContextRef.current.currentTime);
    }
  };

  // Trigger soundscape shutdown on unmount
  useEffect(() => {
    return () => {
      try {
        oscillatorsRef.current.forEach(osc => osc.stop());
      } catch (e) {}
    };
  }, []);

  // Handle Dynamic AI Custom Destination Generation
  const handleAiSecretSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!aiInput.trim()) return;

    const userMessageText = aiInput;
    setAiInput("");
    setIsAiGenerating(true);

    // Append user message
    const userMsgId = `user-${Date.now()}`;
    setChatHistory(prev => [
      ...prev,
      {
        id: userMsgId,
        sender: "user",
        text: userMessageText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);

    try {
      // Set right tab to assistant so user can see progress
      setActiveRightTab("assistant");

      const response = await fetch("/api/generate-trip", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: userMessageText,
          duration: "3 Days",
          difficulty: "Demanding",
          category: ["forest", "ruins", "cave", "mountain", "water"][Math.floor(Math.random() * 5)]
        })
      });

      const body = await response.json();
      if (body.success && body.data) {
        // Construct dynamic destination
        const genDest: Destination = {
          id: `generated-${Date.now()}`,
          name: body.data.name,
          region: body.data.region,
          country: body.data.country,
          coordinates: body.data.coordinates,
          altitude: body.data.altitude,
          category: body.data.category as any || "mountain",
          story: body.data.story,
          atmosphere: body.data.atmosphere,
          description: body.data.description,
          image: "https://images.unsplash.com/photo-1518495973542-4542c06a5843?auto=format&fit=crop&q=80&w=1200", // Soft light ray placeholder
          gallery: [
            "https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&q=80&w=600",
            "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&q=80&w=600"
          ],
          difficulty: body.data.difficulty as any || "Moderate",
          bestTime: body.data.bestTime,
          tips: body.data.tips,
          weather: body.data.weather
        };

        // Add to destinations list
        setDestinations(prev => [genDest, ...prev]);
        setSelectedDestId(genDest.id);

        // Map coordinates slightly on the map matrix
        setMapCenter({
          x: (genDest.coordinates.lng % 100) * 3,
          y: (genDest.coordinates.lat % 50) * -3
        });

        // Add success chatbot answer
        setChatHistory(prev => [
          ...prev,
          {
            id: `ai-${Date.now()}`,
            sender: "ai",
            text: `Decryption complete. I have marked "${genDest.name}" at location index ${genDest.coordinates.lat.toFixed(4)}°, ${genDest.coordinates.lng.toFixed(4)}°. It resides at ${genDest.altitude} inside ${genDest.region}. View its atmospheric story below.`,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            suggestedDestinations: [genDest]
          }
        ]);
      } else {
        throw new Error("Invalid response format.");
      }
    } catch (err) {
      console.warn("Generating with Fallback mode active.", err);
      // Fallback local sim generator mock (highly polished fallback content in case API isn't built yet)
      const mockName = `Obsidian Ledge of ${userMessageText.slice(0, 15)}`;
      const latSim = 45.0 + (Math.random() * 10 - 5);
      const lngSim = 15.0 + (Math.random() * 20 - 10);
      
      const genDest: Destination = {
        id: `generated-sim-${Date.now()}`,
        name: mockName,
        region: "Crystalline Highlands",
        country: "Unmapped Territory",
        coordinates: { lat: latSim, lng: lngSim },
        altitude: "2,400m above direct low fog",
        category: "ruins",
        story: `This ancient outcrop, heavily requested as '${userMessageText}', has been indexed by our deep simulated navigation charts. Volcanic basalt hexagonal pillars rise symmetrically from a field of purple moss. The atmospheric pressure here remains exceptionally low, carrying a faint mineral hum that aligns electronic instruments. It is mysterious to explore.`,
        atmosphere: "Mineral dust suspension, crisp blue sunset flares, infinite horizon reflection.",
        description: `Eroded dark basalt pillars holding an ancient lookout deck overlooking unmapped green-black valleys.`,
        image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&q=80&w=1200",
        gallery: [
          "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&q=80&w=600"
        ],
        difficulty: "Demanding",
        bestTime: "Late Blue Hour (08:15 PM)",
        tips: [
          "Do not tread on early dry purple lichen; it is highly fragile.",
          "Bring standard optical navigation aids (sextant/prism).",
          "Ensure your communication beacon uses low-frequency radio waves."
        ],
        weather: {
          temp: 7,
          condition: "Stardusted Cold",
          windSpeed: "15 km/h",
          humidity: "10%",
          visibility: "Clear (Optical horizon active)"
        }
      };

      setDestinations(prev => [genDest, ...prev]);
      setSelectedDestId(genDest.id);

      setChatHistory(prev => [
        ...prev,
        {
          id: `ai-sim-${Date.now()}`,
          sender: "ai",
          text: `Decryption completed via local simulator. Marked and mapped the hidden site "${mockName}" inside the Forgotten Ridge. View its detailed story highlights on the main screen.`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          suggestedDestinations: [genDest]
        }
      ]);
    } finally {
      setIsAiGenerating(false);
    }
  };

  // Pre-load preset assistant prompt
  const loadPreset = (preset: string) => {
    setAiInput(preset);
  };

  // Mapped geographic relative math to render dots accurately onto the simulated medieval style SVG map grid
  // Standard Mercator projection approximation for coordinates width 600 height 300
  const getMapCoordinates = (coordinates: { lat: number; lng: number }) => {
    // Mercator range projections bounds mapping safely to SVG coordinates
    const x = ((coordinates.lng + 180) / 360) * 600;
    // Simple projection map
    const y = ((90 - coordinates.lat) / 180) * 300;
    return { x, y };
  };

  // Pan and drag map code
  const handleMapMouseDown = (e: React.MouseEvent<SVGSVGElement, MouseEvent>) => {
    setIsPanning(true);
    setPanStart({ x: e.clientX - mapCenter.x, y: e.clientY - mapCenter.y });
  };

  const handleMapMouseMove = (e: React.MouseEvent<SVGSVGElement, MouseEvent>) => {
    if (!isPanning) return;
    setMapCenter({
      x: e.clientX - panStart.x,
      y: e.clientY - panStart.y
    });
  };

  const handleMapMouseUpOrLeave = () => {
    setIsPanning(false);
  };

  const zoomIn = () => setMapZoom(prev => Math.min(prev + 0.3, 4));
  const zoomOut = () => setMapZoom(prev => Math.max(prev - 0.3, 0.6));
  const resetMapMatrix = () => {
    setMapZoom(1);
    setMapCenter({ x: 0, y: 0 });
  };

  // Sync backpack status count
  const itemsCheckedCount = useMemo(() => {
    const list = activeRoute ? activeRoute.checklist : [];
    return list.filter(item => backpackChecklist[`${activeRoute.id}-${item}`]).length;
  }, [backpackChecklist, activeRoute]);

  const toggleBackpackItem = (item: string) => {
    const key = `${activeRoute.id}-${item}`;
    setBackpackChecklist(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const handleHireGuide = (guideName: string) => {
    setGuideHiredMessage(`Transmission Sent. Elder explorer ${guideName} has saved your coordinates vector and will await you with cold mountain mountain supplies.`);
    setTimeout(() => {
      setGuideHiredMessage(null);
    }, 5000);
  };

  // Launch storytelling screen
  const launchStoryTheatre = () => {
    setStoryChapterIndex(0);
    setStoryTheatreActive(true);
  };

  // Simulated Story Chapters for default coordinates if custom chapters aren't initialized yet
  const activeStoryChapters = useMemo(() => {
    if (activeDest.id.startsWith("generated-")) {
      // Dynamic simulated storytelling chapters generated via gemini post response
      return (activeDest as any).storytellingChapters || [
        `Part I: The Ascent. You followed the dry creek beds where cold wind whistled. The altitude read ${activeDest.altitude}.`,
        `Part II: The Threshold. Crossing the mossy threshold, you noticed ancient structures aligned to the winter solstice solar light.`,
        `Part III: The Core. You stood in the center of ${activeDest.name}. The atmosphere was filled with ${activeDest.atmosphere}.`,
        `Part IV: Silence. Here, the electronic noise is completely gone, leaving only pure majestic nature.`
      ];
    }
    
    // Default static immersive stories matching each of our curated list items
    if (activeDest.id === "dest-1") {
      return [
        "The heat of the jungle began to recede as we approached the vertical limestone fault, hidden beneath a curtain of strangler figs that swallow all daylight.",
        "We lowered ourselves into the raw circular stone shaft on hemp ropes. The air changed instantly, turning cool, damp, and smelling of deep earth-rich minerals.",
        "Striking our waterproof torches forward, we saw the cathedral ceiling. Thousands of translucent selenite needles hung over deep, crystal clear turquoise water.",
        "Floating back-down in the quiet waters, we watched the singular ray of pure midday solar fire strike the ancient sunken pottery. It felt like standing at the beginning of human myth."
      ];
    }
    if (activeDest.id === "dest-2") {
      return [
        "The compass needle had been spinning sluggishly for the last six hours, as if confused by the giant iron deposits hidden beneath the Altai slopes.",
        "Suddenly, the forest floor opened. An immense timberland valley emerged, completely untouched by lumber loggers or satellite mapping registries.",
        "The giant ancient firs here grow in perfect concentric rings. When the frost wind blows from the jagged north wall, a haunting harmonic echo floats through the pine needles.",
        "We pitch camp beside a dry boulder. In the absolute cold darkness, small bioluminescent emerald moss sparkles under our boots. We are completely, beautifully alone."
      ];
    }
    return [
      `We climbed the abandoned farm ladder made of rotting wild timbers, looking out over the sheer blue waters of Nærøyfjord.`,
      `At 600 meters high, the roaring wind carries the spray of three converging glacier waterfalls. It is deafeningly beautiful.`,
      `We stood exactly at the edge of the granite outcrop. Looking down into the dark water, the world felt scaled-down, quiet, and absolutely pristine.`,
      `As the midnight sun painted the ice valleys with gold and pink hues, we realized that some places are meant to survive in memories, not coordinates.`
    ];
  }, [activeDest]);

  return (
    <div className="w-full min-h-screen bg-[#0A0B0D] text-[#F5F5F0] font-sans flex flex-col antialiased selection:bg-[#C5A059] selection:text-black relative overflow-x-hidden">
      
      {/* Dynamic Soundscape Controller Header */}
      <div className="bg-[#0e0f12] border-b border-white/5 py-2 px-6 flex justify-between items-center text-[10px] tracking-wider uppercase opacity-85 z-40">
        <div className="flex items-center gap-6">
          <span className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059] animate-pulse"></span>
            Live Vector Sync Active
          </span>
          <span className="hidden md:inline font-mono text-white/40">SYSTEM STATUS: 200 OK | NOISE MATRIX UNLOCKED</span>
        </div>
        
        {/* Breathing Audio Generator (Unique custom immersive audio synthesized locally) */}
        <div className="flex items-center gap-4">
          <button 
            onClick={toggleSoundscape}
            id="btn-soundscape-toggle"
            className={`flex items-center gap-2 px-3 py-1 rounded transition-all duration-300 border ${
              isSoundPlaying 
                ? "border-[#C5A059] text-[#C5A059] bg-[#C5A059]/10" 
                : "border-white/10 text-white/50 hover:text-white"
            }`}
          >
            {isSoundPlaying ? <Volume2 className="w-3.5 h-3.5 animate-bounce" /> : <VolumeX className="w-3.5 h-3.5" />}
            <span className="text-[9px] font-bold">
              {isSoundPlaying ? "Atmosphere Synthesizer: On" : "Enable Ambient Synthesizer"}
            </span>
          </button>
          
          {isSoundPlaying && (
            <div className="flex items-center gap-2">
              <span className="text-[9px] opacity-40">Volume</span>
              <input 
                type="range" 
                min="0.05" 
                max="0.8" 
                step="0.05" 
                id="input-soundscape-volume"
                value={soundVolume}
                onChange={(e) => adjustVolume(parseFloat(e.target.value))}
                className="w-16 h-1 bg-white/10 rounded accent-[#C5A059] cursor-pointer"
              />
            </div>
          )}
        </div>
      </div>

      {/* Primary Navigation Bar */}
      <nav className="relative z-30 flex justify-between items-center px-6 md:px-12 py-6 border-b border-white/5 bg-[#0A0B0D]/90 backdrop-blur-md">
        <div className="flex flex-col">
          <span className="text-xl md:text-2xl font-serif tracking-[0.25em] uppercase font-light text-white flex items-center gap-2">
            HiddenPlaces
          </span>
          <span className="text-[8px] tracking-[0.5em] uppercase text-[#C5A059] mt-0.5">Cinematic Cartography</span>
        </div>
        
        {/* Navigation Filters & Link list */}
        <div className="hidden lg:flex gap-8 text-[11px] uppercase tracking-[0.25em] font-medium opacity-80">
          <button 
            onClick={() => { setCategoryFilter("all"); setDifficultyFilter("all"); }}
            id="nav-btn-all"
            className={`hover:text-[#C5A059] transition-colors ${categoryFilter === "all" ? "text-[#C5A059]" : "text-white/60"}`}
          >
            All Coordinates
          </button>
          <button 
            onClick={() => { setCategoryFilter("cave"); }}
            id="nav-btn-cave"
            className={`hover:text-[#C5A059] transition-colors ${categoryFilter === "cave" ? "text-[#C5A059]" : "text-white/40"}`}
          >
            Caves
          </button>
          <button 
            onClick={() => { setCategoryFilter("forest"); }}
            id="nav-btn-forest"
            className={`hover:text-[#C5A059] transition-colors ${categoryFilter === "forest" ? "text-[#C5A059]" : "text-white/40"}`}
          >
            Forests
          </button>
          <button 
            onClick={() => { setCategoryFilter("mountain"); }}
            id="nav-btn-mountain"
            className={`hover:text-[#C5A059] transition-colors ${categoryFilter === "mountain" ? "text-[#C5A059]" : "text-white/40"}`}
          >
            Mountains
          </button>
          <button 
            onClick={() => { setCategoryFilter("ruins"); }}
            id="nav-btn-ruins"
            className={`hover:text-[#C5A059] transition-colors ${categoryFilter === "ruins" ? "text-[#C5A059]" : "text-white/40"}`}
          >
            Ruins
          </button>
        </div>

        <div className="flex items-center gap-3">
          <a 
            href="#assistant-terminal" 
            onClick={() => { setActiveRightTab("assistant"); }}
            id="nav-btn-ai-consult"
            className="hidden sm:flex items-center gap-2 bg-[#C5A059] text-black px-4 py-2 text-[10px] uppercase tracking-wider font-bold rounded-sm transition-all duration-300 hover:bg-[#D4AF37] shadow-lg shadow-[#C5A059]/10"
          >
            <Sparkles className="w-3 h-3 text-black fill-black" />
            AI Decryptor
          </a>
          <div className="w-8 h-8 rounded-full border border-[#C5A059]/40 bg-[#15171A] flex items-center justify-center text-xs text-[#C5A059] font-mono hover:scale-105 duration-200" title="Explorer Credentials">
            EX
          </div>
        </div>
      </nav>

      {/* Core Dynamic Screen Layout */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 md:px-8 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8 z-10">
        
        {/* Left Column (7/12 cols width) - Explorer Panel */}
        <div className="lg:col-span-7 flex flex-col gap-8">
          
          {/* Section Heading & Interactive Quick Filter Toolbar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/5 pb-4">
            <div>
              <p className="text-[10px] uppercase text-[#C5A059] tracking-[0.3em] font-mono">Curated Exploration Index</p>
              <h2 className="text-xl font-serif text-white uppercase tracking-wider mt-1">Secret Places Deck</h2>
            </div>
            
            {/* Inline Filter Controls */}
            <div className="flex flex-wrap gap-2">
              <select 
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                id="select-category-filter"
                className="bg-[#15171A] text-[10px] uppercase font-mono px-3 py-1.5 rounded border border-white/10 text-[#F5F5F0] focus:ring-1 focus:ring-[#C5A059] outline-none"
              >
                <option value="all">Categories: All</option>
                <option value="cave">Caves</option>
                <option value="forest">Forests</option>
                <option value="mountain">Mountains</option>
                <option value="ruins">Ruins</option>
                <option value="water">Water Bodies</option>
              </select>

              <select 
                value={difficultyFilter}
                onChange={(e) => setDifficultyFilter(e.target.value)}
                id="select-difficulty-filter"
                className="bg-[#15171A] text-[10px] uppercase font-mono px-3 py-1.5 rounded border border-white/10 text-[#F5F5F0] focus:ring-1 focus:ring-[#C5A059] outline-none"
              >
                <option value="all">Survival: All</option>
                <option value="Easy">Easy Level</option>
                <option value="Moderate">Moderate Level</option>
                <option value="Demanding">Demanding Level</option>
                <option value="Extreme">Extreme Level</option>
              </select>
            </div>
          </div>

          {/* Horizontally scrolling list of secret destination selector cards */}
          <div className="flex gap-4 overflow-x-auto pb-4 pt-1 snap-x scroll-smooth" id="destination-scroller">
            {filteredDestinations.length === 0 ? (
              <div className="w-full bg-[#15171A] p-8 text-center border border-white/5 rounded">
                <p className="text-[#C5A059] font-serif italic text-sm mb-1">No matching vectors decrypted.</p>
                <p className="text-xs text-white/40">Adjust your category filter or use the AI Assistant below to create one!</p>
              </div>
            ) : (
              filteredDestinations.map((dest) => {
                const isSelected = dest.id === selectedDestId;
                return (
                  <button
                    key={dest.id}
                    id={`dest-card-${dest.id}`}
                    onClick={() => {
                      setSelectedDestId(dest.id);
                      // Center the map around coordinates when click
                      const relativeCoord = getMapCoordinates(dest.coordinates);
                      setMapCenter({
                        x: -relativeCoord.x + 300,
                        y: -relativeCoord.y + 150
                      });
                    }}
                    className={`flex-none w-56 snap-start text-left bg-[#15171A] border transition-all duration-300 relative group cursor-pointer ${
                      isSelected 
                        ? "border-[#C5A059] shadow-lg shadow-[#C5A059]/5 hover:border-[#C5A059]" 
                        : "border-white/5 hover:border-white/20"
                    }`}
                  >
                    {/* Tiny decorative glowing star for user-defined dynamic spots */}
                    {dest.id.startsWith("generated-") && (
                      <span className="absolute top-2 right-2 bg-[#C5A059]/20 text-[#C5A059] px-1.5 py-0.5 rounded text-[8px] font-mono uppercase tracking-widest flex items-center gap-1">
                        <Sparkles className="w-2.5 h-2.5 fill-[#C5A059]" /> Decrypted
                      </span>
                    )}

                    <div className="h-28 overflow-hidden relative">
                      <div className="absolute inset-0 bg-gradient-to-t from-[#15171A] via-transparent to-black/40 z-10"></div>
                      <img 
                        src={dest.image} 
                        alt={dest.name} 
                        loading="uuid"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <span className="absolute bottom-2 left-3 bg-black/60 backdrop-blur-sm px-2 py-0.5 text-[8px] tracking-widest uppercase font-mono text-[#C5A059] border border-white/5 z-20">
                        {dest.category}
                      </span>
                    </div>

                    <div className="p-4 flex flex-col justify-between h-28">
                      <div>
                        <p className="text-[9px] uppercase tracking-wider text-white/40 mb-1">{dest.region}</p>
                        <h3 className="font-serif text-sm text-[F5F5F0] leading-snug group-hover:text-white group-hover:underline decoration-[#C5A059] line-clamp-1">
                          {dest.name}
                        </h3>
                      </div>
                      <div className="flex justify-between items-center pt-2 border-t border-white/5 text-[9px] font-mono text-white/50">
                        <span>{dest.difficulty}</span>
                        <span className="text-[#C5A059] font-semibold">{dest.weather.temp}°C</span>
                      </div>
                    </div>
                  </button>
                );
              })
            )}
          </div>

          {/* Big Editorial Detailed Display Case for Active Selection */}
          <div className="bg-[#15171A] border border-white/5 p-6 md:p-8 relative overflow-hidden" id="active-spot-details">
            
            {/* Aesthetic watermarks & lines */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#C5A059]/5 blur-3xl rounded-full"></div>
            
            <div className="flex flex-wrap justify-between items-start gap-4 mb-6">
              <div>
                <div className="text-[#C5A059] flex items-center gap-3 mb-2">
                  <span className="h-[1px] w-8 bg-[#C5A059]"></span>
                  <span className="text-[10px] uppercase tracking-[0.4em] font-mono">
                    INDEXED PATHWAY: {activeDest.coordinates.lat.toFixed(4)}°, {activeDest.coordinates.lng.toFixed(4)}°
                  </span>
                </div>
                
                <h1 className="text-3xl md:text-5xl font-serif italic text-white leading-tight">
                  {activeDest.name.split(" ").slice(0, -1).join(" ")} <br/>
                  <span className="not-italic font-normal tracking-wide text-white/90">
                    {activeDest.name.split(" ").slice(-1)[0]}
                  </span>
                </h1>
                
                <p className="text-[11px] font-mono text-white/50 mt-2 uppercase tracking-widest flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-[#C5A059]" />
                  {activeDest.region}, {activeDest.country}
                </p>
              </div>

              {/* Status parameters indicator bag */}
              <div className="flex md:flex-col gap-2 bg-[#0A0B0D] p-3 border border-white/10 rounded-sm">
                <div>
                  <span className="block text-[8px] uppercase tracking-wider text-white/30">Vertical Offset</span>
                  <span className="font-mono text-xs text-white/90">{activeDest.altitude}</span>
                </div>
                <div className="border-t border-white/5 pt-1.5 mt-1.5">
                  <span className="block text-[8px] uppercase tracking-wider text-white/30 font-sans">Ideal Window</span>
                  <span className="text-[10px] italic text-[#C5A059]">{activeDest.bestTime}</span>
                </div>
              </div>
            </div>

            {/* Immersive Background narrative narrative and main cover picture block */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4 items-stretch">
              {/* Literary Tale story */}
              <div className="flex flex-col justify-between">
                <div>
                  <h4 className="text-[10px] uppercase tracking-[0.2em] text-[#C5A059] font-mono mb-2">The Backstory</h4>
                  <p className="text-sm text-white/70 leading-relaxed font-light font-sans space-y-4">
                    {activeDest.story}
                  </p>
                  
                  <div className="mt-4 bg-[#0A0B0D] p-3 border-l-2 border-[#C5A059]">
                    <span className="block text-[8px] uppercase tracking-widest text-white/40 mb-1">Atmospheric Mood</span>
                    <p className="text-xs italic text-[#C5A059] leading-relaxed">
                      " {activeDest.atmosphere} "
                    </p>
                  </div>
                </div>

                {/* Adventure actions and storytelling trigger */}
                <div className="mt-6 flex flex-wrap gap-3">
                  <button 
                    onClick={launchStoryTheatre}
                    id="btn-launch-story-mode"
                    className="flex-1 min-w-[140px] px-4 py-3 bg-[#C5A059] text-black text-[10px] uppercase tracking-[0.25em] font-bold hover:bg-[#D4AF37] transition-all duration-300 flex items-center justify-center gap-2 rounded-sm"
                  >
                    <BookOpen className="w-4 h-4" />
                    Storytelling Mode
                  </button>
                  <button 
                    onClick={() => {
                      setActiveRightTab("map");
                      const relativeCoord = getMapCoordinates(activeDest.coordinates);
                      setMapCenter({
                        x: -relativeCoord.x + 300,
                        y: -relativeCoord.y + 150
                      });
                      setMapZoom(2);
                    }}
                    id="btn-pan-interactive-map"
                    className="px-4 py-3 border border-white/20 text-white text-[10px] uppercase tracking-[0.25em] font-bold hover:bg-white/5 transition-all duration-300 flex items-center justify-center gap-2 rounded-sm"
                  >
                    <Compass className="w-4 h-4" />
                    Track Matrix
                  </button>
                </div>
              </div>

              {/* Visual Spotlight Picture Panel */}
              <div className="flex flex-col gap-4">
                <div className="relative flex-1 min-h-[180px] group overflow-hidden border border-white/10 rounded-sm">
                  <img 
                    src={activeDest.image} 
                    alt={activeDest.name}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/30 backdrop-blur-[1px]"></div>
                  
                  {/* Glowing micro stats overlay */}
                  <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                    <div className="bg-black/70 px-3 py-1.5 border border-white/10 rounded">
                      <p className="text-[8px] uppercase text-white/40 font-mono">Real-time Atmos Sensor</p>
                      <p className="text-xs text-white uppercase font-serif">{activeDest.weather.condition}</p>
                    </div>
                    <button 
                      onClick={() => setSelectedPhoto(activeDest.image)}
                      id="btn-zoom-main-photo"
                      className="bg-[#C5A059] text-black p-2 hover:bg-white hover:text-black transition-colors rounded-full"
                      title="Enlarge Atmospheric View"
                    >
                      <Maximize2 className="w-3 h-3" />
                    </button>
                  </div>
                </div>

                {/* Photo Gallery Grid component */}
                <div>
                  <h5 className="text-[9px] uppercase tracking-[0.2em] text-[#C5A059] font-mono mb-2">Photographic Relics ({activeDest.gallery.length + 1})</h5>
                  <div className="grid grid-cols-3 gap-2">
                    <button 
                      onClick={() => setSelectedPhoto(activeDest.image)}
                      className="h-14 border border-white/20 opacity-80 hover:opacity-100 transition-all overflow-hidden rounded-sm"
                    >
                      <img src={activeDest.image} className="w-full h-full object-cover" />
                    </button>
                    {activeDest.gallery.map((p, idx) => (
                      <button 
                        key={idx}
                        onClick={() => setSelectedPhoto(p)}
                        className="h-14 border border-white/10 opacity-60 hover:opacity-100 hover:border-[#C5A059] transition-all overflow-hidden rounded-sm"
                      >
                        <img src={p} className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                </div>

              </div>
            </div>

            {/* Travel Survival Tips from Local Guides */}
            <div className="mt-8 pt-6 border-t border-white/5">
              <h4 className="text-[10px] uppercase tracking-[0.2em] text-[#C5A059] font-mono mb-3 flex items-center gap-2">
                <AlertTriangle className="w-3.5 h-3.5" /> Survival Navigation Safeguards
              </h4>
              <ul className="space-y-2">
                {activeDest.tips.map((tip, idx) => (
                  <li key={idx} className="text-xs text-white/60 flex items-start gap-3 pl-1 font-light">
                    <span className="text-[#C5A059] font-mono text-[10px] mt-0.5">0{idx + 1} //</span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>

          {/* Mini-Bento Widget: Weather Sensor integration */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            <div className="bg-[#15171A] p-5 border border-white/5 rounded flex items-center justify-between gap-4">
              <div>
                <span className="text-[9px] uppercase tracking-wider text-white/30 font-mono block mb-1">Microclimate Index</span>
                <p className="text-lg font-serif text-[#C5A059]">{activeDest.weather.condition}</p>
                
                <div className="grid grid-cols-2 gap-3 mt-3 text-[10px] font-mono text-white/60">
                  <div>
                    <span className="block text-white/30 text-[8px]">Humidity</span>
                    <span>{activeDest.weather.humidity}</span>
                  </div>
                  <div>
                    <span className="block text-white/30 text-[8px]">Visibility</span>
                    <span className="line-clamp-1" title={activeDest.weather.visibility}>{activeDest.weather.visibility}</span>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <span className="text-4xl font-serif text-white tracking-tighter">{activeDest.weather.temp}°C</span>
                <div className="flex gap-1 justify-end items-center text-[9px] text-white/40 mt-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                  <span>Sensors Live</span>
                </div>
              </div>
            </div>

            <div className="bg-[#15171A] p-5 border border-white/5 rounded flex flex-col justify-between">
              <div>
                <span className="text-[9px] uppercase tracking-wider text-white/30 font-mono block mb-1">Active Atmosphere Core</span>
                <div className="flex items-center gap-2 mt-1">
                  <Wind className="w-4 h-4 text-[#C5A059]" />
                  <span className="text-sm font-sans text-white font-medium">{activeDest.weather.windSpeed || "14 km/h"}</span>
                </div>
                <p className="text-[10px] text-white/50 font-light mt-2 italic">
                  Anomalous electromagnetic readings are typical within the 2km coordinate threshold.
                </p>
              </div>
              
              <div className="border-t border-white/5 pt-2 mt-2 flex justify-between items-center text-[9px] font-mono">
                <span className="text-white/40">Difficulty Modifier</span>
                <span className="px-2 py-0.5 rounded bg-amber-500/10 text-amber-500 border border-amber-500/15 uppercase font-sans">
                  {activeDest.difficulty}
                </span>
              </div>
            </div>

          </div>

        </div>

        {/* Right Column (5/12 cols width) - Interface Deck & Interactive Tools */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          
          {/* Navigation tabs for Right Side Widget area */}
          <div className="flex border border-white/10 rounded-sm bg-[#15171A] overflow-hidden p-1 gap-1">
            <button
              onClick={() => setActiveRightTab("map")}
              id="right-tab-btn-map"
              className={`flex-1 py-1.5 text-center text-[10px] uppercase tracking-wider font-bold transition-all ${
                activeRightTab === "map" 
                  ? "bg-[#C5A059] text-black" 
                  : "text-white/60 hover:text-white hover:bg-white/5"
              }`}
            >
              Travel Map
            </button>
            <button
              onClick={() => setActiveRightTab("cafes")}
              id="right-tab-btn-cafes"
              className={`flex-1 py-1.5 text-center text-[10px] uppercase tracking-wider font-bold transition-all ${
                activeRightTab === "cafes" 
                  ? "bg-[#C5A059] text-black" 
                  : "text-white/60 hover:text-white hover:bg-white/5"
              }`}
            >
              Secret Cafes
            </button>
            <button
              onClick={() => setActiveRightTab("guides")}
              id="right-tab-btn-guides"
              className={`flex-1 py-1.5 text-center text-[10px] uppercase tracking-wider font-bold transition-all ${
                activeRightTab === "guides" 
                  ? "bg-[#C5A059] text-black" 
                  : "text-white/60 hover:text-white hover:bg-white/5"
              }`}
            >
              Local Guides
            </button>
            <button
              onClick={() => setActiveRightTab("assistant")}
              id="right-tab-btn-assistant"
              className={`flex-1 py-1.5 text-center text-[10px] uppercase tracking-wider font-bold transition-all ${
                activeRightTab === "assistant" 
                  ? "bg-[#C5A059] text-black" 
                  : "text-white/60 hover:text-white hover:bg-white/5 text-xs"
              }`}
            >
              ✦ AI Assistant
            </button>
          </div>

          {/* WIDGET TAB: INTERACTIVE VECTOR MAP */}
          {activeRightTab === "map" && (
            <div className="bg-[#15171A] border border-white/5 rounded flex flex-col overflow-hidden relative">
              
              <div className="p-4 border-b border-white/5 flex justify-between items-center bg-[#15171A]/80 backdrop-blur">
                <div>
                  <h3 className="text-xs uppercase tracking-widest text-[#C5A059] font-mono">Cartography Deck</h3>
                  <p className="text-[10px] text-white/40 font-light font-sans">Pan on map grid. Glowing nodes reveal paths.</p>
                </div>
                
                {/* Map Utilities controls */}
                <div className="flex gap-1.5">
                  <button 
                    onClick={zoomIn} 
                    id="btn-map-zoom-in"
                    className="w-7 h-7 bg-[#0A0B0D] border border-white/10 flex items-center justify-center text-xs text-white/80 hover:bg-[#C5A059] hover:text-black transition"
                    title="Zoom In"
                  >
                    +
                  </button>
                  <button 
                    onClick={zoomOut} 
                    id="btn-map-zoom-out"
                    className="w-7 h-7 bg-[#0A0B0D] border border-white/10 flex items-center justify-center text-xs text-white/80 hover:bg-[#C5A059] hover:text-black transition"
                    title="Zoom Out"
                  >
                    -
                  </button>
                  <button 
                    onClick={resetMapMatrix} 
                    id="btn-map-zoom-reset"
                    className="px-2 h-7 bg-[#0A0B0D] border border-white/10 text-[9px] uppercase font-mono tracking-widest text-white/80 hover:bg-white/10 transition"
                  >
                    Reset
                  </button>
                </div>
              </div>

              {/* MAPPING CANVAS: Highly beautiful custom SVG vector map of secret places! */}
              <div className="h-72 bg-[#090b0e] relative cursor-grab active:cursor-grabbing overflow-hidden border-b border-white/5 select-none">
                
                <svg
                  width="100%"
                  height="100%"
                  viewBox="0 0 600 300"
                  className="absolute inset-0 select-none touch-none"
                  onMouseDown={handleMapMouseDown}
                  onMouseMove={handleMapMouseMove}
                  onMouseUp={handleMapMouseUpOrLeave}
                  onMouseLeave={handleMapMouseUpOrLeave}
                  style={{
                    transform: `translate(${mapCenter.x}px, ${mapCenter.y}px) scale(${mapZoom})`,
                    transformOrigin: "center center",
                    transition: isPanning ? "none" : "transform 0.2s cubic-bezier(0.1, 0.8, 0.2, 1)"
                  }}
                >
                  {/* Subtle Cartographic Grid lines */}
                  <g className="stroke-white/5" strokeWidth="0.5">
                    <line x1="0" y1="50" x2="600" y2="50" />
                    <line x1="0" y1="100" x2="600" y2="100" />
                    <line x1="0" y1="150" x2="600" y2="150" strokeDasharray="5,5" />
                    <line x1="0" y1="200" x2="600" y2="200" />
                    <line x1="0" y1="250" x2="600" y2="250" />
                    
                    <line x1="100" y1="0" x2="100" y2="300" />
                    <line x1="200" y1="0" x2="200" y2="300" />
                    <line x1="300" y1="0" x2="300" y2="300" strokeDasharray="5,5" />
                    <line x1="400" y1="0" x2="400" y2="300" />
                    <line x1="500" y1="0" x2="500" y2="300" />
                  </g>

                  {/* Aesthetic Landmass Contours (Vector curves evoking a mysterious unmapped archipelago style) */}
                  <path 
                    d="M 50 120 Q 90 90, 150 130 T 320 180 T 450 120 T 550 200" 
                    fill="none" 
                    className="stroke-white/[0.08]" 
                    strokeWidth="1.5" 
                  />
                  <path 
                    d="M 20 80 Q 180 40, 290 140 T 380 90 T 580 150" 
                    fill="none" 
                    className="stroke-white/[0.05]" 
                    strokeWidth="1" 
                  />
                  <path 
                    d="M -10 180 Q 110 210, 240 180 T 410 240 T 590 260" 
                    fill="none" 
                    className="stroke-white/[0.06]" 
                    strokeWidth="1" 
                  />

                  {/* Draw connection paths between active waypoints */}
                  {activeRoute && activeRoute.waypoints.length > 1 && (
                    <g>
                      {/* Interactive glowing dashed paths */}
                      <path
                        d={(() => {
                          const pObj = activeRoute.waypoints.map(w => {
                            if (w.coordinates) return getMapCoordinates(w.coordinates);
                            // Fallback slightly spread
                            return { x: 300, y: 150 };
                          });
                          return `M ${pObj[0].x} ${pObj[0].y} ` + pObj.slice(1).map(p => `L ${p.x} ${p.y}`).join(" ");
                        })()}
                        fill="none"
                        className="stroke-[#C5A059] opacity-40"
                        strokeWidth="1.5"
                        strokeDasharray="4,4"
                      />
                    </g>
                  )}

                  {/* Draw main Curated Secret Pins */}
                  {destinations.map((dest) => {
                    const { x, y } = getMapCoordinates(dest.coordinates);
                    const isSelected = dest.id === selectedDestId;
                    return (
                      <g key={dest.id} className="cursor-pointer" onClick={() => setSelectedDestId(dest.id)}>
                        {/* Glowing backdrop halo */}
                        <circle
                          cx={x}
                          cy={y}
                          r={isSelected ? 10 : 4}
                          className={`${isSelected ? "fill-[#C5A059]/20 stroke-[#C5A059]/40" : "fill-teal-500/10"} transition-all duration-300`}
                        />
                        {/* Solid coordinate core */}
                        <circle
                          cx={x}
                          cy={y}
                          r={isSelected ? 3.5 : 2}
                          className={`${isSelected ? "fill-[#C5A059]" : "fill-white/60"} hover:fill-[#C5A059]`}
                        />
                        {/* Elegant floating label text if selected */}
                        {isSelected && (
                          <g>
                            <rect
                              x={x + 8}
                              y={y - 12}
                              width={dest.name.length * 5.2 + 10}
                              height={16}
                              rx={2}
                              fill="#15171A"
                              stroke="#C5A059"
                              strokeWidth="0.5"
                            />
                            <text
                              x={x + 13}
                              y={y}
                              fontSize="7"
                              fontFamily="monospace"
                              fill="#F5F5F0"
                              className="font-bold uppercase tracking-wider"
                            >
                              {dest.name}
                            </text>
                          </g>
                        )}
                      </g>
                    );
                  })}
                  
                  {/* Dynamic Secret Cafes location markers on map grid */}
                  {HIDDEN_CAFES.map((cafe) => {
                    const { x, y } = getMapCoordinates(cafe.coordinates);
                    return (
                      <g key={cafe.id} className="cursor-help" title={`Cafe: ${cafe.name}`}>
                        <polygon
                          points={`${x},${y-3} ${x+3},${y+2} ${x-3},${y+2}`}
                          className="fill-[#C5A059]/60 hover:fill-[#C5A059] stroke-white/20"
                          strokeWidth="0.3"
                        />
                      </g>
                    );
                  })}

                </svg>

                {/* Compass HUD decoration watermarks */}
                <div className="absolute bottom-4 left-4 bg-black/75 p-2 rounded border border-white/5 font-mono text-[9px] pointer-events-none">
                  <div className="text-white/30 text-[7px] uppercase tracking-widest">Active Focus</div>
                  <div className="text-[#C5A059] font-bold truncate max-w-[120px]">{activeDest.name}</div>
                  <div className="text-white/50">{activeDest.coordinates.lat.toFixed(4)}°N, {activeDest.coordinates.lng.toFixed(4)}°E</div>
                </div>

                <div className="absolute bottom-4 right-4 bg-black/75 px-2 py-1 border border-white/5 pointer-events-none rounded text-[8px] uppercase tracking-[0.2em] opacity-40">
                  Grid Projection V2 //
                </div>

              </div>

              {/* Adventure Route Itinerary list connected to active mapping */}
              <div className="p-5 flex-1 bg-[#121316]">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-[10px] uppercase tracking-widest text-[#C5A059] font-mono">Assigned Trek Route</span>
                  <span className="text-[10px] text-white/40">{activeRoute.distance} ({activeRoute.duration})</span>
                </div>
                
                <h4 className="font-serif text-sm text-white">{activeRoute.name}</h4>
                <p className="text-xs text-white/50 italic mt-1 font-light">{activeRoute.tagline}</p>

                {/* Vertical Step list of waypoints */}
                <div className="mt-4 space-y-3 relative before:absolute before:top-2 before:bottom-2 before:left-2 before:w-[0.5px] before:bg-white/10">
                  {activeRoute.waypoints.map((wp, idx) => (
                    <div key={idx} className="flex gap-4 relative pl-1">
                      {/* Timeline dot */}
                      <span className="w-2.5 h-2.5 rounded-full bg-[#C5A059] border-2 border-[#121316] z-10 mt-0.5"></span>
                      <div>
                        <span className="block text-[10px] font-mono text-white/40 uppercase">Waypoint 0{idx + 1}</span>
                        <h5 className="text-xs font-semibold text-white/90">{wp.name}</h5>
                        <p className="text-[10px] text-white/50 leading-relaxed max-w-sm mt-0.5 font-light">{wp.story}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Interactive Explorer Checklist Backpack */}
                <div className="mt-6 pt-4 border-t border-white/5">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-[9px] uppercase tracking-wider text-[#C5A059] font-mono">Survival Packing List</span>
                    <span className="text-[9px] text-[#C5A059] font-mono">{itemsCheckedCount} / {activeRoute.checklist.length} Packaged</span>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-2">
                    {activeRoute.checklist.map((item, idx) => {
                      const idKey = `${activeRoute.id}-${item}`;
                      const isChecked = !!backpackChecklist[idKey];
                      return (
                        <button
                          key={idx}
                          onClick={() => toggleBackpackItem(item)}
                          className={`p-2 rounded text-left text-[10px] border flex items-center gap-2 transition cursor-pointer ${
                            isChecked 
                              ? "bg-teal-950/20 border-teal-500/30 text-[#F5F5F0]" 
                              : "bg-[#15171A] border-white/5 text-white/50 hover:border-white/20"
                          }`}
                        >
                          <CheckSquare className={`w-3.5 h-3.5 ${isChecked ? "text-teal-400 fill-teal-400/10" : "text-white/20"}`} />
                          <span className="truncate">{item}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

              </div>

            </div>
          )}

          {/* WIDGET TAB: SECRET CAFES AND TEAROOMS */}
          {activeRightTab === "cafes" && (
            <div className="bg-[#15171A] border border-white/5 rounded p-5 flex flex-col gap-4">
              <div>
                <h3 className="text-xs uppercase tracking-widest text-[#C5A059] font-mono">Secret Food & Drink Shelters</h3>
                <p className="text-[10px] text-white/40 font-light">Sub-grid resting vaults mapped near geographic veins.</p>
              </div>

              <div className="space-y-4">
                {HIDDEN_CAFES.map((cafe) => (
                  <div key={cafe.id} className="bg-[#0e0f11] border border-white/5 p-4 rounded group hover:border-[#C5A059]/40 transition duration-300">
                    <div className="flex gap-4 items-start">
                      <div className="w-16 h-16 rounded overflow-hidden flex-none border border-white/10">
                        <img src={cafe.image} className="w-full h-full object-cover" alt={cafe.name} />
                      </div>
                      <div className="flex-1">
                        <span className="text-[8px] uppercase tracking-wider font-mono text-white/40 block mb-0.5">{cafe.location}</span>
                        <h4 className="font-serif text-sm text-[F5F5F0]">{cafe.name}</h4>
                        <p className="text-[10px] text-[#C5A059] italic mt-0.5">"{cafe.tagline}"</p>
                      </div>
                    </div>
                    
                    <p className="text-xs text-white/60 font-light mt-3 leading-relaxed">
                      {cafe.description}
                    </p>

                    <div className="mt-3 pt-3 border-t border-white/5 flex justify-between items-center text-[10px]">
                      <div>
                        <span className="text-white/30 block text-[8px] uppercase font-mono">Secret Specialty</span>
                        <span className="text-teal-400 font-mono font-medium">{cafe.specialty}</span>
                      </div>
                      <div className="text-right">
                        <span className="text-white/30 block text-[8px] uppercase font-mono">Pass Key</span>
                        <span className="px-2 py-0.5 rounded bg-amber-500/10 text-[#C5A059] border border-amber-500/20 font-bold uppercase tracking-wider text-[8px]">
                          {cafe.secretToEnter}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* WIDGET TAB: LOCAL EXPERT GUIDES */}
          {activeRightTab === "guides" && (
            <div className="bg-[#15171A] border border-white/5 rounded p-5 flex flex-col gap-4">
              <div>
                <h3 className="text-xs uppercase tracking-widest text-[#C5A059] font-mono">Curated Local Elders</h3>
                <p className="text-[10px] text-white/40 font-light font-sans">High-altitude, cave trimix, and geological navigators available to sync with.</p>
              </div>

              {guideHiredMessage && (
                <div className="bg-teal-950/20 border border-teal-500/40 text-[#F5F5F0] p-3 text-xs rounded animate-pulse">
                  {guideHiredMessage}
                </div>
              )}

              <div className="space-y-4">
                {LOCAL_GUIDES.map((guide) => (
                  <div key={guide.id} className="bg-[#0e0f11] border border-white/5 p-4 rounded flex flex-col justify-between">
                    <div className="flex gap-4">
                      <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-[#C5A059]/40 flex-none bg-[#15171A]">
                        <img src={guide.avatar} className="w-full h-full object-cover" alt={guide.name} />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-serif text-sm text-[F5F5F0]">{guide.name}</h4>
                          <span className="flex items-center text-[#C5A059] text-[9px] font-mono font-bold">
                            <Star className="w-2.5 h-2.5 fill-[#C5A059] mr-0.5" />
                            {guide.rating}
                          </span>
                        </div>
                        <span className="text-[9px] uppercase tracking-wider font-mono text-[#C5A059] block mb-1">{guide.role}</span>
                        <p className="text-xs text-white/50 font-light leading-relaxed font-sans">{guide.bio}</p>
                      </div>
                    </div>

                    <div className="mt-4 pt-3 border-t border-white/5 grid grid-cols-2 gap-2 text-[9px] font-mono text-white/60">
                      <div>
                        <span className="block text-white/30 text-[8px] uppercase">Expeditions Mapped</span>
                        <span>{guide.experience} active service</span>
                      </div>
                      <div>
                        <span className="block text-white/30 text-[8px] uppercase">Languages Fluent</span>
                        <span>{guide.languages.join(", ")}</span>
                      </div>
                    </div>

                    {/* Expertise pills */}
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {guide.expertise.map((exp, idx) => (
                        <span key={idx} className="bg-white/5 px-2 py-0.5 rounded text-[8px] text-white/40 uppercase">
                          {exp}
                        </span>
                      ))}
                    </div>

                    <button
                      onClick={() => handleHireGuide(guide.name)}
                      id={`btn-hire-guide-${guide.id}`}
                      className="mt-4 w-full py-2 bg-[#C5A059]/10 text-[#C5A059] border border-[#C5A059]/30 rounded text-[9px] uppercase tracking-widest font-bold hover:bg-[#C5A059] hover:text-black transition duration-300"
                    >
                      Establish Link Vector
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* WIDGET TAB: AI TRIP DECRYPTOR / CHAT ENGINE */}
          {activeRightTab === "assistant" && (
            <div className="bg-[#15171A] border border-white/5 rounded flex flex-col h-[480px] overflow-hidden justify-between" id="assistant-terminal">
              
              <div className="p-4 border-b border-white/5 bg-[#15171A] flex items-center justify-between">
                <div>
                  <h3 className="text-xs uppercase tracking-widest text-[#C5A059] font-mono flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 fill-[#C5A059] animate-pulse" />
                    AI Navigational Archivist
                  </h3>
                  <p className="text-[9px] text-white/40">Enter aesthetic coordinates to auto-generate fully mapped new travel targets.</p>
                </div>
                <div className="text-right">
                  <span className="text-[8px] font-mono uppercase bg-[#C5A059]/10 text-[#C5A059] px-2 py-0.5 rounded border border-[#C5A059]/20">
                    V3.5 Flash Core Active
                  </span>
                </div>
              </div>

              {/* Chat messages viewport */}
              <div className="flex-1 p-4 overflow-y-auto space-y-4 max-h-[290px]">
                {chatHistory.map((msg) => (
                  <div 
                    key={msg.id} 
                    className={`flex flex-col max-w-[90%] ${
                      msg.sender === "user" ? "ml-auto items-end" : "mr-auto items-start"
                    }`}
                  >
                    <div 
                      className={`p-3.5 rounded-sm text-xs leading-relaxed font-sans ${
                        msg.sender === "user" 
                          ? "bg-[#C5A059] text-black font-medium" 
                          : "bg-[#0e0f11] text-white/85 border border-white/5"
                      }`}
                    >
                      {msg.text}
                    </div>
                    {msg.timestamp && (
                      <span className="text-[8px] font-mono text-white/30 mt-1 uppercase">
                        {msg.sender === "user" ? "Explorer" : "Archivist"} // {msg.timestamp}
                      </span>
                    )}
                  </div>
                ))}

                {isAiGenerating && (
                  <div className="flex items-center gap-3 bg-[#0e0f11] border border-white/5 p-4 rounded max-w-[90%]">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#C5A059] animate-ping"></span>
                    <span className="text-[10px] uppercase tracking-widest text-[#C5A059] font-mono animate-pulse">
                      Simulating atmospheric coordinates vector decoding...
                    </span>
                  </div>
                )}
              </div>

              {/* Prompt Suggestion Presets */}
              <div className="p-3 bg-[#0e0f11]/75 border-t border-white/5">
                <p className="text-[8px] uppercase tracking-widest text-white/40 mb-1.5 font-mono">Aesthetic Target Ideas:</p>
                <div className="flex flex-wrap gap-1.5">
                  {aiPresetPrompts.map((preset, idx) => (
                    <button
                      key={idx}
                      onClick={() => loadPreset(preset)}
                      className="px-2 py-1 text-[8px] font-sans text-white/60 bg-[#15171A] hover:bg-[#C5A059] hover:text-black hover:border-[#C5A059] transition duration-300 border border-white/5 rounded-sm text-left truncate max-w-[180px]"
                    >
                      + {preset}
                    </button>
                  ))}
                </div>
              </div>

              {/* Interactive text generator box */}
              <form onSubmit={handleAiSecretSubmit} className="p-3 bg-[#15171A] border-t border-white/5 flex gap-2">
                <input
                  type="text"
                  value={aiInput}
                  onChange={(e) => setAiInput(e.target.value)}
                  placeholder="Type an environment design (e.g. 'a pristine red pine forest beside hot steam water...')"
                  className="flex-1 bg-[#090b0d] text-xs px-3 py-2 rounded border border-white/10 text-white/90 outline-none focus:border-[#C5A059] transition"
                />
                <button
                  type="submit"
                  disabled={isAiGenerating || !aiInput.trim()}
                  className="px-4 bg-[#C5A059] hover:bg-[#D4AF37] disabled:opacity-50 text-black rounded transition font-bold text-xs flex items-center justify-center gap-1.5"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>DECRYPT</span>
                </button>
              </form>

            </div>
          )}

        </div>

      </main>

      {/* FOOTER: Minimalist metadata info block */}
      <footer className="mt-16 border-t border-white/5 bg-[#08090b] py-8 text-center px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-white/40 text-[10px] uppercase tracking-[0.25em]">
          <div className="flex gap-4">
            <span className="text-[#C5A059]">HiddenPlaces V1.40</span>
            <span>Designed in Editorial Style</span>
          </div>
          <div className="pointer-events-none italic">
            Experience the unseen • Escape the mapped • Discover the silent
          </div>
          <div>
            <span>Local Time: {new Date().toLocaleTimeString()}</span>
          </div>
        </div>
      </footer>

      {/* STORYTHEATRE LIGHTBOX MODE (Breathtaking cinematic storytelling immersive theater overlays) */}
      {storyTheatreActive && (
        <div className="fixed inset-0 z-50 bg-[#060709] bg-gradient-to-b from-[#0e1014] to-[#040506] flex items-center justify-center p-4 transition-all duration-500 overflow-hidden">
          
          {/* Faint atmospheric glowing nodes in background */}
          <div className="absolute top-20 left-20 w-72 h-72 bg-[#C5A059]/5 blur-[120px] rounded-full"></div>
          <div className="absolute bottom-20 right-20 w-80 h-80 bg-teal-500/5 blur-[140px] rounded-full"></div>
          
          <div className="max-w-xl w-full text-center flex flex-col relative z-10 px-6 py-12">
            
            {/* Close button */}
            <button 
              onClick={() => setStoryTheatreActive(false)}
              id="btn-close-story-theatre"
              className="absolute -top-4 right-2 text-white/40 hover:text-white bg-white/5 hover:bg-white/10 p-2.5 rounded-full transition"
              title="Return to Navigation"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Stage coordinate indices */}
            <div className="mb-8 font-mono text-[9px] uppercase tracking-[0.4em] text-[#C5A059]">
              Immersive Log Entry // Section {storyChapterIndex + 1} of {activeStoryChapters.length}
            </div>

            {/* Immersive Chapter text layout */}
            <div className="min-h-[160px] flex items-center justify-center mb-8">
              <p className="text-lg md:text-2xl font-serif text-[#F5F5F0] leading-relaxed italic animate-fade-in text-center font-light">
                " {activeStoryChapters[storyChapterIndex]} "
              </p>
            </div>

            {/* Visual indicators for stages progressive block */}
            <div className="flex justify-center gap-2 mb-10">
              {activeStoryChapters.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setStoryChapterIndex(idx)}
                  className={`h-1 rounded transition-all duration-500 ${
                    idx === storyChapterIndex ? "w-8 bg-[#C5A059]" : "w-2 bg-white/10"
                  }`}
                  title={`Jump to Chapter ${idx + 1}`}
                />
              ))}
            </div>

            {/* Sequential buttons */}
            <div className="flex justify-between items-center border-t border-white/5 pt-6 font-mono text-xs uppercase tracking-widest text-[#C5A059]">
              <button
                disabled={storyChapterIndex === 0}
                onClick={() => setStoryChapterIndex(prev => prev - 1)}
                className="disabled:opacity-20 hover:text-white transition disabled:cursor-not-allowed cursor-pointer"
              >
                // Previous
              </button>
              
              <button 
                onClick={toggleSoundscape}
                className="text-[9px] bg-white/5 px-3 py-1.5 rounded-full border border-white/10 text-white/60 hover:text-[#C5A059]"
              >
                {isSoundPlaying ? "🔊 Sound Alive" : "🔈 Quiet Mood"}
              </button>

              {storyChapterIndex < activeStoryChapters.length - 1 ? (
                <button
                  onClick={() => setStoryChapterIndex(prev => prev + 1)}
                  className="hover:text-white transition cursor-pointer flex items-center gap-1 font-bold"
                >
                  Forward <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={() => setStoryTheatreActive(false)}
                  className="bg-[#C5A059] text-black font-bold px-4 py-1.5 rounded-sm hover:bg-white transition"
                >
                  Return to Map
                </button>
              )}
            </div>

          </div>
        </div>
      )}

      {/* FULL PHOTO LIGHTBOX VIEWER PANEL */}
      {selectedPhoto && (
        <div 
          onClick={() => setSelectedPhoto(null)}
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4 cursor-zoom-out"
        >
          <div className="relative max-w-4xl max-h-[90vh]">
            <button 
              onClick={() => setSelectedPhoto(null)}
              className="absolute -top-12 right-0 text-white/50 hover:text-white text-xs uppercase tracking-wider font-mono flex items-center gap-1.5"
            >
              Close <X className="w-4 h-4" />
            </button>
            <img src={selectedPhoto} className="w-full h-auto max-h-[80vh] object-contain border border-white/10 shadow-2xl" alt="Selected spotlight focus" />
            <p className="text-center text-white/40 text-[9px] uppercase tracking-widest mt-4">
              Archival Relic Frame • Tap anywhere to dismiss
            </p>
          </div>
        </div>
      )}

    </div>
  );
}
