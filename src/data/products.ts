export interface Kit {
  id: string;
  name: string;
  items: string[];
  price: number;
  image: string;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string;
}

export const kits: Kit[] = [
  {
    id: "kit-basico",
    name: "Kit Básico",
    items: ["2 Caixas Ativas 12\"", "1 Microfone sem fio", "Cabos e pedestais"],
    price: 350,
    image: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=300&fit=crop",
  },
  {
    id: "kit-festa",
    name: "Kit Festa",
    items: ["4 Caixas Ativas 15\"", "2 Subwoofers 18\"", "2 Microfones sem fio", "Mesa de som 12 canais", "Iluminação básica"],
    price: 800,
    image: "https://images.unsplash.com/photo-1493676304819-0d7a8d026dcf?w=400&h=300&fit=crop",
  },
  {
    id: "kit-pa",
    name: "Kit PA Profissional",
    items: ["4 Caixas Passivas 15\"", "2 Amplificadores de potência", "2 Subwoofers 18\"", "Mesa de som 16 canais", "Rack completo com processador"],
    price: 1200,
    image: "https://images.unsplash.com/photo-1571327073757-71d3762f3ec2?w=400&h=300&fit=crop",
  },
  {
    id: "kit-show",
    name: "Kit Show Completo",
    items: ["6 Caixas Line Array", "4 Subwoofers 18\"", "Mesa digital 32 canais", "4 Microfones sem fio", "Sistema de monitoração", "Iluminação completa"],
    price: 2500,
    image: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=300&fit=crop",
  },
];

export const products: Product[] = [
  {
    id: "mic-sem-fio",
    name: "Microfone sem Fio",
    category: "Microfones",
    price: 80,
    image: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=300&h=300&fit=crop",
  },
  {
    id: "mic-com-fio",
    name: "Microfone com Fio SM58",
    category: "Microfones",
    price: 40,
    image: "https://images.unsplash.com/photo-1598653222000-6b7b7a552625?w=300&h=300&fit=crop",
  },
  {
    id: "caixa-ativa-12",
    name: "Caixa Ativa 12\"",
    category: "Caixas de Som",
    price: 150,
    image: "https://images.unsplash.com/photo-1545454675-3531b543be5d?w=300&h=300&fit=crop",
  },
  {
    id: "caixa-ativa-15",
    name: "Caixa Ativa 15\"",
    category: "Caixas de Som",
    price: 200,
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=300&h=300&fit=crop",
  },
  {
    id: "subwoofer-18",
    name: "Subwoofer 18\"",
    category: "Caixas de Som",
    price: 250,
    image: "https://images.unsplash.com/photo-1558089687-f282ffcbc126?w=300&h=300&fit=crop",
  },
  {
    id: "mesa-som-12",
    name: "Mesa de Som 12 Canais",
    category: "Mesas de Som",
    price: 120,
    image: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=300&h=300&fit=crop",
  },
  {
    id: "mesa-som-16",
    name: "Mesa de Som 16 Canais",
    category: "Mesas de Som",
    price: 180,
    image: "https://images.unsplash.com/photo-1564186763535-ebb21ef5277f?w=300&h=300&fit=crop",
  },
  {
    id: "amplificador",
    name: "Amplificador de Potência",
    category: "Amplificadores",
    price: 200,
    image: "https://images.unsplash.com/photo-1609587312208-cea54be969e7?w=300&h=300&fit=crop",
  },
  {
    id: "pedestal-mic",
    name: "Pedestal para Microfone",
    category: "Acessórios",
    price: 25,
    image: "https://images.unsplash.com/photo-1547394765-185e1e68f34e?w=300&h=300&fit=crop",
  },
  {
    id: "cabo-p10",
    name: "Cabo P10 (10m)",
    category: "Acessórios",
    price: 15,
    image: "https://images.unsplash.com/photo-1563330232-57114bb0823c?w=300&h=300&fit=crop",
  },
];
