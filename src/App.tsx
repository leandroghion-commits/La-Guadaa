/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu as MenuIcon, 
  X, 
  MapPin, 
  Phone, 
  Clock, 
  MessageCircle, 
  Instagram, 
  Facebook, 
  ChevronRight,
  ChevronDown
} from 'lucide-react';

// --- Types ---
interface MenuItem {
  name: string;
  description: string;
  price: string;
}

interface MenuCategory {
  id: string;
  title: string;
  items: MenuItem[];
}

// --- Data ---
const MENU_DATA: MenuCategory[] = [
  {
    id: 'entradas',
    title: 'Entradas',
    items: [
      { name: 'Empanadas Catamarqueñas', description: 'Tradicionales de carne cortada a cuchillo, papa y verdeo. Fritas o al horno.', price: '$4.500' },
      { name: 'Quesillo Artesanal', description: 'Quesillo de cabra con dulce de cayote artesanal y nueces del Valle de Ambato.', price: '$3.800' },
      { name: 'Tabla Regional', description: 'Selección de fiambres del campo, salame calchaquí y variedad de quesos rústicos.', price: '$7.200' },
      { name: 'Bruschettas del Monte', description: 'Pan de campo tostado con escabeche de vizcacha y brotes orgánicos.', price: '$5.500' },
      { name: 'Humita en Chala', description: 'Crema de choclo fresco con albahaca y queso fundido, cocido al vapor en su chala.', price: '$4.200' },
      { name: 'Provoleta Ambato', description: 'Queso provolone fundido con tomates secos, orégano de los cerros y aceite de oliva.', price: '$6.800' },
      { name: 'Carpaccio de Llama', description: 'Finas láminas de lomo de llama marinadas en cítricos y pimienta de aguaribay.', price: '$8.500' },
      { name: 'Matambrito del Valle', description: 'Pequeñas tiras de matambre de cerdo tiernizado con emulsión de limón.', price: '$6.200' },
      { name: 'Mix de Achuras', description: 'Mollejas crocantes, chinchulines trenzados y riñoncitos al jerez.', price: '$9.000' },
    ]
  },
  {
    id: 'carnes',
    title: 'Carnes y Principales',
    items: [
      { name: 'Cabrito al Barro', description: 'Cocido a fuego lento durante 6 horas, acompañado de papas rústicas al romero.', price: '$14.500' },
      { name: 'Bife La Guada', description: '400g de bife de chorizo madurado con manteca de hierbas y vegetales grillados.', price: '$15.200' },
      { name: 'Cerdo a la Algarroba', description: 'Ribs de cerdo laqueadas con reducción de algarroba y puré a la crema.', price: '$12.800' },
      { name: 'Ojo de Bife Premium', description: 'Corte central del bife ancho con costra de pimienta y gratén de papas.', price: '$16.500' },
      { name: 'Cordero de la Puna', description: 'Paleta de cordero braseada con vino torrontés y vegetales de estación.', price: '$13.900' },
      { name: 'Costillar Ahumado', description: 'Costillar de novillo ahumado con leña de piquillín, servido con ensalada criolla.', price: '$17.200' },
      { name: 'Trucha del Dique', description: 'Filete de trucha asalmonada a la plancha con manteca noisette y almendras.', price: '$12.500' },
      { name: 'Milanesa Gigante', description: 'De nalga premium, doble rebozado, con lluvia de parmesano y papas fritas.', price: '$10.500' },
      { name: 'Carbonada Criolla', description: 'Guiso tradicional servido en zapallo, con duraznos asados y carne de ternera.', price: '$9.800' },
    ]
  },
  {
    id: 'pastas',
    title: 'Pastas y Veganas',
    items: [
      { name: 'Sorrentinos de Calabaza', description: 'Rellenos de calabaza asada y amaretto con crema de salvia fresca.', price: '$9.800' },
      { name: 'Risotto de Hongos', description: 'Arroz arbóreo con hongos del Ambato, parmesano y aceite de trufa blanca.', price: '$11.500' },
      { name: 'Lasaña Vegetal', description: 'Capas de berenjena, espinaca y ricota con coulis de tomate natural.', price: '$9.200' },
      { name: 'Tagliatelle al Huevo', description: 'Pasta larga artesanal con ragú de cordero y ralladura de limón.', price: '$10.200' },
      { name: 'Ravioletti de Espinaca', description: 'Rellenos de espinaca orgánica y nuez, con salsa de cuatro quesos.', price: '$9.500' },
      { name: 'Gnocchi de Papa', description: 'Hechos a mano, servidos con pomodoro italiano y albahaca fresca.', price: '$8.800' },
      { name: 'Quinoa Bowl Valle', description: 'Quinoa real con vegetales asados, palta, frutos secos y vinagreta cítrica.', price: '$7.500' },
      { name: 'Malfatti de Ricota', description: 'Bocaditos de ricota y espinaca gratinados con salsa rosa.', price: '$9.200' },
      { name: 'Curry del Monte', description: 'Vegetales regionales salteados con leche de coco y especias andinas.', price: '$8.500' },
    ]
  },
  {
    id: 'postres',
    title: 'Postres',
    items: [
      { name: 'Flan de la Casa', description: 'Con abundante dulce de leche catamarqueño y crema montada.', price: '$3.200' },
      { name: 'Mousse de Algarroba', description: 'Suave mousse de frutos del monte con ganache de chocolate 70% cacao.', price: '$3.500' },
      { name: 'Ambrosía Tacita', description: 'Postre tradicional regional a base de yemas y almíbar cítrico.', price: '$3.400' },
      { name: 'Torre de Panqueques', description: 'Panqueques de dulce de leche con hilos de chocolate y nueces.', price: '$3.800' },
      { name: 'Frutos del Valle', description: 'Higos en almíbar, cascos de zapallo y membrillos con queso sardo.', price: '$3.600' },
      { name: 'Crumble de Manzana', description: 'Tarta tibia de manzanas verdes con bocha de helado de crema americana.', price: '$3.900' },
      { name: 'Volcán de Chocolate', description: 'Corazón fundido de chocolate amargo con coulis de frutos rojos.', price: '$4.200' },
      { name: 'Trifles de Limón', description: 'Crema de limón, merengue italiano y base de galletas rústicas.', price: '$3.500' },
      { name: 'Degustación Dulce', description: 'Mini porciones de flan, mousse y ambrosía para compartir.', price: '$5.500' },
    ]
  }
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState(MENU_DATA[0].id);
  const [scrolled, setScrolled] = useState(false);

  // Handle header transparency
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setIsMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-primary-white selection:bg-accent-gold/30 selection:text-primary-black">
      {/* Navigation */}
      <nav 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
          scrolled ? 'bg-primary-white py-3 border-accent-gold/20' : 'bg-primary-white/80 backdrop-blur-md py-4 border-transparent'
        }`}
      >
        <div className="container mx-auto px-6 md:px-10 flex justify-between items-center">
          <button 
            onClick={() => scrollTo('hero')}
            className="flex items-center space-x-3 group"
          >
            <div className="w-10 h-10 bg-accent-gold rounded-full flex items-center justify-center text-white font-serif text-xl font-bold group-hover:scale-110 transition-transform">
              G
            </div>
            <span className="text-2xl font-serif font-bold tracking-tight text-primary-black">
              La Guada
            </span>
          </button>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8 text-[10px] font-bold uppercase tracking-[0.2em]">
            {['Nosotros', 'Menú', 'Contacto'].map((item) => (
              <button
                key={item}
                onClick={() => scrollTo(item.toLowerCase().replace('ú', 'u'))}
                className="hover:text-accent-gold transition-colors"
              >
                {item}
              </button>
            ))}
            <button 
              onClick={() => scrollTo('contacto')}
              className="bg-primary-black text-white px-8 py-3 rounded-full hover:bg-accent-gold transition-colors"
            >
              Reservar
            </button>
          </div>

          {/* Mobile Toggle */}
          <button className="md:hidden text-primary-black" onClick={toggleMenu}>
            {isMenuOpen ? <X size={28} /> : <MenuIcon size={28} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-primary-white pt-24 px-6 md:hidden"
          >
            <div className="flex flex-col space-y-8 text-center uppercase tracking-[0.2em] font-bold text-xs">
              {['Nosotros', 'Menú', 'Contacto'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollTo(item.toLowerCase().replace('ú', 'u'))}
                  className="py-4 border-b border-primary-light"
                >
                  {item}
                </button>
              ))}
              <div className="pt-8">
                <button 
                  onClick={() => scrollTo('contacto')}
                  className="w-full bg-primary-black text-primary-white py-4 rounded-xl"
                >
                  Reservar Ahora
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section id="hero" className="relative h-screen flex items-center bg-primary-white pt-20">
        <div className="container mx-auto px-6 md:px-10 lg:grid lg:grid-cols-12 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7"
          >
            <p className="text-accent-gold font-bold text-[10px] tracking-[0.3em] uppercase mb-6">Restaurante Argentino</p>
            <h1 className="text-5xl md:text-8xl font-serif text-primary-black leading-[1.1] mb-8">
              El alma de <span className="italic block mt-2 text-accent-gold">Catamarca</span>
            </h1>
            <p className="max-w-xl text-lg md:text-xl text-primary-dark mb-10 font-light leading-relaxed">
              Tradición familiar y fuegos lentos en el corazón de San Fernando. Redescubrí los sabores de nuestra tierra en un ambiente moderno y acogedor.
            </p>
            <div className="flex space-x-4">
              <button 
                onClick={() => scrollTo('menu')}
                className="px-10 py-4 bg-primary-black text-white text-[10px] font-bold uppercase tracking-[0.2em] rounded-full hover:bg-accent-gold transition-all"
              >
                Ver Menú
              </button>
              <button 
                onClick={() => scrollTo('contacto')}
                className="px-10 py-4 border border-accent-gold text-primary-black text-[10px] font-bold uppercase tracking-[0.2em] rounded-full hover:bg-primary-light transition-all"
              >
                Reservar
              </button>
            </div>
          </motion.div>
          
          <div className="hidden lg:block lg:col-span-5">
            <div className="relative aspect-[3/4] bg-primary-light rounded-[80px] overflow-hidden shadow-2xl">
               <div className="absolute inset-0 bg-gradient-to-br from-accent-gold/10 to-transparent"></div>
               <div className="absolute inset-0 flex items-center justify-center text-9xl">🏔️</div>
               <div className="absolute bottom-10 left-10 text-primary-black/20 font-serif italic text-4xl rotate-90 origin-left">EST. 1994</div>
            </div>
          </div>
        </div>
        
        {/* Simple scroll indicator */}
        <div className="absolute bottom-10 left-10 flex items-center space-x-4">
          <div className="w-[1px] h-12 bg-primary-black/20 rounded-full"></div>
          <p className="text-[10px] uppercase tracking-widest font-bold text-primary-black/30 rotate-180 [writing-mode:vertical-lr]">Scroll</p>
        </div>
      </section>

      {/* Nosotros Section */}
      <section id="nosotros" className="py-24 bg-primary-light md:rounded-[40px] md:mx-10 my-12">
        <div className="container mx-auto px-6 md:px-10">
          <div className="max-w-3xl">
            <h3 className="font-serif text-4xl md:text-5xl italic mb-8 border-b border-accent-gold/30 pb-6 uppercase tracking-tight">Nuestra Historia</h3>
            <div className="grid md:grid-cols-2 gap-12">
              <p className="text-lg text-primary-dark leading-relaxed font-light">
                La Guada nació como un sueño familiar hace tres décadas bajo la sombra de los alpatacos en San Fernando. Hoy combinamos recetas ancestrales con técnicas contemporáneas para honrar la rica cocina catamarqueña.
              </p>
              <p className="text-lg text-primary-dark leading-relaxed font-light">
                Cada plato es un homenaje a los productores del Valle de Ambato y las Sierras Pampeanas, trayendo los sabores del monte directamente a su mesa con la calidez que nos caracteriza.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Menú Section */}
      <section id="menu" className="py-24 bg-primary-white">
        <div className="container mx-auto px-6 md:px-10">
          {/* Menu Tabs */}
          <div className="mb-16">
            <div className="flex space-x-4 border-b border-grey-border overflow-x-auto pb-4 no-scrollbar">
              {MENU_DATA.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`text-[10px] font-bold uppercase tracking-[0.2em] px-6 py-2 rounded-full transition-all whitespace-nowrap ${
                    activeCategory === cat.id 
                      ? 'bg-primary-black text-white' 
                      : 'bg-primary-light text-grey-label hover:text-primary-black'
                  }`}
                >
                  {cat.title}
                </button>
              ))}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="grid gap-10 md:grid-cols-1"
            >
              {MENU_DATA.find(c => c.id === activeCategory)?.items.map((item, idx) => (
                <div key={idx} className="flex justify-between items-start border-b border-primary-light pb-8 group">
                  <div className="max-w-2xl">
                    <h4 className="font-serif text-2xl text-primary-black mb-2 group-hover:text-accent-gold transition-colors">{item.name}</h4>
                    <p className="text-sm text-grey-muted italic font-light">{item.description}</p>
                  </div>
                  <span className="font-bold text-accent-gold text-xl ml-4">{item.price}</span>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Contacto y Horarios Section */}
      <section id="contacto" className="py-24 bg-primary-light md:rounded-[40px] md:mx-10 my-12 mb-20 overflow-hidden">
        <div className="container mx-auto px-6 md:px-10">
          <div className="grid lg:grid-cols-2 gap-12 bg-white p-8 md:p-16 border-t-8 border-accent-gold shadow-2xl rounded-[32px] overflow-hidden">
            <div>
              <h5 className="text-[10px] uppercase tracking-[0.3em] font-bold text-grey-label mb-10">Información de Contacto</h5>
              <div className="space-y-8">
                <div>
                  <p className="text-primary-black font-serif text-xl mb-4 flex items-center">
                    <MapPin size={20} className="mr-4 text-accent-gold" />
                    Ubicación
                  </p>
                  <p className="text-primary-dark font-light ml-9">
                    Calle República 458, San Fernando del Valle de Catamarca
                  </p>
                </div>
                <div>
                  <p className="text-primary-black font-serif text-xl mb-4 flex items-center">
                    <Phone size={20} className="mr-4 text-accent-gold" />
                    Reservas
                  </p>
                  <p className="text-primary-dark font-light ml-9">
                    +54 383 4123456
                  </p>
                  <a 
                    href="https://wa.me/543834123456" 
                    className="text-xs text-accent-gold font-bold mt-4 inline-flex items-center ml-9 hover:underline"
                  >
                    <MessageCircle size={14} className="mr-2" />
                    Enviar WhatsApp
                  </a>
                </div>
              </div>
            </div>
            
            <div className="lg:border-l lg:border-primary-light lg:pl-12">
              <h5 className="text-[10px] uppercase tracking-[0.3em] font-bold text-grey-label mb-10">Horarios de Atención</h5>
              <div className="space-y-6">
                <div className="flex justify-between items-center border-b border-primary-light pb-4">
                  <span className="font-medium">Martes - Sábado</span>
                  <span className="text-primary-dark font-light">12:00 – 15:00 / 20:00 – 00:00</span>
                </div>
                <div className="flex justify-between items-center border-b border-primary-light pb-4">
                  <span className="font-medium">Domingos</span>
                  <span className="text-primary-dark font-light">12:00 – 16:30</span>
                </div>
                <div className="flex space-x-6 mt-8">
                   <a href="#" className="w-10 h-10 rounded-full bg-primary-light flex items-center justify-center text-primary-black/40 hover:bg-accent-gold hover:text-white transition-all"><Instagram size={18} /></a>
                   <a href="#" className="w-10 h-10 rounded-full bg-primary-light flex items-center justify-center text-primary-black/40 hover:bg-accent-gold hover:text-white transition-all"><Facebook size={18} /></a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Branding */}
      <footer className="bg-primary-black py-4 px-6 md:px-10 text-[10px] uppercase tracking-[0.2em] text-grey-muted">
        <div className="container mx-auto flex flex-col md:flex-row justify-between items-center text-center md:text-left gap-4">
          <span>© 2026 Restaurante La Guada • San Fernando del Valle</span>
          <span className="text-accent-gold">Catamarca, Argentina</span>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a 
        href="https://wa.me/543834123456" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-lg hover:scale-110 transition-transform active:scale-95 flex items-center justify-center"
        aria-label="WhatsApp"
      >
        <MessageCircle size={28} />
      </a>
    </div>
  );
}
