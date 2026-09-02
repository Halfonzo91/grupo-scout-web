import React, { useState, useEffect, useRef } from 'react';
import { 
  Menu, X, Calendar as CalendarIcon, Image as ImageIcon, 
  Map, Users, Flame, Tent, Compass, Sun, Plus, Heart, 
  Cake, Flag, ChevronLeft, ChevronRight, Upload,
  Sparkles, Send, Bot, User, Folder, FolderPlus,
  FolderOpen, FileImage, ChevronDown
} from 'lucide-react';

const ramasData = [
  {
    id: 'castores',
    name: 'Castores',
    age: '5 a 7 años',
    description: 'En la Colonia de Castores los más pequeños aprenden a compartir, jugar en grupo y descubrir el mundo que los rodea con alegría.',
    colorBg: 'bg-orange-500',
    colorLight: 'bg-orange-100',
    colorText: 'text-orange-700',
    colorBorder: 'border-orange-500',
    icon: <Users size={32} className="text-orange-500" />
  },
  {
    id: 'manada',
    name: 'Manada',
    age: '7 a 10 años',
    description: 'Jugando en el marco de "El Libro de las Tierras Vírgenes", los Lobatos y Lobeznas aprenden a trabajar en equipo y respetar la naturaleza.',
    colorBg: 'bg-yellow-400',
    colorLight: 'bg-yellow-100',
    colorText: 'text-yellow-800',
    colorBorder: 'border-yellow-400',
    icon: <Sun size={32} className="text-yellow-500" />
  },
  {
    id: 'unidad',
    name: 'Unidad Scout',
    age: '10 a 14 años',
    description: 'La aventura es el centro. A través del Sistema de Patrullas, los scouts desarrollan liderazgo, autonomía y habilidades al aire libre.',
    colorBg: 'bg-green-600',
    colorLight: 'bg-green-100',
    colorText: 'text-green-800',
    colorBorder: 'border-green-600',
    icon: <Compass size={32} className="text-green-600" />
  },
  {
    id: 'caminantes',
    name: 'Caminantes',
    age: '14 a 18 años',
    description: 'Etapa de descubrimiento personal. Realizan empresas, marchas y proyectos, forjando su identidad y vocación de servicio.',
    colorBg: 'bg-sky-400',
    colorLight: 'bg-sky-100',
    colorText: 'text-sky-800',
    colorBorder: 'border-sky-400',
    icon: <Map size={32} className="text-sky-500" />
  },
  {
    id: 'rovers',
    name: 'Rovers',
    age: '18 a 21 años',
    description: 'Toman las riendas de su propia vida. Su lema es "Servir", realizando proyectos que impactan positivamente en su comunidad.',
    colorBg: 'bg-red-600',
    colorLight: 'bg-red-100',
    colorText: 'text-red-800',
    colorBorder: 'border-red-600',
    icon: <Flame size={32} className="text-red-600" />
  }
];

const initialEvents = [
  { id: 1, date: new Date(new Date().getFullYear(), new Date().getMonth(), 15).toISOString().split('T')[0], title: 'Campamento de Invierno', type: 'actividad' },
  { id: 2, date: new Date(new Date().getFullYear(), new Date().getMonth(), 22).toISOString().split('T')[0], title: 'Cumpleaños Akela', type: 'cumpleaños' },
  { id: 3, date: new Date(new Date().getFullYear(), new Date().getMonth(), 5).toISOString().split('T')[0], title: 'Reunión de Padres', type: 'actividad' }
];

const initialGallery = [
  {
    id: 'general',
    name: 'Fotos Generales',
    color: 'bg-blue-500',
    items: [
      { id: 1, url: 'https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?auto=format&fit=crop&q=80&w=800', title: 'Fogón de cierre' },
      { id: 2, url: 'https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?auto=format&fit=crop&q=80&w=800', title: 'Caminata en las sierras' },
      { id: 3, url: 'https://images.unsplash.com/photo-1533588147895-c15c829e0617?auto=format&fit=crop&q=80&w=800', title: 'Armado de carpas Unidad' }
    ]
  },
  {
    id: 'castores',
    name: 'Castores',
    color: 'bg-orange-500',
    items: [
      { id: 11, url: 'https://images.unsplash.com/photo-1517486808906-6ca8b3d59d97?auto=format&fit=crop&q=80&w=800', title: 'Juegos de cooperación' },
      { id: 12, url: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&q=80&w=800', title: 'Taller de manualidades' }
    ]
  },
  {
    id: 'manada',
    name: 'Manada',
    color: 'bg-yellow-500',
    items: [
      { id: 21, url: 'https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&q=80&w=800', title: 'Campamento de lobatos' },
      { id: 22, url: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&q=80&w=800', title: 'Exploración del bosque' }
    ]
  },
  {
    id: 'unidad',
    name: 'Unidad',
    color: 'bg-green-500',
    items: [
      { id: 31, url: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&q=80&w=800', title: 'Salida nocturna' },
      { id: 32, url: 'https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&q=80&w=800', title: 'Patrulla y orientación' }
    ]
  },
  {
    id: 'caminantes',
    name: 'Caminantes',
    color: 'bg-sky-500',
    items: [
      { id: 41, url: 'https://images.unsplash.com/photo-1527631746610-bca00a040d60?auto=format&fit=crop&q=80&w=800', title: 'Marcha de senderismo' },
      { id: 42, url: 'https://images.unsplash.com/photo-1501555088652-021faa106b9b?auto=format&fit=crop&q=80&w=800', title: 'Taller de habilidades' }
    ]
  },
  {
    id: 'rovers',
    name: 'Rovers',
    color: 'bg-red-500',
    items: [
      { id: 51, url: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&q=80&w=800', title: 'Proyecto comunitario' },
      { id: 52, url: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&q=80&w=800', title: 'Servicio y trabajo en equipo' }
    ]
  }
];

const Navbar = ({ activeSection, setActiveSection }) => {
  const [isOpen, setIsOpen] = useState(false);
  const navItems = [
    { id: 'inicio', label: 'Inicio' },
    { id: 'nosotros', label: 'Nosotros' },
    { id: 'ramas', label: 'Ramas' },
    { id: 'calendario', label: 'Calendario' },
    { id: 'galeria', label: 'Galería' },
    { id: 'asistente', label: 'Asistente AI' }
  ];

  const handleNavClick = (id) => {
    setActiveSection(id);
    setIsOpen(false);
  };

  return (
    <nav className="fixed top-0 w-full bg-rose-900 text-white z-50 shadow-lg border-b border-rose-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => handleNavClick('inicio')}>
            <img src="Logo.jpg" alt="Logo Grupo Scout" className="h-12 w-12 rounded-full border-2 border-sky-400 bg-white object-cover shadow-sm" />
            <span className="font-bold text-xl tracking-wider">GRUPO SCOUT</span>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-2">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`px-4 py-2 rounded-full text-sm font-bold transition-all duration-300 ${
                    activeSection === item.id 
                      ? 'bg-sky-500 text-white shadow-md transform scale-105' 
                      : 'text-rose-100 hover:bg-rose-800 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
          <div className="-mr-2 flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-rose-200 hover:text-white hover:bg-rose-800 focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>
      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-rose-900 border-t border-rose-800 absolute w-full shadow-xl">
          <div className="px-4 pt-2 pb-4 space-y-2 sm:px-3">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`block w-full text-left px-4 py-3 rounded-xl text-base font-bold transition-colors ${
                  activeSection === item.id 
                    ? 'bg-sky-500 text-white shadow-md' 
                    : 'text-rose-100 hover:bg-rose-800 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

const Modal = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black bg-opacity-60 backdrop-blur-sm transition-opacity">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in duration-200 border border-stone-200">
        <div className="flex justify-between items-center p-5 border-b border-gray-100 bg-stone-50">
          <h3 className="text-lg font-bold text-rose-900">{title}</h3>
          <button onClick={onClose} className="text-stone-400 hover:text-rose-600 transition-colors">
            <X size={24} />
          </button>
        </div>
        <div className="p-5">
          {children}
        </div>
      </div>
    </div>
  );
};

const AsistenteSection = () => {
  const [messages, setMessages] = useState([
    { role: 'model', text: '¡Siempre Listo! ⛺ Soy tu Asistente Scout impulsado por IA. ¿Necesitas ideas para juegos de Manada, cómo enseñar un nudo específico, o sugerencias para el menú de campamento? ¡Pregúntame!' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = { role: 'user', text: input.trim() };
    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInput('');
    setIsLoading(true);

    try {
      const systemPrompt = "Actúa como un Jefe Scout experto y entusiasta con años de experiencia en escultismo. Tu objetivo es ayudar a otros dirigentes, padres o scouts con ideas de actividades, juegos por ramas (Castores, Manada, Unidad, Caminantes, Rovers), técnicas de campismo (fuego, cabuyería, orientación) y consejos. Mantén un tono amigable, motivador y usa terminología scout adecuada ('Siempre Listos', 'Buena Caza', etc.). Formatea tus respuestas de forma clara y fácil de leer.";
      
      const apiMessages = newMessages.map(msg => ({
        role: msg.role,
        parts: [{ text: msg.text }]
      }));

      const payload = {
        contents: apiMessages,
        systemInstruction: {
          parts: [{ text: systemPrompt }]
        }
      };

      const apiKey = ""; // La plataforma inyectará la API Key automáticamente si se corre en entorno compatible.
      const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${apiKey}`;

      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const result = await response.json();
      
      if (result.candidates && result.candidates[0]?.content?.parts?.[0]?.text) {
        const botResponse = { role: 'model', text: result.candidates[0].content.parts[0].text };
        setMessages(prev => [...prev, botResponse]);
      } else {
        throw new Error("Invalid response");
      }
    } catch (error) {
      console.error("Error al conectar con Gemini API:", error);
      setMessages(prev => [...prev, { role: 'model', text: "Lo siento, parece que hay tormenta y perdimos la conexión por radio. 🌧️ Intenta preguntar de nuevo en un momento." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto h-[600px] flex flex-col bg-white rounded-3xl shadow-xl border border-stone-200 overflow-hidden">
      {/* Header */}
      <div className="bg-rose-900 p-4 sm:p-6 text-white flex items-center gap-4 border-b-4 border-sky-500">
        <div className="bg-white p-3 rounded-full shadow-lg">
          <Sparkles size={24} className="text-sky-500" />
        </div>
        <div>
          <h3 className="text-xl font-bold">Jefe Scout AI</h3>
          <p className="text-rose-200 text-sm">Pregunta sobre juegos, nudos, campamentos y más.</p>
        </div>
      </div>

      {/* Chat Messages */}
      <div className="flex-grow p-4 sm:p-6 overflow-y-auto bg-stone-50 flex flex-col gap-4">
        {messages.map((msg, index) => (
          <div key={index} className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            {msg.role === 'model' && (
              <div className="w-8 h-8 rounded-full bg-rose-100 flex items-center justify-center flex-shrink-0 mt-1 shadow-sm border border-rose-200">
                <Bot size={18} className="text-rose-900" />
              </div>
            )}
            <div 
              className={`max-w-[85%] sm:max-w-[75%] rounded-2xl p-4 shadow-sm ${
                msg.role === 'user' 
                  ? 'bg-sky-500 text-white rounded-tr-sm' 
                  : 'bg-white border border-stone-200 text-stone-700 rounded-tl-sm'
              }`}
            >
              <p className="whitespace-pre-wrap text-sm sm:text-base leading-relaxed">{msg.text}</p>
            </div>
            {msg.role === 'user' && (
              <div className="w-8 h-8 rounded-full bg-sky-100 flex items-center justify-center flex-shrink-0 mt-1 shadow-sm border border-sky-200">
                <User size={18} className="text-sky-700" />
              </div>
            )}
          </div>
        ))}
        {isLoading && (
          <div className="flex gap-3 justify-start">
            <div className="w-8 h-8 rounded-full bg-rose-100 flex items-center justify-center flex-shrink-0 shadow-sm border border-rose-200">
              <Bot size={18} className="text-rose-900" />
            </div>
            <div className="bg-white border border-stone-200 rounded-2xl rounded-tl-sm p-4 shadow-sm flex items-center gap-2 h-[56px]">
              <div className="w-2 h-2 bg-sky-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
              <div className="w-2 h-2 bg-sky-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
              <div className="w-2 h-2 bg-sky-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Form */}
      <form onSubmit={handleSendMessage} className="p-4 bg-white border-t border-stone-200 flex gap-2 sm:gap-4">
        <input 
          type="text" 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Escribe tu pregunta aquí..." 
          className="flex-grow p-3 sm:p-4 bg-stone-100 border border-transparent rounded-full focus:ring-2 focus:ring-sky-500 focus:bg-white outline-none transition-all text-stone-700"
          disabled={isLoading}
        />
        <button 
          type="submit" 
          disabled={!input.trim() || isLoading}
          className="bg-rose-900 hover:bg-rose-800 text-white p-3 sm:p-4 rounded-full transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center shadow-md flex-shrink-0 hover:shadow-lg transform active:scale-95"
        >
          <Send size={20} />
        </button>
      </form>
    </div>
  );
};

export default function App() {
  const [activeSection, setActiveSection] = useState('inicio');
  
  // States for dynamic content
  const [events, setEvents] = useState(initialEvents);
  const [gallery, setGallery] = useState(initialGallery);
  
  // Modal states
  const [isEventModalOpen, setIsEventModalOpen] = useState(false);
  const [isPhotoModalOpen, setIsPhotoModalOpen] = useState(false);

  const CalendarSection = () => {
    const [currentDate, setCurrentDate] = useState(new Date());
    const [newEvent, setNewEvent] = useState({ title: '', date: '', type: 'actividad' });

    const getDaysInMonth = (date) => new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
    const getFirstDayOfMonth = (date) => new Date(date.getFullYear(), date.getMonth(), 1).getDay();

    const daysInMonth = getDaysInMonth(currentDate);
    const firstDay = getFirstDayOfMonth(currentDate);
    const startingDay = firstDay === 0 ? 6 : firstDay - 1; 

    const monthNames = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];

    const prevMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
    const nextMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));

    const handleAddEvent = (e) => {
      e.preventDefault();
      if (newEvent.title && newEvent.date) {
        setEvents([...events, { id: Date.now(), ...newEvent }]);
        setIsEventModalOpen(false);
        setNewEvent({ title: '', date: '', type: 'actividad' });
      }
    };

    const days = [];
    for (let i = 0; i < startingDay; i++) days.push(<div key={`empty-${i}`} className="p-2 border border-transparent"></div>);
    
    for (let d = 1; d <= daysInMonth; d++) {
      const dateString = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      const dayEvents = events.filter(e => e.date === dateString);
      
      const isToday = new Date().toISOString().split('T')[0] === dateString;

      days.push(
        <div key={d} className={`min-h-[80px] p-1 sm:p-2 border border-stone-200 rounded-lg bg-white relative transition-all hover:shadow-md ${isToday ? 'ring-2 ring-rose-900 bg-rose-50' : ''}`}>
          <span className={`text-xs sm:text-sm font-bold ${isToday ? 'text-rose-900' : 'text-stone-600'}`}>{d}</span>
          <div className="mt-1 flex flex-col gap-1">
            {dayEvents.map(evt => (
              <div 
                key={evt.id} 
                className={`text-[10px] sm:text-xs px-1.5 py-0.5 rounded-md truncate font-bold text-white shadow-sm ${
                  evt.type === 'cumpleaños' ? 'bg-sky-500' : 'bg-rose-900'
                }`}
                title={evt.title}
              >
                {evt.type === 'cumpleaños' && <Cake size={10} className="inline mr-1" />}
                {evt.title}
              </div>
            ))}
          </div>
        </div>
      );
    }

    return (
      <div className="bg-white p-4 sm:p-8 rounded-3xl shadow-xl border border-stone-100">
        <div className="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4">
          <div className="flex items-center space-x-4 bg-stone-100 p-2 rounded-full shadow-sm">
            <button onClick={prevMonth} className="p-2 hover:bg-white rounded-full text-stone-600 transition-colors"><ChevronLeft size={24}/></button>
            <h3 className="text-xl font-bold text-rose-900 min-w-[150px] text-center uppercase tracking-wide">
              {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
            </h3>
            <button onClick={nextMonth} className="p-2 hover:bg-white rounded-full text-stone-600 transition-colors"><ChevronRight size={24}/></button>
          </div>
          <button 
            onClick={() => setIsEventModalOpen(true)}
            className="flex items-center px-6 py-3 bg-sky-500 text-white rounded-full hover:bg-sky-600 transition-all shadow-md hover:shadow-lg font-bold"
          >
            <Plus size={20} className="mr-2" /> Añadir Fecha
          </button>
        </div>

        <div className="grid grid-cols-7 gap-1 sm:gap-4 mb-2">
          {['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'].map(day => (
            <div key={day} className="text-center font-bold text-stone-400 text-xs sm:text-sm uppercase tracking-wider">{day}</div>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-1 sm:gap-2 sm:gap-4">
          {days}
        </div>

        {/* Modal Añadir Evento */}
        <Modal isOpen={isEventModalOpen} onClose={() => setIsEventModalOpen(false)} title="Añadir al Calendario">
          <form onSubmit={handleAddEvent} className="space-y-4">
            <div>
              <label className="block text-sm font-bold text-stone-700 mb-1">Título del Evento / Nombre</label>
              <input 
                type="text" required
                value={newEvent.title}
                onChange={e => setNewEvent({...newEvent, title: e.target.value})}
                className="w-full p-3 border border-stone-300 rounded-xl focus:ring-2 focus:ring-sky-500 outline-none transition-all"
                placeholder="Ej: Campamento Zonal"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-stone-700 mb-1">Fecha</label>
              <input 
                type="date" required
                value={newEvent.date}
                onChange={e => setNewEvent({...newEvent, date: e.target.value})}
                className="w-full p-3 border border-stone-300 rounded-xl focus:ring-2 focus:ring-sky-500 outline-none transition-all"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-stone-700 mb-1">Tipo</label>
              <select 
                value={newEvent.type}
                onChange={e => setNewEvent({...newEvent, type: e.target.value})}
                className="w-full p-3 border border-stone-300 rounded-xl focus:ring-2 focus:ring-sky-500 outline-none transition-all font-medium"
              >
                <option value="actividad">🏕️ Actividad / Campamento</option>
                <option value="cumpleaños">🎂 Cumpleaños</option>
              </select>
            </div>
            <button type="submit" className="w-full py-3 bg-rose-900 text-white rounded-xl font-bold hover:bg-rose-800 transition-colors shadow-lg mt-6">
              Guardar Fecha
            </button>
          </form>
        </Modal>
      </div>
    );
  };

  const GallerySection = () => {
    const [selectedFolderId, setSelectedFolderId] = useState('general');
    const [newPhoto, setNewPhoto] = useState({ fileUrl: null, title: '', folderId: 'general' });
    const [newFolderName, setNewFolderName] = useState('');
    const [newFolderColor, setNewFolderColor] = useState('bg-blue-500');
    const [isNewFolderModalOpen, setIsNewFolderModalOpen] = useState(false);
    const [isPublishMenuOpen, setIsPublishMenuOpen] = useState(false);
    const [previewImage, setPreviewImage] = useState(null);
    const [moveTargetFolderId, setMoveTargetFolderId] = useState('general');

    const selectedFolder = gallery.find(folder => folder.id === selectedFolderId) || gallery[0];
    const totalPhotos = gallery.reduce((total, folder) => total + folder.items.length, 0);

    useEffect(() => {
      setNewPhoto(prev => ({ ...prev, folderId: selectedFolderId }));
    }, [selectedFolderId]);

    useEffect(() => {
      if (previewImage) {
        setMoveTargetFolderId(previewImage.folderId || selectedFolderId);
      }
    }, [previewImage, selectedFolderId]);

    const openPublishOption = (type) => {
      setIsPublishMenuOpen(false);
      if (type === 'folder') {
        setIsNewFolderModalOpen(true);
      } else {
        setIsPhotoModalOpen(true);
      }
    };

    const handlePhotoChange = (e) => {
      const file = e.target.files[0];
      if (file) {
        const url = URL.createObjectURL(file);
        setNewPhoto(prev => ({ ...prev, fileUrl: url }));
      }
    };

    const handleAddPhoto = (e) => {
      e.preventDefault();
      if (!newPhoto.fileUrl || !newPhoto.title.trim()) return;

      const targetFolderId = newPhoto.folderId || selectedFolderId;

      setGallery(prevGallery =>
        prevGallery.map(folder =>
          folder.id === targetFolderId
            ? {
                ...folder,
                items: [{ id: Date.now(), url: newPhoto.fileUrl, title: newPhoto.title.trim() }, ...folder.items]
              }
            : folder
        )
      );

      setSelectedFolderId(targetFolderId);
      setIsPhotoModalOpen(false);
      setNewPhoto({ fileUrl: null, title: '', folderId: targetFolderId });
    };

    const handleCreateFolder = (e) => {
      e.preventDefault();
      const cleanedName = newFolderName.trim();
      if (!cleanedName) return;

      const newFolder = {
        id: `folder-${Date.now()}`,
        name: cleanedName,
        color: newFolderColor,
        items: []
      };

      setGallery(prevGallery => [...prevGallery, newFolder]);
      setSelectedFolderId(newFolder.id);
      setIsNewFolderModalOpen(false);
      setNewFolderName('');
      setNewFolderColor('bg-blue-500');
    };

    const handleMovePhoto = () => {
      if (!previewImage || !moveTargetFolderId) return;

      if (previewImage.folderId === moveTargetFolderId) {
        setPreviewImage(null);
        return;
      }

      setGallery(prevGallery => {
        const updated = prevGallery.map(folder => {
          if (folder.id === previewImage.folderId) {
            return {
              ...folder,
              items: folder.items.filter(item => item.id !== previewImage.id)
            };
          }

          if (folder.id === moveTargetFolderId) {
            return {
              ...folder,
              items: [{ ...previewImage, id: Date.now() }, ...folder.items]
            };
          }

          return folder;
        });

        return updated;
      });

      setPreviewImage(null);
      setMoveTargetFolderId(selectedFolderId);
    };

    return (
      <div className="space-y-8">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-8">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] font-black text-sky-600">Mi unidad</p>
            <h3 className="text-3xl font-black text-rose-900 mt-2">Google Drive Scout</h3>
            <p className="text-stone-600 max-w-2xl text-lg mt-2">
              Organiza recuerdos del grupo por ramas, actividades y una galería general con estilo de Drive.
            </p>
          </div>

          <div className="relative">
            <button
              onClick={() => setIsPublishMenuOpen(!isPublishMenuOpen)}
              className="flex items-center px-6 py-3 bg-sky-500 text-white rounded-full hover:bg-sky-600 transition-all shadow-md font-bold whitespace-nowrap"
            >
              <Upload size={20} className="mr-2" /> Publicar <ChevronDown size={18} className="ml-2" />
            </button>

            {isPublishMenuOpen && (
              <div className="absolute right-0 mt-3 w-64 rounded-2xl border border-stone-200 bg-white shadow-[0_20px_40px_rgba(0,0,0,0.12)] overflow-hidden z-20">
                <button
                  type="button"
                  onClick={() => openPublishOption('photo')}
                  className="flex w-full items-center gap-3 px-4 py-3 text-left text-stone-700 hover:bg-sky-50 transition-colors border-b border-stone-100"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-100 text-sky-600">
                    <ImageIcon size={18} />
                  </div>
                  <div>
                    <p className="font-black text-stone-800">Publicar foto</p>
                    <p className="text-xs text-stone-500">Sube una imagen</p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => openPublishOption('folder')}
                  className="flex w-full items-center gap-3 px-4 py-3 text-left text-stone-700 hover:bg-rose-50 transition-colors"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-100 text-rose-600">
                    <FolderPlus size={18} />
                  </div>
                  <div>
                    <p className="font-black text-stone-800">Publicar carpeta</p>
                    <p className="text-xs text-stone-500">Crea una sección</p>
                  </div>
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="bg-white rounded-[28px] border border-stone-200 shadow-[0_20px_60px_rgba(0,0,0,0.05)] p-4 sm:p-6">
          <div className="flex items-center justify-between flex-wrap gap-4 border-b border-stone-200 pb-5 mb-6">
            <div className="flex items-center gap-3">
              <div className="bg-sky-100 rounded-2xl p-3 text-sky-600">
                <FolderOpen size={20} />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-stone-500 font-bold">Carpeta actual</p>
                <h3 className="text-xl font-black text-rose-900">{selectedFolder?.name}</h3>
              </div>
            </div>
            <div className="flex items-center gap-4 text-sm font-bold text-stone-600">
              <span className="bg-stone-100 rounded-full px-3 py-1.5">{gallery.length} carpetas</span>
              <span className="bg-stone-100 rounded-full px-3 py-1.5">{totalPhotos} fotos</span>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-5">
            {gallery.map(folder => (
              <button
                key={folder.id}
                onClick={() => setSelectedFolderId(folder.id)}
                className={`group relative rounded-3xl border-2 p-5 text-left transition-all duration-200 ${
                  selectedFolderId === folder.id
                    ? 'border-sky-400 bg-sky-50 shadow-lg'
                    : 'border-stone-200 bg-stone-50 hover:border-stone-300 hover:bg-white'
                }`}
              >
                <div className={`flex h-16 w-16 items-center justify-center rounded-2xl ${folder.color} text-white shadow-sm`}>
                  <Folder size={30} />
                </div>
                <div className="mt-5">
                  <p className="font-black text-stone-800 truncate text-lg">{folder.name}</p>
                  <p className="text-xs text-stone-500 mt-2 uppercase tracking-[0.18em] font-bold">{folder.items.length} archivos</p>
                </div>
              </button>
            ))}
          </div>

          <div className="mt-8 border-t border-stone-200 pt-6">
            <div className="mb-5 flex items-center justify-between">
              <h4 className="text-lg font-black text-rose-900">Archivos en {selectedFolder?.name}</h4>
              <span className="text-sm font-bold text-stone-500">{selectedFolder?.items.length || 0} archivos</span>
            </div>

            {selectedFolder?.items.length ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                {selectedFolder.items.map(item => (
                  <div key={item.id} className="group relative rounded-2xl overflow-hidden shadow-md bg-stone-100 border border-stone-200 cursor-pointer" onClick={() => setPreviewImage({ ...item, folderId: selectedFolder.id })}>
                    <div className="aspect-square overflow-hidden">
                      <img src={item.url} alt={item.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                    </div>
                    <div className="p-3">
                      <div className="flex items-center gap-2 text-stone-600 mb-2">
                        <FileImage size={16} className="text-sky-500" />
                        <span className="text-[11px] uppercase tracking-[0.18em] font-bold">Foto</span>
                      </div>
                      <h5 className="font-bold text-stone-800 truncate">{item.title}</h5>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="border-2 border-dashed border-stone-200 rounded-3xl bg-stone-50 p-10 text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-sky-100 text-sky-600">
                  <ImageIcon size={28} />
                </div>
                <h5 className="text-xl font-black text-rose-900">Esta carpeta está vacía</h5>
                <p className="mt-2 text-stone-500">Sube la primera foto para comenzar a guardar los recuerdos de esta rama.</p>
              </div>
            )}
          </div>
        </div>

        <Modal isOpen={isNewFolderModalOpen} onClose={() => { setIsNewFolderModalOpen(false); setNewFolderName(''); setNewFolderColor('bg-blue-500'); }} title="Publicar carpeta">
          <form onSubmit={handleCreateFolder} className="space-y-4">
            <div>
              <label className="block text-sm font-bold text-stone-700 mb-1">Nombre de la carpeta</label>
              <input
                type="text"
                required
                value={newFolderName}
                onChange={e => setNewFolderName(e.target.value)}
                className="w-full p-3 border border-stone-300 rounded-xl focus:ring-2 focus:ring-sky-500 outline-none transition-all"
                placeholder="Ej: Rovers, Actividades generales"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-stone-700 mb-1">Color</label>
              <div className="flex flex-wrap gap-2">
                {['bg-blue-500', 'bg-orange-500', 'bg-yellow-500', 'bg-green-500', 'bg-sky-500', 'bg-red-500', 'bg-violet-500', 'bg-rose-500'].map(color => (
                  <button
                    key={color}
                    type="button"
                    onClick={() => setNewFolderColor(color)}
                    className={`h-10 w-10 rounded-full border-4 ${color} ${newFolderColor === color ? 'border-stone-900' : 'border-white'} shadow-sm`}
                    aria-label={`Color ${color}`}
                  />
                ))}
              </div>
            </div>
            <button type="submit" className="w-full py-3 bg-rose-900 text-white rounded-xl font-bold hover:bg-rose-800 transition-colors shadow-lg mt-6">
              Crear carpeta
            </button>
          </form>
        </Modal>

        <Modal isOpen={isPhotoModalOpen} onClose={() => { setIsPhotoModalOpen(false); setNewPhoto({ fileUrl: null, title: '', folderId: selectedFolderId }); }} title="Publicar foto">
          <form onSubmit={handleAddPhoto} className="space-y-4">
            <div>
              <label className="block text-sm font-bold text-stone-700 mb-1">Carpeta de destino</label>
              <select
                value={newPhoto.folderId}
                onChange={e => setNewPhoto(prev => ({ ...prev, folderId: e.target.value }))}
                className="w-full p-3 border border-stone-300 rounded-xl focus:ring-2 focus:ring-sky-500 outline-none transition-all font-medium"
              >
                {gallery.map(folder => (
                  <option key={folder.id} value={folder.id}>{folder.name}</option>
                ))}
              </select>
            </div>
            <div className="border-2 border-dashed border-stone-300 rounded-2xl p-6 text-center hover:bg-stone-50 transition-colors cursor-pointer relative bg-stone-50">
              <input
                type="file"
                accept="image/*"
                onChange={handlePhotoChange}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                required={!newPhoto.fileUrl}
              />
              {newPhoto.fileUrl ? (
                <div className="relative h-40 w-full rounded-xl overflow-hidden shadow-inner">
                  <img src={newPhoto.fileUrl} alt="Preview" className="w-full h-full object-cover" />
                </div>
              ) : (
                <div className="flex flex-col items-center text-stone-500">
                  <ImageIcon size={48} className="mb-2 text-sky-400" />
                  <p className="font-bold text-stone-700">Haz clic o arrastra una imagen aquí</p>
                  <p className="text-xs mt-1">PNG, JPG, GIF hasta 10MB</p>
                </div>
              )}
            </div>
            <div>
              <label className="block text-sm font-bold text-stone-700 mb-1">Descripción de la foto</label>
              <input
                type="text"
                required
                value={newPhoto.title}
                onChange={e => setNewPhoto(prev => ({ ...prev, title: e.target.value }))}
                className="w-full p-3 border border-stone-300 rounded-xl focus:ring-2 focus:ring-sky-500 outline-none transition-all"
                placeholder="Ej: Caminata en las sierras, Unidad Scout"
              />
            </div>
            <button type="submit" className="w-full py-3 bg-rose-900 text-white rounded-xl font-bold hover:bg-rose-800 transition-colors shadow-lg mt-6">
              Subir a la carpeta
            </button>
          </form>
        </Modal>

        <Modal isOpen={Boolean(previewImage)} onClose={() => setPreviewImage(null)} title={previewImage?.title || 'Vista previa'}>
          {previewImage && (
            <div className="space-y-4">
              <div className="overflow-hidden rounded-2xl border border-stone-200 bg-stone-100">
                <img src={previewImage.url} alt={previewImage.title} className="w-full h-80 object-cover" />
              </div>

              <div>
                <label className="block text-sm font-bold text-stone-700 mb-1">Mover a otra carpeta</label>
                <select
                  value={moveTargetFolderId}
                  onChange={e => setMoveTargetFolderId(e.target.value)}
                  className="w-full p-3 border border-stone-300 rounded-xl focus:ring-2 focus:ring-sky-500 outline-none transition-all font-medium"
                >
                  {gallery.map(folder => (
                    <option key={folder.id} value={folder.id}>{folder.name}</option>
                  ))}
                </select>
              </div>

              <button
                type="button"
                onClick={handleMovePhoto}
                className="w-full py-3 bg-sky-500 text-white rounded-xl font-bold hover:bg-sky-600 transition-colors shadow-lg"
              >
                Mover foto
              </button>
            </div>
          )}
        </Modal>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-stone-50 font-sans text-stone-900 pt-16 flex flex-col selection:bg-rose-900 selection:text-white">
      <Navbar activeSection={activeSection} setActiveSection={setActiveSection} />

      <main className="flex-grow flex flex-col">
        {/* Inicio Pestaña */}
        {activeSection === 'inicio' && (
          <section id="inicio" className="relative flex-grow flex items-center justify-center min-h-[calc(100vh-4rem)]">
            <div className="absolute inset-0 overflow-hidden">
              <div className="absolute inset-0 bg-rose-950/70 z-10 mix-blend-multiply"></div>
              <img 
                src="https://images.unsplash.com/photo-1445308394109-4ec2920981b1?auto=format&fit=crop&q=80&w=2000" 
                alt="Scout Camp Forest background" 
                className="w-full h-full object-cover brightness-[0.7]"
              />
            </div>
            <div className="relative z-20 text-center px-4 max-w-4xl mx-auto flex flex-col items-center py-12">
              <div className="relative mb-8 group">
                <div className="absolute inset-0 bg-sky-400 rounded-full blur-xl opacity-40 group-hover:opacity-70 transition-opacity duration-500"></div>
                <img src="Logo.jpg" alt="Logo Grupo Scout" className="relative w-40 h-40 md:w-56 md:h-56 rounded-full shadow-2xl border-4 border-white object-cover transform transition-transform duration-500 hover:scale-105" />
              </div>
              <h1 className="text-5xl md:text-8xl font-black text-white mb-6 drop-shadow-2xl tracking-tighter">
                Siempre <span className="text-sky-400 inline-block">Listos</span>
              </h1>
              <div className="w-24 h-2 bg-sky-500 mx-auto mb-8 rounded-full"></div>
              <p className="text-xl md:text-2xl text-rose-50 mb-10 font-medium drop-shadow-lg max-w-3xl leading-relaxed">
                Educando jóvenes a través del escultismo para construir un mundo mejor, en contacto con la naturaleza y la comunidad.
              </p>
              <button 
                onClick={() => setActiveSection('nosotros')}
                className="px-8 py-4 bg-white text-rose-900 hover:bg-sky-50 hover:text-rose-800 rounded-full font-black text-lg transition-all transform hover:scale-105 shadow-[0_10px_20px_rgba(0,0,0,0.3)] flex items-center gap-2 border-2 border-white"
              >
                Conócenos <ChevronRight size={24} />
              </button>
            </div>
          </section>
        )}

        {/* Nosotros Pestaña */}
        {activeSection === 'nosotros' && (
          <section id="nosotros" className="py-12 md:py-24 px-4 bg-white flex-grow">
            <div className="max-w-5xl mx-auto text-center">
              <h2 className="text-4xl md:text-5xl font-black mb-6 text-rose-900 inline-flex items-center gap-4">
                <Heart className="text-sky-500 w-10 h-10" /> Sobre Nuestro Grupo
              </h2>
              <div className="w-24 h-1.5 bg-sky-500 mx-auto mb-10 rounded-full"></div>
              <p className="text-xl text-stone-600 mb-8 leading-relaxed font-medium bg-stone-50 p-8 rounded-3xl border border-stone-100 shadow-sm">
                Somos una familia scout comprometida con el desarrollo integral de niños y jóvenes. 
                A través de actividades al aire libre, el trabajo en equipo y el servicio a los demás, 
                buscamos dejar el mundo en mejores condiciones de cómo lo encontramos, guiados por la Ley y la Promesa Scout.
              </p>
              <div className="grid md:grid-cols-3 gap-8 mt-16 text-left">
                <div className="bg-stone-50 p-8 rounded-3xl shadow-sm border border-stone-200 hover:border-rose-300 transition-colors group">
                  <div className="bg-rose-100 w-20 h-20 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-rose-900 group-hover:text-white transition-colors text-rose-900">
                    <Tent className="w-10 h-10" />
                  </div>
                  <h3 className="text-2xl font-black mb-3 text-rose-900">Naturaleza</h3>
                  <p className="text-stone-600 font-medium">Aprendemos a amar y cuidar el medio ambiente a través de campamentos y excursiones.</p>
                </div>
                <div className="bg-stone-50 p-8 rounded-3xl shadow-sm border border-stone-200 hover:border-sky-300 transition-colors group">
                  <div className="bg-sky-100 w-20 h-20 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-sky-500 group-hover:text-white transition-colors text-sky-600">
                    <Users className="w-10 h-10" />
                  </div>
                  <h3 className="text-2xl font-black mb-3 text-rose-900">Equipo</h3>
                  <p className="text-stone-600 font-medium">El sistema de pequeños grupos nos enseña a colaborar, liderar y respetar a nuestros compañeros.</p>
                </div>
                <div className="bg-stone-50 p-8 rounded-3xl shadow-sm border border-stone-200 hover:border-rose-300 transition-colors group">
                  <div className="bg-rose-100 w-20 h-20 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-rose-900 group-hover:text-white transition-colors text-rose-900">
                    <Heart className="w-10 h-10" />
                  </div>
                  <h3 className="text-2xl font-black mb-3 text-rose-900">Servicio</h3>
                  <p className="text-stone-600 font-medium">Fomentamos la empatía y la ayuda desinteresada hacia quienes más lo necesitan.</p>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Ramas Pestaña */}
        {activeSection === 'ramas' && (
          <section id="ramas" className="py-12 md:py-24 px-4 bg-stone-50 flex-grow">
            <div className="max-w-7xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-black mb-6 text-rose-900">Nuestras Ramas</h2>
                <div className="w-24 h-1.5 bg-sky-500 mx-auto mb-6 rounded-full"></div>
                <p className="text-lg text-stone-600 font-medium max-w-2xl mx-auto">
                  El grupo se divide por edades para adaptar el método educativo a las necesidades y características de cada etapa de crecimiento.
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {ramasData.map((rama) => (
                  <div 
                    key={rama.id} 
                    className={`flex flex-col h-full rounded-3xl overflow-hidden border-2 ${rama.colorBorder} transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(0,0,0,0.1)] bg-white`}
                  >
                    <div className={`${rama.colorBg} p-8 flex flex-col items-center justify-center text-center relative overflow-hidden border-b-4 border-black/10`}>
                      <div className="absolute opacity-20 -right-4 -top-4 scale-150 rotate-12">
                         {rama.icon}
                      </div>
                      <div className="bg-white p-5 rounded-full shadow-lg mb-4 z-10 transform transition-transform hover:scale-110">
                        {rama.icon}
                      </div>
                      <h3 className="text-3xl font-black text-white tracking-wider z-10 uppercase drop-shadow-md">{rama.name}</h3>
                    </div>
                    <div className="p-8 flex flex-col flex-grow bg-white">
                      <span className={`inline-block px-5 py-2 rounded-full text-sm font-black tracking-wide ${rama.colorLight} ${rama.colorText} mb-6 self-start shadow-sm border border-black/5`}>
                        {rama.age}
                      </span>
                      <p className="text-stone-700 leading-relaxed text-lg flex-grow font-medium">
                        {rama.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Calendario Pestaña */}
        {activeSection === 'calendario' && (
          <section id="calendario" className="py-12 md:py-24 px-4 bg-white flex-grow">
            <div className="max-w-5xl mx-auto">
              <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                  <h2 className="text-4xl md:text-5xl font-black mb-4 text-rose-900 inline-flex items-center gap-4">
                    <CalendarIcon className="text-sky-500 w-10 h-10" /> Cronograma
                  </h2>
                  <div className="w-24 h-1.5 bg-sky-500 mb-6 rounded-full"></div>
                  <p className="text-lg text-stone-600 font-medium">Mantente al tanto de nuestras próximas actividades y los cumpleaños del grupo.</p>
                </div>
                <div className="flex gap-4 text-sm font-bold bg-stone-50 p-4 rounded-2xl shadow-sm border border-stone-200">
                  <div className="flex items-center gap-2"><div className="w-4 h-4 rounded-md bg-rose-900"></div> Actividades</div>
                  <div className="flex items-center gap-2"><div className="w-4 h-4 rounded-md bg-sky-500"></div> Cumpleaños</div>
                </div>
              </div>
              
              <CalendarSection />
            </div>
          </section>
        )}

        {/* Galería Pestaña */}
        {activeSection === 'galeria' && (
          <section id="galeria" className="py-12 md:py-24 px-4 bg-stone-50 flex-grow">
            <div className="max-w-7xl mx-auto">
              <div className="mb-12">
                <h2 className="text-4xl md:text-5xl font-black mb-4 text-rose-900 inline-flex items-center gap-4">
                  <ImageIcon className="text-sky-500 w-10 h-10" /> Galería
                </h2>
                <div className="w-24 h-1.5 bg-sky-500 mb-6 rounded-full"></div>
              </div>
              
              <GallerySection />
            </div>
          </section>
        )}

        {/* Asistente AI Pestaña */}
        {activeSection === 'asistente' && (
          <section id="asistente" className="py-12 md:py-24 px-4 bg-stone-100 flex-grow relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-64 bg-rose-900 skew-y-3 origin-top-left -z-10"></div>
            <div className="max-w-5xl mx-auto">
              <div className="text-center mb-10">
                <h2 className="text-4xl md:text-5xl font-black mb-4 text-white inline-flex items-center gap-4 justify-center">
                  <Sparkles className="text-sky-400 w-10 h-10" /> Asistente Scout
                </h2>
                <div className="w-24 h-1.5 bg-sky-400 mx-auto mb-6 rounded-full"></div>
                <p className="text-lg text-rose-100 font-medium max-w-2xl mx-auto drop-shadow-md">
                  ¿Necesitas ideas para la próxima reunión o tienes dudas sobre cabuyería? Pregúntale a nuestro Jefe Scout Virtual.
                </p>
              </div>
              
              <AsistenteSection />
            </div>
          </section>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-rose-950 text-rose-100 py-16 px-4 border-t-8 border-sky-500 mt-auto">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <div className="flex items-center space-x-4 mb-6">
              <img src="Logo.jpg" alt="Logo Grupo Scout" className="h-16 w-16 rounded-full border-2 border-sky-500 bg-white object-cover" />
              <span className="font-black text-2xl text-white tracking-widest">GRUPO SCOUT</span>
            </div>
            <p className="mb-4 font-medium leading-relaxed text-rose-200">Construyendo un mundo mejor a través de la educación de los jóvenes.</p>
          </div>
          <div>
            <h4 className="text-white font-black text-xl mb-6 flex items-center gap-2"><Map size={20} className="text-sky-500"/> Contacto</h4>
            <div className="space-y-3 font-medium text-rose-200">
              <p className="flex items-start gap-2">📍 <span>Sede: Parque Principal, Ciudad</span></p>
              <p className="flex items-start gap-2">🕒 <span>Sábados de 15:00 a 18:00 hs</span></p>
              <p className="flex items-start gap-2">✉️ <span>info@gruposcout.ejemplo.com</span></p>
            </div>
          </div>
          <div>
            <h4 className="text-white font-black text-xl mb-6 flex items-center gap-2"><Flag size={20} className="text-sky-500"/> Lemas</h4>
            <ul className="space-y-3 text-rose-200 font-medium">
              <li className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-orange-500"></div> <span className="text-white font-bold w-24">Castores:</span> Compartir</li>
              <li className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-yellow-500"></div> <span className="text-white font-bold w-24">Manada:</span> Siempre Mejor</li>
              <li className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-green-500"></div> <span className="text-white font-bold w-24">Unidad:</span> Siempre Listos</li>
              <li className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-sky-500"></div> <span className="text-white font-bold w-24">Caminantes:</span> Siempre Adelante</li>
              <li className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-red-500"></div> <span className="text-white font-bold w-24">Rovers:</span> Servir</li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-rose-900/50 text-center text-sm font-bold text-rose-400">
          <p>© {new Date().getFullYear()} Grupo Scout. Todos los derechos reservados. Creado con ❤️ para el escultismo.</p>
        </div>
      </footer>
    </div>
  );
}