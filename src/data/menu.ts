export interface MenuItem {
  name: string;
  desc?: string;
  badge?: string;
}

export interface SubCategory {
  label: string;
  items: MenuItem[];
}

export interface Category {
  id: string;
  label: string;
  note?: string;
  items?: MenuItem[];
  subcategories?: SubCategory[];
}

export const categories: Category[] = [
  {
    id: 'novedades',
    label: 'Les Nouveautés 2026',
    items: [
      { name: 'Lena Toffee & Nuts', desc: 'Cheesecake cremoso veteado con dulce de leche repostero, cubierta con una capa de toffee artesanal elaborado en casa y el crocante perfecto de almendras tostadas.' },
      { name: 'Lena Chocolate Fondant', desc: 'Cheesecake cremoso de chocolate amargo 70% sobre base artesanal de galleta de cacao. Una textura sedosa y profunda diseñada para los verdaderos amantes del chocolate.' },
      { name: "Le Collection d'Éclairs Lena", desc: 'Finas piezas de masa choux de horneado lento, logrando una corteza ligera y dorada que resguarda un corazón generoso y cremoso. Elaborados artesanalmente cada día en cuatro perfiles de sabor únicos.', badge: 'x4' },
      { name: 'Eclair Caramelo & Toffee Salé' },
      { name: 'Eclair Chocolate Intense', desc: 'Relleno de una crema untuosa de chocolate amargo [70%], logrando un sabor profundo con notas de cacao puro.' },
      { name: 'Eclair Pistacho & Chocolate Blanco', desc: 'Una ganache de chocolate blanco premium infusionada con la intensidad del pistacho tostado.' },
      { name: 'Eclair Chocolate Blanco & Naranja', desc: 'El dulzor sedoso del chocolate blanco se equilibra con la frescura cítrica y el perfume de la cáscara de naranja natural.' },
      { name: 'Dúo de Éclairs', desc: 'Dos eclair a tu elección.' },
      { name: 'Bloom Pancakes', desc: 'Tres niveles de pancakes de vainilla extra esponjosos. Coronados con frutillas frescas y arándanos de estación, acompañados con jarabe de maple.' },
      { name: 'French Toast', desc: 'Tostadas francesas con miel, frutas frescas y un toque de azúcar glass.', badge: 'New' },
      { name: 'Pistachio & Rose Cookie', desc: 'Cookie de chocolate blanco con corazón de crema de pistachos tostados y un toque vibrante de frambuesa.' },
      { name: 'Beet & Avocado Toast', desc: 'Pan de campo tostado con hummus de remolacha, palta madura, rabanito y tomates cherry. Terminado con aceite de oliva extra virgen y semillas.' },
      { name: 'Grand Macarons XL', desc: 'Chocolate Intenso · Limón & Amapolas · Frutos Rojos & Choco Blanco.', badge: 'por unidad' },
    ],
  },
  {
    id: 'coffee',
    label: 'Coffee',
    subcategories: [
      {
        label: 'Café de especialidad',
        items: [
          { name: 'Doppio', desc: 'Espresso doble, intenso y concentrado.' },
          { name: 'Café Americano', desc: 'Espresso con agua caliente, equilibrado y ligero.' },
          { name: 'Cappuccino', desc: 'Espresso con leche espumada cremosa.' },
          { name: 'Flat White', desc: 'Espresso doble con una cantidad justa de leche ligeramente espumada.' },
          { name: 'Magic', desc: 'Doble ristretto con una cantidad mínima de leche ligeramente espumada.' },
          { name: 'Latte', desc: 'Espresso con abundante leche suave y espumada.' },
          { name: 'Iced Latte', desc: 'Personalizalo a tu gusto: clásico o con syrup de avellanas, pistacho, caramel, vainilla y más.' },
        ],
      },
      {
        label: 'Specialty Lattes',
        items: [
          { name: 'Crème Brûlée Latte', desc: 'Latte saborizado con un syrup de crème brûlée casero, notas caramelizadas y vainilla tostada.' },
          { name: 'Dirty Chai', desc: 'Base artesanal de té Chai combinada con un doble shot de espresso y leche texturizada.' },
          { name: 'Orange Latte', desc: 'Doble shot de espresso con la suavidad del chocolate y notas vibrantes de naranja. Terminado con ralladura fresca.' },
          { name: 'Mocha Noir', desc: 'Doble shot de espresso fundido con chocolate amargo premium y leche texturizada.' },
        ],
      },
      {
        label: 'Jugos',
        items: [
          { name: 'Exprimido de Naranja', desc: 'Jugo 100% natural, exprimido en el momento.' },
          { name: 'Limonada Rose', desc: 'Limonada con frutos rojos.', badge: 'New' },
          { name: 'Smoothie de la casa', desc: 'Consultá los sabores disponibles.' },
        ],
      },
      {
        label: 'Té en hebras',
        items: [
          { name: 'Té Blend', desc: 'Base de té verde infusionada con manzanilla, rosa mosqueta y lavanda.' },
          { name: 'Té Verde', desc: 'Frescura de corteza de guayaba y manzana verde, armonizado con manzanilla.' },
          { name: 'Té Negro' },
        ],
      },
      {
        label: 'Filtrados',
        items: [
          { name: 'Aeropress', desc: 'Café de extracción por inmersión y presión. Cuerpo medio, perfil limpio y sabor equilibrado.' },
          { name: 'Chemex', desc: 'Café de método filtrado que resalta notas limpias y delicadas. Cuerpo ligero, aroma intenso. 2 tazas aprox 450 ml.' },
          { name: 'V60', desc: '2 tazas aprox 450 ml.' },
          { name: 'Prensa Francesa', desc: 'Método de inmersión total con filtro metálico. Cuerpo intenso y textura envolvente. 2 tazas aprox 500 ml.' },
        ],
      },
    ],
  },
  {
    id: 'mahanitas',
    label: 'Mañanitas',
    note: 'Lunes a viernes',
    items: [
      { name: 'Clásico porteño', desc: 'Café a elección + 2 medialunas.' },
      { name: 'Despertar dulce', desc: 'Café a elección + tostadas con mermelada.' },
      { name: 'Toque Francés', desc: 'Café a elección + Pain au chocolat.' },
      { name: 'Brunch Exprés', desc: 'Café a elección + tostón a elección.' },
      { name: 'Fresh Morning', desc: 'Café a elección + bowl fresh del día.' },
      { name: 'Brunch para Dos', desc: '2 cafés a elección + tostón veggie + roll de canela + 2 mini jugos de naranja.' },
      { name: 'Lena Club', desc: 'Latte + croissant.' },
      { name: 'Mañanita Bloom', desc: 'Café a elección + Bloom Pancakes.' },
    ],
  },
  {
    id: 'desayunos',
    label: 'Desayunos',
    items: [
      { name: 'Proteico Boost', desc: 'Tostadas integrales, huevos revueltos, palta, rodajas de queso y un jugo de naranja. Acompañado de café a elección.' },
      { name: 'Desayuno Americano', desc: 'Tostadas de pan de campo, huevos revueltos, lonjas de jamón y queso, dip de queso crema y frutas frescas de estación. Acompañado de café a elección.' },
    ],
  },
  {
    id: 'clasicos',
    label: 'Clásicos',
    items: [
      { name: 'Croque Maison', desc: 'Tostada de jamón y queso con pan dorado y crujiente, bechamel casera y miel.' },
      { name: 'Medialuna' },
      { name: 'Tostadas Dulces', desc: 'Pan de molde vegano con queso crema y mermelada casera.' },
      { name: 'Bowls Fresh', desc: 'Variedad de bowls con frutas frescas, yogurt y granola casera.' },
    ],
  },
  {
    id: 'patisserie',
    label: 'Pâtisserie',
    subcategories: [
      {
        label: 'Petit Four',
        items: [
          { name: 'Golden Toffee', desc: 'Tarta base de cacao, crema de almendras, toffee suave, ganache de chocolate 70% y crocante de maní.' },
          { name: 'Lemon Pie', desc: 'Base de masa sablée, curd de limón cremoso y merengue aireado.' },
          { name: 'Amelie', desc: 'Frangipane de pistacho con corazón de frutos rojos, ganache de chocolate blanco y frambuesas frescas.' },
        ],
      },
      {
        label: 'Porciones de la casa',
        items: [
          { name: 'Pistacho Fancy', desc: 'Cheesecake con base de pistacho, cobertura de frutos rojos y ganache de chocolate blanco.' },
          { name: 'Chocolate Supreme', desc: 'Bizcocho húmedo de chocolate con nueces, dulce de leche y mousse de chocolate intenso.' },
          { name: 'Cheesecake Silvestre', desc: 'Cheesecake cremosa sobre base crocante de galleta, terminada con cobertura de frutos rojos.' },
          { name: 'Carrot Cake' },
          { name: 'Clementina', desc: 'Mousse de chocolate y mousse de naranja, con gelé cítrico.', badge: 'Próximamente' },
          { name: 'Tarteleta sin TACC' },
        ],
      },
      {
        label: 'Cookies',
        items: [
          { name: 'Choco Cruch', desc: 'Cookie con mantequilla de maní, ganache de chocolate negro, toffee y maní caramelizados.' },
          { name: 'Berry Choco', desc: 'Cookie con gelé de frutos rojos y ganache de chocolate blanco.' },
          { name: 'Cookie Clásica' },
        ],
      },
      {
        label: 'Viennoiserie y Rolls',
        items: [
          { name: 'Croissant Clásico', desc: 'El clásico de la patisserie francesa, elaborado con auténtica manteca.' },
          { name: 'Apple Bliss Roll', desc: 'Roll hojaldrado con compota de manzana especiada y canela, terminado con glaseado suave.', badge: 'New' },
          { name: 'Pain au Chocolat', desc: 'Masa hojaldrada con un corazón de chocolate semiamargo fundente.' },
          { name: 'Croissant J&Q', desc: 'Croissant hojaldrado y dorado, relleno con jamón y queso.' },
        ],
      },
    ],
  },
  {
    id: 'baguette',
    label: 'Baguette & Focaccia',
    items: [
      { name: 'Ibérico Royale', desc: 'Pan baguette con jamón ibérico, queso curado, rúcula fresca, cherrys y mayo de la casa.' },
    ],
  },
  {
    id: 'tostones',
    label: 'Tostones',
    items: [
      { name: 'Avocado Toast', desc: 'Pan de campo vegano con queso crema, huevos revueltos, palta y tomates cherry. Finalizado con vinagreta de aceto y gremolata.' },
      { name: 'Cheese Blue Toast', desc: 'Pan de molde vegano con pasta de queso azul, palta, panceta crocante y tomates cherry.' },
    ],
  },
];
