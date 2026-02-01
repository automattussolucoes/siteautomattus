import React, { createContext, useContext, useState, useEffect } from 'react';
import { Solution, Product, StoreProduct, StoreService, CartItem, Lead, BlogPost, SolutionType, SiteSettings, LeadStatus, Task, TaskCategory, InstagramPost, ProductCategory, Favorite, Order, CustomerProfile } from '../types';
import { supabase } from '../services/supabase';
import { Session } from '@supabase/supabase-js';

// Logo SVG Vetorial Profissional (Automattus)
const DEFAULT_LOGO = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMDAiIGhlaWdodD0iNTAiIHZpZXdCb3g9IjAgMCAyMDAgNTAiPgogIDx0ZXh0IHg9IjAlIiB5PSI1NSUiIGRvbWluYW50LWJhc2VsaW5lPSJtaWRkbGUiIHRleHQtYW5jaG9yPSJzdGFydCIgZm9udC1mYW1pbHk9IkludGVyLCBzYW5zLXNlcmlmIiBmb250LXdlaWdodD0iODAwIiBmb250LXNpemU9IjMyIiBmaWxsPSIjMjU2M2ViIiBsZXR0ZXItc3BhY2luZz0iLTEiPkF1dG9tYXR0dXM8L3RleHQ+Cjwvc3ZnPg==";

// --- INITIAL DATA (Seeding) ---
const INITIAL_SOLUTIONS: Omit<Solution, 'id' | 'sortOrder'>[] = [
  {
    name: 'Iluminação Inteligente',
    category: 'Residencial',
    type: SolutionType.AUTOMATION,
    targetAudience: 'Residências e Escritórios',
    description: 'Crie cenários personalizados, economize energia e controle todas as luzes por voz ou aplicativo.',
    features: ['Controle de Voz', 'Cenas RGB', 'Agendamento', 'Acesso Remoto'],
    imageUrl: 'https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=800&q=80',
    slug: 'iluminacao-inteligente',
    buttonText: 'Orçamento'
  },
  {
    name: 'Controle de Acesso Biométrico',
    category: 'Segurança',
    type: SolutionType.AUTOMATION,
    targetAudience: 'Condomínios e Empresas',
    description: 'Sistemas de segurança avançados com reconhecimento facial e biometria para controle de fluxo.',
    features: ['Reconhecimento Facial', 'Logs em Nuvem', 'Anti-fraude', 'Integração Portaria'],
    imageUrl: 'https://images.unsplash.com/photo-1555432384-3b2d28c195c8?auto=format&fit=crop&w=800&q=80',
    slug: 'controle-acesso',
    buttonText: 'Saiba Mais'
  },
  {
    name: 'Som Ambiente Multiroom',
    category: 'Entretenimento',
    type: SolutionType.AUTOMATION,
    targetAudience: 'Residências de Alto Padrão',
    description: 'Distribua música por toda a casa com zonas independentes e alta fidelidade sonora.',
    features: ['Controle via App', 'Integração Spotify/AirPlay', 'Caixas Invisíveis', 'Calibração Acústica'],
    imageUrl: 'https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=800&q=80',
    slug: 'som-ambiente',
    buttonText: 'Solicitar Projeto'
  },
  {
    name: 'Aspiração Central',
    category: 'Conforto',
    type: SolutionType.AUTOMATION,
    targetAudience: 'Novas Construções',
    description: 'Sistema de limpeza silencioso e higiênico que elimina ácaros e poeira do ambiente.',
    features: ['Silêncio Total', 'Poder de Sucção 5x maior', 'Antialérgico', 'Valorização Imobiliária'],
    imageUrl: 'https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&w=800&q=80',
    slug: 'aspiracao-central',
    buttonText: 'Ver Detalhes'
  },
  {
    name: 'Automattus CRM Sales',
    category: 'Vendas',
    type: SolutionType.SYSTEM,
    targetAudience: 'Equipes Comerciais',
    description: 'Gestão completa do pipeline de vendas, leads e performance da equipe comercial.',
    features: ['Funil Visual', 'Automação de E-mail', 'Relatórios BI', 'App Mobile'],
    imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
    slug: 'crm-sales',
    link: '/crm',
    buttonText: 'Acessar CRM'
  }
];

const INITIAL_CATEGORIES: Omit<TaskCategory, 'id'>[] = [
  { name: 'Reunião', color: 'bg-purple-500' },
  { name: 'Proposta', color: 'bg-blue-500' },
  { name: 'Urgente', color: 'bg-red-500' },
];

const INITIAL_STORE_PRODUCTS: Omit<StoreProduct, 'id'>[] = [
  {
    name: 'Interruptor Inteligente Wi-Fi',
    description: 'Controle sua iluminação de qualquer lugar pelo celular ou comando de voz.',
    price: 189.90,
    imageUrl: 'https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=400&q=80',
    category: 'Iluminação',
    stock: 50,
    features: ['Compatível com Alexa/Google', 'Touch Screen', 'Sem fio', 'Fácil instalação']
  },
  {
    name: 'Câmera de Segurança 4K WiFi',
    description: 'Monitoramento em tempo real com visão noturna e detecção de movimento.',
    price: 450.00,
    imageUrl: 'https://images.unsplash.com/photo-1557597774-9d2739f85a76?auto=format&fit=crop&w=400&q=80',
    category: 'Segurança',
    stock: 20,
    features: ['Resolução 4K', 'Áudio Bidirecional', 'Visão Noturna', 'Slot para SD']
  }
];

const INITIAL_INSTA_POSTS: Omit<InstagramPost, 'id' | 'sortOrder'>[] = [
  { imageUrl: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=400&q=80", instagramLink: "https://instagram.com/automatushome" },
  { imageUrl: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=400&q=80", instagramLink: "https://instagram.com/automatushome" },
  { imageUrl: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=400&q=80", instagramLink: "https://instagram.com/automatushome" },
  { imageUrl: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=400&q=80", instagramLink: "https://instagram.com/automatushome" },
  { imageUrl: "https://images.unsplash.com/photo-1550009158-9ebf69173e03?auto=format&fit=crop&w=400&q=80", instagramLink: "https://instagram.com/automatushome" }
];

interface StoreContextType {
  solutions: Solution[];
  products: Product[];
  leads: Lead[];
  posts: BlogPost[];
  tasks: Task[];
  taskCategories: TaskCategory[];
  siteSettings: SiteSettings;
  instagramPosts: InstagramPost[];
  loading: boolean;
  addLead: (lead: Omit<Lead, 'id' | 'date' | 'status'>) => Promise<void>;
  updateLeadStatus: (id: string, status: LeadStatus) => Promise<void>;
  deleteLead: (id: string) => Promise<void>;
  addSolution: (solution: Omit<Solution, 'id' | 'sortOrder'>) => Promise<void>;
  updateSolution: (solution: Solution) => Promise<void>;
  deleteSolution: (id: string) => Promise<void>;
  updateSolutionOrder: (id1: string, order1: number, id2: string, order2: number) => Promise<void>;
  addProduct: (product: Omit<Product, 'id'>) => Promise<void>;
  updateProduct: (product: Product) => Promise<void>;
  deleteProduct: (id: string) => Promise<void>;
  addPost: (post: Omit<BlogPost, 'id'>) => Promise<void>;
  updatePost: (post: BlogPost) => Promise<void>;
  deletePost: (id: string) => Promise<void>;
  addTask: (task: Omit<Task, 'id' | 'completed'>) => Promise<void>;
  updateTask: (task: Task) => Promise<void>;
  toggleTask: (id: string, completed: boolean) => Promise<void>;
  deleteTask: (id: string) => Promise<void>;
  addTaskCategory: (category: Omit<TaskCategory, 'id'>) => Promise<void>;
  deleteTaskCategory: (id: string) => Promise<void>;
  updateSiteSettings: (settings: SiteSettings) => Promise<void>;
  addInstagramPost: (post: Omit<InstagramPost, 'id' | 'sortOrder'>) => Promise<void>;
  deleteInstagramPost: (id: string) => Promise<void>;
  reorderInstagramPosts: (id1: string, order1: number, id2: string, order2: number) => Promise<void>;
  storeProducts: StoreProduct[];
  cart: CartItem[];
  addToCart: (product: StoreProduct) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  addStoreProduct: (product: Omit<StoreProduct, 'id'>) => Promise<void>;
  updateStoreProduct: (product: StoreProduct) => Promise<void>;
  deleteStoreProduct: (id: string) => Promise<void>;
  storeServices: StoreService[];
  addStoreService: (service: Omit<StoreService, 'id'>) => Promise<void>;
  updateStoreService: (service: StoreService) => Promise<void>;
  deleteStoreService: (id: string) => Promise<void>;
  productCategories: ProductCategory[];
  addProductCategory: (name: string) => Promise<void>;
  updateProductCategory: (category: ProductCategory) => Promise<void>;
  deleteProductCategory: (id: string) => Promise<void>;
  isAuthenticated: boolean;
  logout: () => Promise<void>;
  session: Session | null;
  favorites: string[];
  toggleFavorite: (productId: string) => Promise<void>;
  userOrders: Order[];
  customerProfile: CustomerProfile | null;
  updateCustomerProfile: (profile: Partial<CustomerProfile>) => Promise<void>;
  createOrder: (orderData: Omit<Order, 'id' | 'date' | 'status'>) => Promise<string>;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [solutions, setSolutions] = useState<Solution[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [taskCategories, setTaskCategories] = useState<TaskCategory[]>([]);
  const [instagramPosts, setInstagramPosts] = useState<InstagramPost[]>([]);
  const [storeProducts, setStoreProducts] = useState<StoreProduct[]>([]);
  const [storeServices, setStoreServices] = useState<StoreService[]>([]);
  const [productCategories, setProductCategories] = useState<ProductCategory[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [userOrders, setUserOrders] = useState<Order[]>([]);
  const [customerProfile, setCustomerProfile] = useState<CustomerProfile | null>(null);

  const [siteSettings, setSiteSettings] = useState<SiteSettings>({
    logoUrl: DEFAULT_LOGO,
    siteName: 'Automattus',
    instagramHandle: '@automatushome'
  });

  const isAuthenticated = !!session;

  const fetchData = async () => {
    setLoading(true);
    try {
      // Fetch Solutions - Ordered by sort_order
      const { data: solData } = await supabase.from('solutions').select('*').order('sort_order', { ascending: true });
      if (solData && solData.length === 0) {
        // Seed initial solutions if empty
        const mappedSeeds = INITIAL_SOLUTIONS.map((s, index) => ({
          name: s.name,
          category: s.category,
          type: s.type,
          target_audience: s.targetAudience,
          description: s.description,
          features: s.features,
          image_url: s.imageUrl,
          slug: s.slug,
          link: s.link,
          button_text: s.buttonText,
          sort_order: index + 1
        }));
        await supabase.from('solutions').insert(mappedSeeds);
        const { data: refreshedSols } = await supabase.from('solutions').select('*').order('sort_order', { ascending: true });
        setSolutions(refreshedSols?.map(s => ({
          ...s,
          targetAudience: s.target_audience,
          imageUrl: s.image_url,
          buttonText: s.button_text,
          sortOrder: s.sort_order
        })) || []);
      } else {
        setSolutions(solData?.map(s => ({
          ...s,
          targetAudience: s.target_audience,
          imageUrl: s.image_url,
          buttonText: s.button_text,
          sortOrder: s.sort_order
        })) || []);
      }

      // Fetch Leads
      const { data: leadData } = await supabase.from('leads').select('*').order('created_at', { ascending: false });
      setLeads(leadData || []);

      // Fetch Products
      const { data: prodData } = await supabase.from('products').select('*');
      setProducts(prodData?.map(p => ({
        ...p,
        imageUrl: p.image_url,
        affiliateLink: p.affiliate_link,
        productType: p.product_type
      })) || []);

      // Fetch Posts
      const { data: postData } = await supabase.from('posts').select('*');
      setPosts(postData?.map(p => ({
        ...p,
        coverImage: p.cover_image,
        linkedProductIds: p.linked_product_ids,
        performanceScore: p.performance_score,
        lastOptimized: p.last_optimized
      })) || []);

      // Fetch Task Categories
      const { data: catData } = await supabase.from('task_categories').select('*');
      if (catData && catData.length === 0) {
        await supabase.from('task_categories').insert(INITIAL_CATEGORIES);
        const { data: refreshedCats } = await supabase.from('task_categories').select('*');
        setTaskCategories(refreshedCats || []);
      } else {
        setTaskCategories(catData || []);
      }

      // Fetch Tasks
      const { data: taskData } = await supabase.from('tasks').select('*');
      setTasks(taskData?.map(t => ({
        ...t,
        categoryId: t.category_id,
        dueDate: t.due_date
      })) || []);

      // Fetch Site Settings
      const { data: settingsData } = await supabase.from('site_settings').select('*').single();
      if (settingsData) {
        setSiteSettings({
          logoUrl: settingsData.logo_url,
          siteName: settingsData.site_name,
          instagramHandle: settingsData.instagram_handle || '@automatushome',
          instagramApiUrl: settingsData.instagram_api_url
        });
      }

      // Fetch Instagram Posts
      const { data: instaData } = await supabase.from('instagram_posts').select('*').order('sort_order', { ascending: true });
      if (instaData && instaData.length === 0) {
        const seeds = INITIAL_INSTA_POSTS.map((p, i) => ({
          image_url: p.imageUrl,
          instagram_link: p.instagramLink,
          sort_order: i + 1
        }));
        await supabase.from('instagram_posts').insert(seeds);
        const { data: refreshedInsta } = await supabase.from('instagram_posts').select('*').order('sort_order', { ascending: true });
        setInstagramPosts(refreshedInsta?.map(p => ({ ...p, imageUrl: p.image_url, instagramLink: p.instagram_link, sortOrder: p.sort_order })) || []);
      } else {
        setInstagramPosts(instaData?.map(p => ({ ...p, imageUrl: p.image_url, instagramLink: p.instagram_link, sortOrder: p.sort_order })) || []);
      }

      // Fetch Store Products
      const { data: storeProdData, error: storeError } = await supabase.from('store_products').select('*');

      let fallbackProds = [];
      try {
        const localStoreProds = localStorage.getItem('automattus_store_products');
        fallbackProds = localStoreProds ? JSON.parse(localStoreProds) : [];
      } catch (e) {
        console.error('Error parsing local store products:', e);
      }

      if (storeError) {
        console.error('Error fetching store products (Supabase), using local/seeds:', storeError);
        setStoreProducts(fallbackProds.length > 0 ? fallbackProds : INITIAL_STORE_PRODUCTS.map((p, i) => ({ ...p, id: `seed-${i}` })));
      } else if (storeProdData && storeProdData.length === 0) {
        // ... (existing seeding logic)
        const mappedSeeds = INITIAL_STORE_PRODUCTS.map(p => ({
          name: p.name,
          description: p.description,
          price: p.price,
          image_url: p.imageUrl,
          category: p.category,
          stock: p.stock,
          features: p.features
        }));
        await supabase.from('store_products').insert(mappedSeeds);
        const { data: refreshedStoreProds } = await supabase.from('store_products').select('*');
        const finalProds = refreshedStoreProds?.map(p => ({ ...p, imageUrl: p.image_url })) || [];
        setStoreProducts(finalProds);
        localStorage.setItem('automattus_store_products', JSON.stringify(finalProds));
      } else {
        const finalProds = storeProdData?.map(p => ({
          ...p,
          imageUrl: p.image_url,
          linkedServiceId: p.linked_service_id
        })) || [];
        setStoreProducts(finalProds);
        localStorage.setItem('automattus_store_products', JSON.stringify(finalProds));
      }

      // Fetch Store Services
      const { data: serviceData } = await supabase.from('store_services').select('*');
      if (serviceData) {
        setStoreServices(serviceData);
      } else {
        const initialServices = [{ name: 'Instalação Básica', description: 'Instalação padrão Automattus', price: 150 }];
        setStoreServices(initialServices.map((s, i) => ({ ...s, id: `seed-srv-${i}` })));
      }

      // Fetch Product Categories
      const { data: storeCatData } = await supabase.from('product_categories').select('*');
      if (storeCatData) {
        setProductCategories(storeCatData);
      } else {
        // Fallback or Initial categories
        const initialStoreCats = ['Iluminação', 'Segurança', 'Automação'];
        const { data: newCats } = await supabase.from('product_categories').insert(initialStoreCats.map(name => ({ name }))).select();
        if (newCats) setProductCategories(newCats);
      }

      // Fetch User Specific Data if logged in
      if (session?.user) {
        // Favorites
        const { data: favData } = await supabase.from('store_favorites').select('product_id').eq('user_id', session.user.id);
        setFavorites(favData?.map(f => f.product_id) || []);

        // Profile
        const { data: profileData } = await supabase.from('customer_profiles').select('*').eq('user_id', session.user.id).single();
        if (profileData) {
          setCustomerProfile({
            ...profileData,
            userId: profileData.user_id,
            avatarUrl: profileData.avatar_url
          });
        } else {
          // Create basic profile if doesn't exist
          const newProfile = {
            user_id: session.user.id,
            name: session.user.user_metadata?.name || session.user.email?.split('@')[0] || 'Cliente',
            email: session.user.email || ''
          };
          const { data: createdProfile } = await supabase.from('customer_profiles').insert([newProfile]).select().single();
          if (createdProfile) {
            setCustomerProfile({
              ...createdProfile,
              userId: createdProfile.user_id,
              avatarUrl: createdProfile.avatar_url
            });
          }
        }

        // Orders
        const { data: orderData, error: orderError } = await supabase.from('store_orders').select('*, items:store_order_items(*)').eq('user_id', session.user.id).order('created_at', { ascending: false });

        if (orderError) {
          console.error("Error fetching orders:", orderError);
        } else {
          setUserOrders(orderData?.map(o => ({
            ...o,
            userId: o.user_id,
            date: o.created_at,
            items: (o.items || []).map((i: any) => ({
              ...i,
              productId: i.product_id,
              productName: i.product_name,
              imageUrl: i.image_url
            }))
          })) || []);
        }
      }

    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
    });

    const authListener = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    fetchData();

    return () => {
      if (authListener && authListener.data && authListener.data.subscription) {
        authListener.data.subscription.unsubscribe();
      }
    };
  }, []);

  const addLead = async (leadData: Omit<Lead, 'id' | 'date' | 'status'>) => {
    const { error } = await supabase.from('leads').insert([leadData]);
    if (error) console.error('Add lead error:', error);
    else fetchData();
  };

  const updateLeadStatus = async (id: string, status: LeadStatus) => {
    const { error } = await supabase.from('leads').update({ status }).eq('id', id);
    if (error) console.error('Update lead error:', error);
    else fetchData();
  };

  const deleteLead = async (id: string) => {
    await supabase.from('leads').delete().eq('id', id);
    fetchData();
  };

  const addSolution = async (item: Omit<Solution, 'id' | 'sortOrder'>) => {
    // Get current max sort_order
    const maxOrder = solutions.length > 0 ? Math.max(...solutions.map(s => s.sortOrder)) : 0;

    const { error } = await supabase.from('solutions').insert([{
      name: item.name,
      category: item.category,
      type: item.type,
      target_audience: item.targetAudience,
      description: item.description,
      features: item.features,
      image_url: item.imageUrl,
      slug: item.slug,
      link: item.link,
      button_text: item.buttonText,
      sort_order: maxOrder + 1
    }]);
    if (error) console.error('Add solution error:', error);
    else fetchData();
  };

  const updateSolution = async (item: Solution) => {
    const { error } = await supabase.from('solutions').update({
      name: item.name,
      category: item.category,
      type: item.type,
      target_audience: item.targetAudience,
      description: item.description,
      features: item.features,
      image_url: item.imageUrl,
      slug: item.slug,
      link: item.link,
      button_text: item.buttonText,
      sort_order: item.sortOrder
    }).eq('id', item.id);
    if (error) console.error('Update solution error:', error);
    else fetchData();
  };

  const deleteSolution = async (id: string) => {
    await supabase.from('solutions').delete().eq('id', id);
    fetchData();
  };

  const updateSolutionOrder = async (id1: string, order1: number, id2: string, order2: number) => {
    const { error: error1 } = await supabase.from('solutions').update({ sort_order: order2 }).eq('id', id1);
    const { error: error2 } = await supabase.from('solutions').update({ sort_order: order1 }).eq('id', id2);

    if (error1 || error2) console.error('Reorder solutions error:', error1 || error2);
    else fetchData();
  };

  const addProduct = async (item: Omit<Product, 'id'>) => {
    await supabase.from('products').insert([{
      name: item.name,
      description: item.description,
      price: item.price,
      image_url: item.imageUrl,
      affiliate_link: item.affiliateLink,
      marketplace: item.marketplace,
      product_type: item.productType
    }]);
    fetchData();
  };

  const updateProduct = async (item: Product) => {
    await supabase.from('products').update({
      name: item.name,
      description: item.description,
      price: item.price,
      image_url: item.imageUrl,
      affiliate_link: item.affiliateLink,
      marketplace: item.marketplace,
      product_type: item.productType
    }).eq('id', item.id);
    fetchData();
  };

  const deleteProduct = async (id: string) => {
    await supabase.from('products').delete().eq('id', id);
    fetchData();
  };

  const addPost = async (item: Omit<BlogPost, 'id'>) => {
    await supabase.from('posts').insert([{
      title: item.title,
      slug: item.slug,
      excerpt: item.excerpt,
      content: item.content,
      cover_image: item.coverImage,
      tags: item.tags,
      status: item.status,
      linked_product_ids: item.linkedProductIds
    }]);
    fetchData();
  };

  const updatePost = async (item: BlogPost) => {
    await supabase.from('posts').update({
      title: item.title,
      slug: item.slug,
      excerpt: item.excerpt,
      content: item.content,
      cover_image: item.coverImage,
      tags: item.tags,
      status: item.status,
      linked_product_ids: item.linkedProductIds
    }).eq('id', item.id);
    fetchData();
  };

  const deletePost = async (id: string) => {
    await supabase.from('posts').delete().eq('id', id);
    fetchData();
  };

  const addTask = async (task: Omit<Task, 'id' | 'completed'>) => {
    await supabase.from('tasks').insert([{
      title: task.title,
      category_id: task.categoryId,
      due_date: task.dueDate
    }]);
    fetchData();
  };

  const updateTask = async (task: Task) => {
    await supabase.from('tasks').update({
      title: task.title,
      category_id: task.categoryId,
      due_date: task.dueDate,
      completed: task.completed
    }).eq('id', task.id);
    fetchData();
  };

  const toggleTask = async (id: string, completed: boolean) => {
    await supabase.from('tasks').update({ completed: !completed }).eq('id', id);
    fetchData();
  };

  const deleteTask = async (id: string) => {
    await supabase.from('tasks').delete().eq('id', id);
    fetchData();
  };

  const addTaskCategory = async (category: Omit<TaskCategory, 'id'>) => {
    await supabase.from('task_categories').insert([category]);
    fetchData();
  };

  const deleteTaskCategory = async (id: string) => {
    await supabase.from('task_categories').delete().eq('id', id);
    fetchData();
  };

  const updateSiteSettings = async (settings: SiteSettings) => {
    const { error } = await supabase.from('site_settings').update({
      logo_url: settings.logoUrl,
      site_name: settings.siteName,
      instagram_handle: settings.instagramHandle,
      instagram_api_url: settings.instagramApiUrl
    }).eq('id', (await supabase.from('site_settings').select('id').single()).data?.id);
    if (!error) fetchData();
  };

  const addInstagramPost = async (post: Omit<InstagramPost, 'id' | 'sortOrder'>) => {
    const maxOrder = instagramPosts.length > 0 ? Math.max(...instagramPosts.map(p => p.sortOrder)) : 0;
    const { error } = await supabase.from('instagram_posts').insert([{
      image_url: post.imageUrl,
      instagram_link: post.instagramLink,
      sort_order: maxOrder + 1
    }]);
    if (!error) fetchData();
  };

  const deleteInstagramPost = async (id: string) => {
    const { error } = await supabase.from('instagram_posts').delete().eq('id', id);
    if (!error) fetchData();
  };

  const reorderInstagramPosts = async (id1: string, order1: number, id2: string, order2: number) => {
    await supabase.from('instagram_posts').update({ sort_order: order2 }).eq('id', id1);
    await supabase.from('instagram_posts').update({ sort_order: order1 }).eq('id', id2);
    fetchData();
  };

  const addStoreProduct = async (item: Omit<StoreProduct, 'id'>) => {
    const { error } = await supabase.from('store_products').insert([{
      name: item.name,
      description: item.description,
      price: item.price,
      image_url: item.imageUrl,
      category: item.category,
      stock: item.stock,
      features: item.features,
      linked_service_id: item.linkedServiceId
    }]);

    const newProduct = { ...item, id: Math.random().toString(36).substr(2, 9) };
    const updatedList = [...storeProducts, newProduct];
    setStoreProducts(updatedList);
    localStorage.setItem('automattus_store_products', JSON.stringify(updatedList));

    if (error) {
      console.error('Add store product error (Supabase):', error);
    } else {
      fetchData();
    }
  };

  const updateStoreProduct = async (item: StoreProduct) => {
    const { error } = await supabase.from('store_products').update({
      name: item.name,
      description: item.description,
      price: item.price,
      image_url: item.imageUrl,
      category: item.category,
      stock: item.stock,
      features: item.features,
      linked_service_id: item.linkedServiceId
    }).eq('id', item.id);

    const updatedList = storeProducts.map(p => p.id === item.id ? item : p);
    setStoreProducts(updatedList);
    localStorage.setItem('automattus_store_products', JSON.stringify(updatedList));

    if (error) {
      console.error('Update store product error (Supabase):', error);
    } else {
      fetchData();
    }
  };

  const deleteStoreProduct = async (id: string) => {
    const { error } = await supabase.from('store_products').delete().eq('id', id);

    const updatedList = storeProducts.filter(p => p.id !== id);
    setStoreProducts(updatedList);
    localStorage.setItem('automattus_store_products', JSON.stringify(updatedList));

    if (error) {
      console.error('Delete store product error (Supabase):', error);
    } else {
      fetchData();
    }
  };

  const addProductCategory = async (name: string) => {
    const { error } = await supabase.from('product_categories').insert([{ name }]);
    if (!error) fetchData();
  };

  const updateProductCategory = async (category: ProductCategory) => {
    const { error } = await supabase.from('product_categories').update({ name: category.name }).eq('id', category.id);
    if (!error) fetchData();
  };

  const deleteProductCategory = async (id: string) => {
    const { error } = await supabase.from('product_categories').delete().eq('id', id);
    if (!error) fetchData();
  };

  const addStoreService = async (item: Omit<StoreService, 'id'>) => {
    const { error } = await supabase.from('store_services').insert([item]);
    if (!error) fetchData();
  };

  const updateStoreService = async (item: StoreService) => {
    const { error } = await supabase.from('store_services').update(item).eq('id', item.id);
    if (!error) fetchData();
  };

  const deleteStoreService = async (id: string) => {
    const { error } = await supabase.from('store_services').delete().eq('id', id);
    if (!error) fetchData();
  };

  const addToCart = (product: StoreProduct) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.id !== productId));
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart(prev => prev.map(item => item.id === productId ? { ...item, quantity } : item));
  };

  const clearCart = () => setCart([]);

  const toggleFavorite = async (productId: string) => {
    if (!session?.user) return;
    const isFav = favorites.includes(productId);
    if (isFav) {
      await supabase.from('store_favorites').delete().eq('user_id', session.user.id).eq('product_id', productId);
      setFavorites(prev => prev.filter(id => id !== productId));
    } else {
      await supabase.from('store_favorites').insert([{ user_id: session.user.id, product_id: productId }]);
      setFavorites(prev => [...prev, productId]);
    }
  };

  const updateCustomerProfile = async (profileUpdate: Partial<CustomerProfile>) => {
    if (!session?.user || !customerProfile) return;
    const { error } = await supabase.from('customer_profiles').update({
      name: profileUpdate.name,
      phone: profileUpdate.phone,
      address: profileUpdate.address,
      avatar_url: profileUpdate.avatarUrl
    }).eq('user_id', session.user.id);
    if (!error) fetchData();
  };

  const createOrder = async (orderData: Omit<Order, 'id' | 'date' | 'status'>) => {
    if (!session?.user) throw new Error("Usuário não autenticado");

    // Create order
    const { data: order, error: orderError } = await supabase.from('store_orders').insert([{
      user_id: session.user.id,
      total: orderData.total,
      shipping_address: orderData.shippingAddress,
      status: 'Pendente'
    }]).select().single();

    if (orderError) throw orderError;

    // Create items
    const itemsToInsert = orderData.items.map(item => ({
      order_id: order.id,
      product_id: item.productId,
      product_name: item.productName,
      quantity: item.quantity,
      price: item.price,
      image_url: item.imageUrl
    }));

    const { error: itemsError } = await supabase.from('store_order_items').insert(itemsToInsert);
    if (itemsError) throw itemsError;

    fetchData();
    return order.id;
  };

  const logout = async () => {
    await supabase.auth.signOut();
  };

  return (
    <StoreContext.Provider value={{
      solutions, products, leads, posts, siteSettings, tasks, taskCategories, instagramPosts, loading,
      addLead, updateLeadStatus, deleteLead,
      addSolution, updateSolution, deleteSolution, updateSolutionOrder,
      addProduct, updateProduct, deleteProduct,
      addPost, updatePost, deletePost,
      addTask, updateTask, toggleTask, deleteTask,
      addTaskCategory, deleteTaskCategory,
      updateSiteSettings,
      addInstagramPost, deleteInstagramPost, reorderInstagramPosts,
      storeProducts, cart, addToCart, removeFromCart, updateCartQuantity, clearCart,
      addStoreProduct, updateStoreProduct, deleteStoreProduct,
      storeServices, addStoreService, updateStoreService, deleteStoreService,
      productCategories, addProductCategory, updateProductCategory, deleteProductCategory,
      isAuthenticated, logout, session,
      favorites, toggleFavorite, userOrders, customerProfile, updateCustomerProfile, createOrder
    }}>
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) throw new Error("useStore must be used within StoreProvider");
  return context;
};