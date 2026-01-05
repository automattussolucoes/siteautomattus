import React, { createContext, useContext, useState, useEffect } from 'react';
import { Solution, Product, Lead, BlogPost, SolutionType, SiteSettings, LeadStatus, Task, TaskCategory, InstagramPost } from '../types';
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
  isAuthenticated: boolean;
  logout: () => Promise<void>;
  session: Session | null;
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
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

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

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    fetchData();

    return () => subscription.unsubscribe();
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

  const logout = async () => {
    await supabase.auth.signOut();
  };

  return (
    <StoreContext.Provider value={{
      solutions, products, leads, posts, siteSettings, tasks, taskCategories, instagramPosts, loading,
      addLead, updateLeadStatus, deleteLead,
      addSolution, updateSolution, deleteSolution, updateSolutionOrder,
      addProduct, deleteProduct,
      addPost, updatePost, deletePost,
      addTask, updateTask, toggleTask, deleteTask,
      addTaskCategory, deleteTaskCategory,
      updateSiteSettings,
      addInstagramPost, deleteInstagramPost, reorderInstagramPosts,
      isAuthenticated, logout, session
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