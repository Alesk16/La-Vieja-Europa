/**
 * La Vieja Europa — Lógica Interactiva Principal
 * Quito, Ecuador • Desde 1967
 */

'use strict';

/**
 * Configuración centralizada (Sección 5: Variables de Referencia)
 * Actualiza estos valores para ajustar contacto, ubicación y documentos.
 */
const RESTAURANT_CONFIG = {
  // Contacto de Reservas (Person)
  contactoReservas: 'Equipo de Recepción — La Vieja Europa',
  // Teléfono WhatsApp oficial (solo dígitos con código de país, ej. 593999999999)
  telefonoWhatsApp: '593981276493',
  telefonoWhatsAppDisplay: '+593 98 127 6493',
  telefonoFijo: '+593 2 222 6153',
  // Dirección Física (Place)
  direccionFisica: 'Av. Isabel la Católica N26-03 y Julio Zaldumbide, La Floresta, Quito',
  // Menú PDF Adjunto (File)
  menuPdfUrl: 'assets/MENU-LVE-2.0.pdf',
  // Horarios
  horarios: {
    lunes: '12:30 – 15:45',
    martesSabadoAlmuerzo: '12:30 – 15:45',
    martesSabadoCena: '18:45 – 22:15',
    domingo: '12:30 – 16:30'
  }
};

/**
 * Datos reales de La Carta Digital Interactiva (MENU-LVE-2.0.pdf)
 * Todos los precios están en USD e incluyen IVA.
 */
const MENU_CATEGORIES = [
  { id: 'platos-insignia', label: 'Platos Insignia' },
  { id: 'entradas-ensaladas', label: 'Entradas y Ensaladas' },
  { id: 'zuppa', label: 'Zuppa' },
  { id: 'pizzas', label: 'Pizzas' },
  { id: 'pastas-risottos', label: 'Pastas y Risottos' },
  { id: 'sugerencias-chef', label: 'Sugerencias del Chef' },
  { id: 'postres-bebidas', label: 'Postres y Bebidas' }
];

const MENU_ITEMS = [
  // Entradas
  {
    category: 'entradas-ensaladas',
    categoryLabel: 'Entradas',
    name: 'Burrata al Pesto (lleva prosciutto)',
    ingredients: 'Queso burrata cremoso con salsa pesto, higos, tomates cherry y prosciutto.',
    badge: 'Antipasto',
    heritage: false,
    price: '$12.00'
  },
  {
    category: 'entradas-ensaladas',
    categoryLabel: 'Entradas',
    name: 'Mejillones a la marinera',
    ingredients: 'Mejillones frescos preparados en nuestra tradicional salsa marinera de la casa.',
    badge: 'Signature Dish',
    heritage: true,
    featured: true,
    image: 'assets/images/plato-mejillones.jpg',
    price: '$13.50'
  },
  {
    category: 'entradas-ensaladas',
    categoryLabel: 'Entradas',
    name: 'Mejillones al vino blanco',
    ingredients: 'Mejillones al estilo romano salteados en reducción aromática de vino blanco.',
    badge: 'Estilo Romano',
    heritage: false,
    price: '$13.50'
  },
  {
    category: 'entradas-ensaladas',
    categoryLabel: 'Entradas',
    name: 'Carpaccio de Salmón',
    ingredients: 'Muy delicado carpaccio de salmón con queso parmesano, rúcula y alcaparras.',
    badge: 'Entrada Clásica',
    heritage: false,
    price: '$13.00'
  },
  {
    category: 'entradas-ensaladas',
    categoryLabel: 'Entradas',
    name: 'Carpaccio de Lomo',
    ingredients: 'Muy delicado carpaccio de lomo fino con queso parmesano, rúcula y alcaparras.',
    badge: 'Entrada Clásica',
    heritage: false,
    price: '$12.00'
  },
  {
    category: 'entradas-ensaladas',
    categoryLabel: 'Entradas',
    name: 'Calamaretti',
    ingredients: 'Calamares fritos y muy crocantes; plato emblemático de la casa desde 1967, ¡son únicos!',
    badge: 'Receta de 1967',
    heritage: true,
    featured: true,
    price: '$18.00'
  },

  // Ensaladas
  {
    category: 'entradas-ensaladas',
    categoryLabel: 'Ensaladas',
    name: 'Ensalada Santorini',
    ingredients: 'Lechuga, zanahoria, cebolla, rábano, apio, tomate, pepino, mozzarella y aceitunas al estilo clásico “Vieja Europa Classic”.',
    badge: 'Clásico de la Casa',
    heritage: true,
    featured: true,
    image: 'assets/images/plato-santorini.jpg',
    price: '$9.50'
  },
  {
    category: 'entradas-ensaladas',
    categoryLabel: 'Ensaladas',
    name: 'Ensalada Caprese',
    ingredients: 'Mozzarella fresca, tomate orgánico, aceitunas, albahaca, aceite de oliva y vinagre balsámico.',
    badge: 'Tradicional',
    heritage: false,
    price: '$9.50'
  },
  {
    category: 'entradas-ensaladas',
    categoryLabel: 'Ensaladas',
    name: 'Ensalada Capri',
    ingredients: 'Queso burrata, lechuga, rúcula fresca, tomate y prosciutto.',
    badge: 'Fresca',
    heritage: false,
    price: '$13.50'
  },

  // Zuppa
  {
    category: 'zuppa',
    categoryLabel: 'Zuppa',
    name: 'Stracciatella',
    ingredients: 'Delicioso consomé de pollo al huevo preparado al estilo tradicional italiano.',
    badge: 'Tradicional',
    heritage: false,
    price: '$5.00'
  },
  {
    category: 'zuppa',
    categoryLabel: 'Zuppa',
    name: 'Minestrone',
    ingredients: 'Clásico minestrone italiano preparado con selección de verduras frescas.',
    badge: 'Clásico Italiano',
    heritage: false,
    price: '$8.00'
  },
  {
    category: 'zuppa',
    categoryLabel: 'Zuppa',
    name: 'Sopa de cebolla',
    ingredients: 'Clásica sopa de cebolla preparada al estilo francés.',
    badge: 'Clásico Europeo',
    heritage: false,
    price: '$10.50'
  },
  {
    category: 'zuppa',
    categoryLabel: 'Zuppa',
    name: 'Sopa de Mar',
    ingredients: 'Sopa de mariscos exótica y potente al inconfundible estilo La Vieja Europa.',
    badge: 'Especialidad de la Casa',
    heritage: true,
    featured: true,
    image: 'assets/images/plato-sopa-mar.jpg',
    price: '$15.00'
  },

  // Pizzas
  {
    category: 'pizzas',
    categoryLabel: 'Pizzas',
    name: 'Bianca',
    ingredients: 'Clásica pizza blanca de masa delgada con queso mozzarella y tomates frescos.',
    badge: 'Masa Artesanal',
    heritage: false,
    price: '$9.50'
  },
  {
    category: 'pizzas',
    categoryLabel: 'Pizzas',
    name: 'Caprichosa (v)',
    ingredients: 'Pimiento rojo y verde, cebolla, champiñones y aceitunas sobre masa crocante.',
    badge: 'Vegetariana',
    heritage: false,
    featured: true,
    image: 'assets/images/plato-pizza-caprichosa.jpg',
    price: '$10.50'
  },
  {
    category: 'pizzas',
    categoryLabel: 'Pizzas',
    name: 'Pepperoni',
    ingredients: 'Clásica pizza artesanal con salsa de tomate, queso fundido y pepperoni.',
    badge: 'Favorita',
    heritage: false,
    price: '$12.50'
  },
  {
    category: 'pizzas',
    categoryLabel: 'Pizzas',
    name: 'Chorizo Español & Aceitunas negras',
    ingredients: 'Combinación intensa de chorizo español seleccionado y aceitunas negras.',
    badge: 'Especialidad',
    heritage: false,
    price: '$13.50'
  },
  {
    category: 'pizzas',
    categoryLabel: 'Pizzas',
    name: 'Camarones',
    ingredients: 'Pizza de masa delgada cubierta con camarones salteados.',
    badge: 'Del Mar',
    heritage: false,
    price: '$14.50'
  },
  {
    category: 'pizzas',
    categoryLabel: 'Pizzas',
    name: 'Quattro Formaggi',
    ingredients: 'Fusión italiana de cuatro quesos seleccionados gratinados.',
    badge: 'Clásica',
    heritage: false,
    price: '$15.50'
  },
  {
    category: 'pizzas',
    categoryLabel: 'Pizzas',
    name: 'Capri',
    ingredients: 'Queso burrata fresca, prosciutto curado y hojas de rúcula.',
    badge: 'Especialidad',
    heritage: false,
    price: '$15.50'
  },
  {
    category: 'pizzas',
    categoryLabel: 'Pizzas',
    name: 'Anchoas',
    ingredients: 'Receta tradicional italiana con filetes de anchoas.',
    badge: 'Tradicional',
    heritage: false,
    price: '$16.00'
  },

  // Pasta de la casa, Pasta Rellena y Risottos
  {
    category: 'pastas-risottos',
    categoryLabel: 'Pasta de la Casa',
    name: 'Fettuccini Alfredo',
    ingredients: 'Crema mezclada con mantequilla, queso parmesano rallado y un toque de pimienta.',
    badge: 'Pasta de la Casa',
    heritage: false,
    price: '$11.50'
  },
  {
    category: 'pastas-risottos',
    categoryLabel: 'Pasta de la Casa',
    name: 'Fettuccini Carbonara',
    ingredients: 'Pasta artesanal preparada con tocino dorado y huevo.',
    badge: 'Clásico',
    heritage: false,
    price: '$12.50'
  },
  {
    category: 'pastas-risottos',
    categoryLabel: 'Pasta de la Casa',
    name: 'Spaghetti Amatriciana',
    ingredients: 'Auténtico guanciale y salsa especial de la casa.',
    badge: 'Tradición Romana',
    heritage: true,
    price: '$12.50'
  },
  {
    category: 'pastas-risottos',
    categoryLabel: 'Pasta de la Casa',
    name: 'Spaghetti con mejillones al vino blanco',
    ingredients: 'Spaghetti salteado con mejillones frescos en reducción de vino blanco.',
    badge: 'Del Mar',
    heritage: false,
    price: '$15.00'
  },
  {
    category: 'pastas-risottos',
    categoryLabel: 'Pasta de la Casa',
    name: 'Spaghetti con camarones',
    ingredients: 'Spaghetti de la casa acompañado con camarones frescos.',
    badge: 'Del Mar',
    heritage: false,
    price: '$18.00'
  },
  {
    category: 'pastas-risottos',
    categoryLabel: 'Pasta de la Casa',
    name: 'Gnocchi al Pesto',
    ingredients: 'Ñoquis artesanales bañados en salsa pesto tradicional de albahaca.',
    badge: 'Hecho en Casa',
    heritage: false,
    price: '$12.50'
  },
  {
    category: 'pastas-risottos',
    categoryLabel: 'Pasta de la Casa',
    name: 'Gnocchi ai QuattroFormaggi',
    ingredients: 'Ñoquis artesanales en cremosa salsa de cuatro quesos.',
    badge: 'Hecho en Casa',
    heritage: false,
    price: '$14.00'
  },
  {
    category: 'pastas-risottos',
    categoryLabel: 'Pasta de la Casa',
    name: 'Gnocchi Gorgonzola',
    ingredients: 'Ñoquis de la casa envueltos en intensa salsa de queso gorgonzola.',
    badge: 'Hecho en Casa',
    heritage: false,
    price: '$16.00'
  },
  {
    category: 'pastas-risottos',
    categoryLabel: 'Pasta de la Casa',
    name: 'Gnocchi a la Caprese',
    ingredients: 'Ñoquis artesanales con tomates cherry, albahaca fresca y prosciutto.',
    badge: 'Especialidad',
    heritage: false,
    price: '$18.00'
  },
  {
    category: 'pastas-risottos',
    categoryLabel: 'Pasta Rellena',
    name: 'Raviolis',
    ingredients: 'Delicada pasta rellena de varios sabores. Preguntar por la variedad del día.',
    badge: 'Pasta Rellena',
    heritage: true,
    price: '$13.50'
  },
  {
    category: 'pastas-risottos',
    categoryLabel: 'Pasta Rellena',
    name: 'Cannelloni',
    ingredients: 'Delicada pasta rellena gratinada al horno. Preguntar por la variedad del día.',
    badge: 'Pasta Rellena',
    heritage: false,
    price: '$14.50'
  },
  {
    category: 'pastas-risottos',
    categoryLabel: 'Pasta Rellena',
    name: 'Lasagna',
    ingredients: 'Clásica lasagna horneada en cazuela de barro. Preguntar por la variedad del día.',
    badge: 'Especialidad de la Casa',
    heritage: true,
    featured: true,
    image: 'assets/images/plato-lasagna.jpg',
    price: '$14.50'
  },
  {
    category: 'pastas-risottos',
    categoryLabel: 'Risottos',
    name: 'Risottos del día',
    ingredients: 'Cremoso risotto italiano preparado al momento según la variedad del día.',
    badge: 'Selección del Chef',
    heritage: false,
    featured: true,
    image: 'assets/images/plato-risotto-mare.jpg',
    price: '$16.00'
  },
  {
    category: 'pastas-risottos',
    categoryLabel: 'Risottos',
    name: 'Risotto alla Zucca e Gamberi',
    ingredients: 'Risotto cremoso de zapallo combinado con camarones salteados.',
    badge: 'Especialidad',
    heritage: false,
    price: '$18.00'
  },

  // Sugerencias del Chef
  {
    category: 'sugerencias-chef',
    categoryLabel: 'Sugerencias del Chef',
    name: 'Pollo al limón y jengibre',
    ingredients: 'Preparación ligera y exótica de pollo al aroma fresco de limón y jengibre.',
    badge: 'Ligero y Aromático',
    heritage: false,
    price: '$14.00'
  },
  {
    category: 'sugerencias-chef',
    categoryLabel: 'Sugerencias del Chef',
    name: 'Pollo a la parmigiana',
    ingredients: 'Clásico pollo empanizado cubierto con salsa de tomate y queso parmesano gratinado.',
    badge: 'Clásico Italiano',
    heritage: false,
    price: '$18.00'
  },
  {
    category: 'sugerencias-chef',
    categoryLabel: 'Sugerencias del Chef',
    name: 'Pollo estilo Choco Andino',
    ingredients: 'Creación inspirada en los sabores del Chocó Andino; plato insignia de la casa.',
    badge: 'Signature Dish',
    heritage: true,
    price: '$18.00'
  },
  {
    category: 'sugerencias-chef',
    categoryLabel: 'Sugerencias del Chef',
    name: 'Milanesa Napolitana',
    ingredients: 'Milanesa horneada y gratinada al estilo napolitano con salsa de tomate y queso fundido.',
    badge: 'Al Horno',
    heritage: false,
    featured: true,
    image: 'assets/images/plato-milanesa.jpg',
    price: '$18.00'
  },
  {
    category: 'sugerencias-chef',
    categoryLabel: 'Sugerencias del Chef',
    name: 'Pesca del día',
    ingredients: 'Filete fresco de la pesca del día preparado por nuestro chef.',
    badge: 'Fresco del Día',
    heritage: false,
    price: '$20.00'
  },
  {
    category: 'sugerencias-chef',
    categoryLabel: 'Sugerencias del Chef',
    name: 'Lomo Luki',
    ingredients: 'Corte emblemático de la casa servido a tu elección con spaghetti o ensalada.',
    badge: 'Receta de Luki',
    heritage: true,
    featured: true,
    image: 'assets/images/plato-lomo-luki.jpg',
    price: '$20.00'
  },
  {
    category: 'sugerencias-chef',
    categoryLabel: 'Sugerencias del Chef',
    name: 'Lomo al Vino tinto',
    ingredients: 'Tierno lomo fino en reducción de vino tinto acompañado con risotto a la crema, al clásico estilo La Vieja Europa.',
    badge: 'Clásico La Vieja Europa',
    heritage: true,
    featured: true,
    price: '$22.00'
  },
  {
    category: 'sugerencias-chef',
    categoryLabel: 'Sugerencias del Chef',
    name: 'Mar & Tierra',
    ingredients: 'Tierno lomo coronado con camarones en salsa mediterránea acompañado con risotto a la crema.',
    badge: 'Especialidad de la Casa',
    heritage: true,
    featured: true,
    price: '$26.00'
  },

  // Postres y Bebidas
  {
    category: 'postres-bebidas',
    categoryLabel: 'Postres',
    name: 'Tiramisú',
    ingredients: 'Clásico tiramisú casero preparado con mascarpone, café espresso y cacao.',
    badge: 'Hecho en Casa',
    heritage: true,
    featured: true,
    image: 'assets/images/plato-tiramisu.jpg',
    price: '$8.00'
  },
  {
    category: 'postres-bebidas',
    categoryLabel: 'Postres',
    name: 'Gelato Burano',
    ingredients: 'Helado artesanal de vainilla servido con licor y nueces.',
    badge: 'Postre Clásico',
    heritage: false,
    price: '$8.00'
  },
  {
    category: 'postres-bebidas',
    categoryLabel: 'Postres',
    name: 'Mouse de Chocolate',
    ingredients: 'Suave y cremoso mousse de chocolate preparado en casa.',
    badge: 'Hecho en Casa',
    heritage: false,
    price: '$8.00'
  },
  {
    category: 'postres-bebidas',
    categoryLabel: 'Postres',
    name: 'Panna Cotta de frutos rojos',
    ingredients: 'Delicada panna cotta casera servida con frutos rojos.',
    badge: 'Hecho en Casa',
    heritage: false,
    price: '$8.00'
  },
  {
    category: 'postres-bebidas',
    categoryLabel: 'Postres',
    name: 'Affogatto',
    ingredients: 'Helado artesanal de vainilla ahogado en un shot de espresso caliente.',
    badge: 'Tradición Italiana',
    heritage: false,
    price: '$8.00'
  },
  {
    category: 'postres-bebidas',
    categoryLabel: 'Postres',
    name: 'Gelato La Vieja Europa',
    ingredients: 'Helado de pistacho y helado de ricotta con chispas de limón y chocolate.',
    badge: 'Especialidad de la Casa',
    heritage: true,
    price: '$8.00'
  },
  {
    category: 'postres-bebidas',
    categoryLabel: 'Bebidas',
    name: 'Agua',
    ingredients: 'Agua mineral natural con o sin gas.',
    badge: 'Bebida',
    heritage: false,
    price: '$3.00'
  },
  {
    category: 'postres-bebidas',
    categoryLabel: 'Bebidas',
    name: 'Jugo Naturales',
    ingredients: 'Selección de jugos naturales preparados al momento.',
    badge: 'Bebida',
    heritage: false,
    price: '$4.00'
  },
  {
    category: 'postres-bebidas',
    categoryLabel: 'Bebidas',
    name: 'Gaseosas',
    ingredients: 'Variedad de bebidas gaseosas frías.',
    badge: 'Bebida',
    heritage: false,
    price: '$4.00'
  },
  {
    category: 'postres-bebidas',
    categoryLabel: 'Bebidas',
    name: 'Cerveza',
    ingredients: 'Cerveza fría para acompañar pizzas, entradas o platos fuertes.',
    badge: 'Bebida',
    heritage: false,
    price: '$4.00'
  },
  {
    category: 'postres-bebidas',
    categoryLabel: 'Bebidas',
    name: 'Agua Aromática',
    ingredients: 'Infusión aromática caliente de hierbas naturales.',
    badge: 'Bebida',
    heritage: false,
    price: '$3.00'
  },
  {
    category: 'postres-bebidas',
    categoryLabel: 'Bebidas',
    name: 'Café',
    ingredients: 'Café espresso o americano recién preparado.',
    badge: 'Bebida',
    heritage: false,
    price: '$4.00'
  }
];

/**
 * Datos de la Galería de Fotos (Restaurante, Clientes y Legado)
 */
const GALLERY_ITEMS = [
  {
    category: 'restaurante',
    categoryLabel: 'El Restaurante',
    title: 'Salón Principal y Horno de Leña',
    description: 'Ambiente cálido de trattoria clásica en La Floresta, presidido por nuestro tradicional horno de leña.',
    image: 'assets/images/restaurante-salon.jpg'
  },
  {
    category: 'clientes',
    categoryLabel: 'Clientes y Momentos',
    title: 'Brindis en Buena Compañía',
    description: 'Noches de vino tinto, pasta artesanal y pizza crocante compartidas entre amigos.',
    image: 'assets/images/clientes-brindis.jpg'
  },
  {
    category: 'restaurante',
    categoryLabel: 'El Restaurante',
    title: 'Terraza Jardín en La Floresta',
    description: 'Un rincón soleado rodeado de plantas colgantes para disfrutar almuerzos al aire libre en Quito.',
    image: 'assets/images/restaurante-terraza.jpg'
  },
  {
    category: 'clientes',
    categoryLabel: 'Clientes y Momentos',
    title: 'Tradición Familiar Generación tras Generación',
    description: 'Familias quiteñas reuniéndose alrededor de nuestra lasagna horneada en cazuela de barro.',
    image: 'assets/images/clientes-familia.jpg'
  },
  {
    category: 'restaurante',
    categoryLabel: 'El Restaurante',
    title: 'Escultura Romana y Mesa Servida',
    description: 'Detalles clásicos europeos junto a nuestros risottos y tablas de antipasti recién servidos.',
    image: 'assets/images/restaurante-salon-mesa.jpg'
  },
  {
    category: 'familia',
    categoryLabel: 'Legado Luki',
    title: 'Luki Spaziani y Lupe Mora',
    description: 'La esencia familiar detrás de casi seis décadas de hospitalidad italiana en Quito.',
    image: 'assets/images/historia-luki-lupe.jpg'
  },
  {
    category: 'restaurante',
    categoryLabel: 'El Restaurante',
    title: 'Antipasti y Focaccia de la Casa',
    description: 'Quesos seleccionados, prosciutto, focaccia tibia y vista al salón principal.',
    image: 'assets/images/restaurante-tabla.jpg'
  },
  {
    category: 'familia',
    categoryLabel: 'Legado Luki',
    title: 'Recuerdo de Archivo en Cocina',
    description: 'Luki y Lupe junto a sus preparaciones artesanales en los primeros años de trayectoria.',
    image: 'assets/images/historia-archivo.jpg'
  },
  {
    category: 'familia',
    categoryLabel: 'Legado Luki',
    title: 'Pasta Fresca Luki',
    description: 'Producción diaria de pasta fresca con sémola de grano duro y huevo en nuestras máquinas italianas.',
    image: 'assets/images/historia-fabrica.jpg'
  }
];

/**
 * Inicialización cuando el DOM está listo
 */
document.addEventListener('DOMContentLoaded', () => {
  initNavbarScroll();
  initMobileMenu();
  initMenuTabs();
  initGallery();
  initLightboxModal();
  initDateDefaults();
  initScrollReveal();
  initPrivacyModal();
  initQuickWhatsAppLinks();
});

/**
 * 1. Efecto de barra fija y enlace activo al hacer scroll
 */
function initNavbarScroll() {
  const header = document.getElementById('site-header');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main section[id]');

  const onScroll = () => {
    if (window.scrollY > 24) {
      header.classList.add('is-scrolled');
    } else {
      header.classList.remove('is-scrolled');
    }

    const scrollPosition = window.scrollY + 130;
    sections.forEach((sec) => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      const id = sec.getAttribute('id');
      if (scrollPosition >= top && scrollPosition < top + height) {
        navLinks.forEach((link) => {
          link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/**
 * 2. Menú móvil accesible tipo hamburguesa
 */
function initMobileMenu() {
  const toggleBtn = document.getElementById('nav-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileLinks = mobileMenu ? mobileMenu.querySelectorAll('a') : [];

  if (!toggleBtn || !mobileMenu) return;

  const setMenuState = (open) => {
    toggleBtn.setAttribute('aria-expanded', String(open));
    toggleBtn.setAttribute('aria-label', open ? 'Cerrar menú de navegación' : 'Abrir menú de navegación');
    mobileMenu.classList.toggle('is-open', open);
    mobileMenu.setAttribute('aria-hidden', String(!open));
  };

  toggleBtn.addEventListener('click', () => {
    const isExpanded = toggleBtn.getAttribute('aria-expanded') === 'true';
    setMenuState(!isExpanded);
  });

  mobileLinks.forEach((link) => {
    link.addEventListener('click', () => setMenuState(false));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileMenu.classList.contains('is-open')) {
      setMenuState(false);
      toggleBtn.focus();
    }
  });

  document.addEventListener('click', (e) => {
    if (
      mobileMenu.classList.contains('is-open') &&
      !mobileMenu.contains(e.target) &&
      !toggleBtn.contains(e.target)
    ) {
      setMenuState(false);
    }
  });
}

/**
 * 3. Sistema de Tabs y Renderizado de La Carta Digital
 */
function initMenuTabs() {
  const tablist = document.getElementById('menu-tablist');
  const grid = document.getElementById('menu-grid');
  if (!tablist || !grid) return;

  let activeCategory = MENU_CATEGORIES[0].id;

  const renderMenu = (categoryId) => {
    const items =
      categoryId === 'platos-insignia'
        ? MENU_ITEMS.filter((item) => item.featured)
        : MENU_ITEMS.filter((item) => item.category === categoryId);

    grid.innerHTML = items
      .map((item, index) => {
        const hasPhoto = Boolean(item.image);
        return `
        <article class="menu-card ${hasPhoto ? 'menu-card--with-photo' : ''}" style="animation-delay: ${index * 40}ms">
          ${
            hasPhoto
              ? `<div class="menu-card-media">
                  <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)} — La Vieja Europa" loading="lazy">
                </div>`
              : ''
          }
          <div class="menu-card-body">
            <div>
              <div class="menu-card-top">
                <h3 class="menu-card-title">${escapeHtml(item.name)}</h3>
                <span class="menu-card-price">${escapeHtml(item.price)}</span>
              </div>
              <p class="menu-card-desc">${escapeHtml(item.ingredients)}</p>
            </div>
            <div class="menu-card-footer">
              ${
                item.badge
                  ? `<span class="menu-badge ${item.heritage ? 'menu-badge--heritage' : ''}">${escapeHtml(item.badge)}</span>`
                  : '<span></span>'
              }
              <span class="menu-category-tag">${escapeHtml(item.categoryLabel)}</span>
            </div>
          </div>
        </article>
      `;
      })
      .join('');
  };

  const tabs = tablist.querySelectorAll('[role="tab"]');

  const selectTab = (newTab) => {
    activeCategory = newTab.dataset.category;
    tabs.forEach((tab) => {
      const isSelected = tab === newTab;
      tab.classList.toggle('is-active', isSelected);
      tab.setAttribute('aria-selected', String(isSelected));
      tab.setAttribute('tabindex', isSelected ? '0' : '-1');
    });
    renderMenu(activeCategory);
  };

  tabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => selectTab(tab));

    tab.addEventListener('keydown', (e) => {
      let nextIdx = null;
      if (e.key === 'ArrowRight') nextIdx = (idx + 1) % tabs.length;
      if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + tabs.length) % tabs.length;
      if (nextIdx !== null) {
        e.preventDefault();
        tabs[nextIdx].focus();
        selectTab(tabs[nextIdx]);
      }
    });
  });

  renderMenu(activeCategory);
}

/**
 * 4. Fecha de Apertura Formulario (Fecha del sistema por defecto)
 */
function initDateDefaults() {
  const fechaInput = document.getElementById('fecha');
  if (!fechaInput) return;

  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  const todayISO = `${year}-${month}-${day}`;

  fechaInput.min = todayISO;
  fechaInput.value = todayISO;
}

/**
 * 5. Función oficial de integración de reservas vía WhatsApp (Sección 4.2)
 */
function enviarReservaWhatsApp(event) {
  event.preventDefault();

  const telefonoRestaurante = RESTAURANT_CONFIG.telefonoWhatsApp;
  const nombreEl = document.getElementById('nombre');
  const fechaEl = document.getElementById('fecha');
  const horaEl = document.getElementById('hora');
  const personasEl = document.getElementById('personas');
  const notasEl = document.getElementById('notas');
  const feedbackEl = document.getElementById('booking-feedback');

  const nombre = nombreEl.value.trim();
  const fecha = fechaEl.value;
  const hora = horaEl.value;
  const personas = personasEl.value;
  const notas = notasEl.value.trim() || 'Ninguna';

  if (!nombre || !fecha || !hora || !personas) {
    if (feedbackEl) {
      feedbackEl.textContent = 'Por favor completa tu nombre, fecha, hora y número de comensales para continuar.';
      feedbackEl.classList.add('is-visible');
    }
    return;
  }

  const mensaje =
    `¡Hola La Vieja Europa! 👋🏼%0ADeseo solicitar una reserva:%0A%0A` +
    `👤 *Nombre:* ${encodeURIComponent(nombre)}%0A` +
    `📅 *Fecha:* ${encodeURIComponent(fecha)}%0A` +
    `⏰ *Hora:* ${encodeURIComponent(hora)}%0A` +
    `👥 *Personas:* ${encodeURIComponent(personas)}%0A` +
    `📝 *Notas:* ${encodeURIComponent(notas)}`;

  const urlWhatsApp = `https://wa.me/${telefonoRestaurante}?text=${mensaje}`;

  if (feedbackEl) {
    feedbackEl.textContent = `Redirigiendo a WhatsApp para confirmar tu mesa para ${personas} persona(s) el ${fecha} a las ${hora}...`;
    feedbackEl.classList.add('is-visible');
  }

  window.open(urlWhatsApp, '_blank', 'noopener,noreferrer');
}

// Exponer globalmente por compatibilidad directa con onsubmit si se requiere
window.enviarReservaWhatsApp = enviarReservaWhatsApp;

/**
 * 6. Enlaces directos de WhatsApp para Portada, Domicilio, Eventos, Ubicación y Botón Flotante
 */
function buildWhatsAppUrl(text) {
  return `https://wa.me/${RESTAURANT_CONFIG.telefonoWhatsApp}?text=${encodeURIComponent(text)}`;
}

function initQuickWhatsAppLinks() {
  const quickMessages = [
    [
      'hero-whatsapp-link',
      '¡Hola La Vieja Europa! Quisiera hacer una consulta o solicitar una reserva.'
    ],
    [
      'whatsapp-delivery-link',
      '¡Hola La Vieja Europa! Quisiera realizar un pedido a domicilio / para llevar. ¿Me pueden ayudar con las opciones disponibles hoy?'
    ],
    [
      'whatsapp-events-link',
      '¡Hola La Vieja Europa! Quisiera información sobre Delicatessen y cotización para un evento privado.'
    ],
    [
      'location-whatsapp-link',
      '¡Hola La Vieja Europa! Quisiera consultar disponibilidad de mesas o indicaciones para llegar.'
    ],
    [
      'floating-whatsapp-link',
      '¡Hola La Vieja Europa! Quisiera hacer una reserva o pedido.'
    ]
  ];

  quickMessages.forEach(([id, message]) => {
    const el = document.getElementById(id);
    if (el) {
      el.href = buildWhatsAppUrl(message);
    }
  });

  const pdfBtn = document.getElementById('download-menu-pdf');
  const bookingForm = document.getElementById('booking-form');

  if (bookingForm) {
    bookingForm.addEventListener('submit', enviarReservaWhatsApp);
  }

  if (pdfBtn) {
    pdfBtn.setAttribute('href', RESTAURANT_CONFIG.menuPdfUrl);
  }

  // Botones CTA que enfocan el formulario de reserva tras hacer scroll suave
  document.querySelectorAll('[data-scroll-reserve]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const nombreInput = document.getElementById('nombre');
      if (nombreInput) {
        setTimeout(() => nombreInput.focus({ preventScroll: true }), 450);
      }
    });
  });
}

/**
 * 7. Revelado sutil al hacer scroll
 */
function initScrollReveal() {
  const revealEls = document.querySelectorAll('.reveal');
  if (!revealEls.length) return;

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  revealEls.forEach((el) => observer.observe(el));
}

/**
 * 8. Modal de Aviso de Privacidad
 */
function initPrivacyModal() {
  const openBtn = document.getElementById('open-privacy-modal');
  const modal = document.getElementById('privacy-modal');
  const closeBtn = document.getElementById('close-privacy-modal');

  if (!openBtn || !modal || !closeBtn) return;

  const toggleModal = (open) => {
    modal.classList.toggle('is-open', open);
    modal.setAttribute('aria-hidden', String(!open));
    if (open) {
      closeBtn.focus();
    } else {
      openBtn.focus();
    }
  };

  openBtn.addEventListener('click', () => toggleModal(true));
  closeBtn.addEventListener('click', () => toggleModal(false));

  modal.addEventListener('click', (e) => {
    if (e.target === modal) toggleModal(false);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) {
      toggleModal(false);
    }
  });
}

/**
 * 9. Galería Interactiva y Lightbox de Fotos
 */
let openGalleryLightbox = null;

function initGallery() {
  const tablist = document.getElementById('gallery-tablist');
  const grid = document.getElementById('gallery-grid');
  if (!tablist || !grid) return;

  let activeFilter = 'todas';

  const renderGallery = (filter) => {
    const items =
      filter === 'todas'
        ? GALLERY_ITEMS
        : GALLERY_ITEMS.filter((item) => item.category === filter);

    grid.innerHTML = items
      .map(
        (item, index) => `
        <article
          class="gallery-card"
          style="animation-delay: ${index * 45}ms"
          tabindex="0"
          role="button"
          aria-label="Ampliar fotografía: ${escapeHtml(item.title)}"
          data-image="${escapeHtml(item.image)}"
          data-caption="${escapeHtml(item.title)} — ${escapeHtml(item.description)}"
        >
          <div class="gallery-card-media">
            <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)} — La Vieja Europa" loading="lazy">
          </div>
          <div class="gallery-card-body">
            <span class="gallery-card-tag">${escapeHtml(item.categoryLabel)}</span>
            <h3 class="gallery-card-title">${escapeHtml(item.title)}</h3>
            <p class="gallery-card-desc">${escapeHtml(item.description)}</p>
          </div>
        </article>
      `
      )
      .join('');

    grid.querySelectorAll('.gallery-card').forEach((card) => {
      const openCard = () => {
        if (typeof openGalleryLightbox === 'function') {
          openGalleryLightbox(card.dataset.image, card.dataset.caption, card);
        }
      };
      card.addEventListener('click', openCard);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openCard();
        }
      });
    });
  };

  const tabs = tablist.querySelectorAll('[role="tab"]');
  const selectTab = (newTab) => {
    activeFilter = newTab.dataset.gallery;
    tabs.forEach((tab) => {
      const isSelected = tab === newTab;
      tab.classList.toggle('is-active', isSelected);
      tab.setAttribute('aria-selected', String(isSelected));
      tab.setAttribute('tabindex', isSelected ? '0' : '-1');
    });
    renderGallery(activeFilter);
  };

  tabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => selectTab(tab));
    tab.addEventListener('keydown', (e) => {
      let nextIdx = null;
      if (e.key === 'ArrowRight') nextIdx = (idx + 1) % tabs.length;
      if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + tabs.length) % tabs.length;
      if (nextIdx !== null) {
        e.preventDefault();
        tabs[nextIdx].focus();
        selectTab(tabs[nextIdx]);
      }
    });
  });

  renderGallery(activeFilter);
}

function initLightboxModal() {
  const modal = document.getElementById('gallery-lightbox');
  const closeBtn = document.getElementById('close-lightbox-modal');
  const imgEl = document.getElementById('lightbox-img');
  const captionEl = document.getElementById('lightbox-caption');
  if (!modal || !closeBtn || !imgEl || !captionEl) return;

  let lastTrigger = null;

  const closeLightbox = () => {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    if (lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus();
    }
  };

  openGalleryLightbox = (src, caption, triggerEl) => {
    lastTrigger = triggerEl || null;
    imgEl.src = src;
    imgEl.alt = caption;
    captionEl.textContent = caption;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    closeBtn.focus();
  };

  closeBtn.addEventListener('click', closeLightbox);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) {
      closeLightbox();
    }
  });
}

/**
 * Utilidad para prevenir inyección HTML en contenido dinámico
 */
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}
