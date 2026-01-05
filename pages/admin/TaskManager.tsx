import React, { useState } from 'react';
import { useStore } from '../../context/Store';
import { CheckSquare, Tag, Plus, Trash2, Calendar, Folder, Edit2, X, Save } from 'lucide-react';
import { Task, TaskCategory } from '../../types';

const TaskManager: React.FC = () => {
  const { tasks, taskCategories, addTask, updateTask, toggleTask, deleteTask, addTaskCategory, deleteTaskCategory } = useStore();
  const [activeTab, setActiveTab] = useState<'tasks' | 'tags'>('tasks');
  
  // State for editing
  const [editingTaskId, setEditingTaskId] = useState<string | null>(null);

  // Forms
  const [taskForm, setTaskForm] = useState<Partial<Task>>({ title: '', categoryId: '', dueDate: '' });
  const [tagForm, setTagForm] = useState<Partial<TaskCategory>>({ name: '', color: 'bg-blue-500' });

  // Colors available for tags
  const colors = [
    'bg-red-500', 'bg-orange-500', 'bg-amber-500', 'bg-yellow-500', 
    'bg-lime-500', 'bg-green-500', 'bg-emerald-500', 'bg-teal-500', 
    'bg-cyan-500', 'bg-sky-500', 'bg-blue-500', 'bg-indigo-500', 
    'bg-violet-500', 'bg-purple-500', 'bg-fuchsia-500', 'bg-pink-500', 
    'bg-rose-500', 'bg-slate-500'
  ];

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if(!taskForm.title) return;
    
    if (editingTaskId) {
      const existingTask = tasks.find(t => t.id === editingTaskId);
      if (existingTask) {
        updateTask({
          ...existingTask,
          title: taskForm.title,
          categoryId: taskForm.categoryId || (taskCategories[0]?.id || ''),
          dueDate: taskForm.dueDate || new Date().toISOString().split('T')[0]
        });
      }
      setEditingTaskId(null);
    } else {
      addTask({
          id: crypto.randomUUID(),
          title: taskForm.title,
          categoryId: taskForm.categoryId || (taskCategories[0]?.id || ''),
          completed: false,
          dueDate: taskForm.dueDate || new Date().toISOString().split('T')[0]
      });
    }
    setTaskForm({ title: '', categoryId: '', dueDate: '' });
  };

  const handleEditTask = (task: Task) => {
    setEditingTaskId(task.id);
    setTaskForm({
      title: task.title,
      categoryId: task.categoryId,
      dueDate: task.dueDate
    });
    // Scroll to form on mobile
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelEdit = () => {
    setEditingTaskId(null);
    setTaskForm({ title: '', categoryId: '', dueDate: '' });
  };

  const handleAddTag = (e: React.FormEvent) => {
    e.preventDefault();
    if(!tagForm.name) return;

    addTaskCategory({
        id: crypto.randomUUID(),
        name: tagForm.name,
        color: tagForm.color || 'bg-blue-500'
    });
    setTagForm({ name: '', color: 'bg-blue-500' });
  };

  return (
    <div className="space-y-6">
       <div className="flex justify-between items-center">
        <div>
            <h1 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
                <CheckSquare className="text-blue-600" /> Gerenciador de Tarefas
            </h1>
            <p className="text-slate-500">Organize suas atividades e categorize com tags personalizadas.</p>
        </div>
        <div className="flex bg-white rounded-lg p-1 shadow-sm border border-slate-200">
          <button
            onClick={() => setActiveTab('tasks')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors flex items-center gap-2 ${activeTab === 'tasks' ? 'bg-blue-100 text-blue-700' : 'text-slate-600 hover:text-slate-900'}`}
          >
            <CheckSquare size={16} /> Minhas Tarefas
          </button>
          <button
            onClick={() => setActiveTab('tags')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors flex items-center gap-2 ${activeTab === 'tags' ? 'bg-blue-100 text-blue-700' : 'text-slate-600 hover:text-slate-900'}`}
          >
            <Tag size={16} /> Categorias (Tags)
          </button>
        </div>
      </div>

      {activeTab === 'tasks' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Task Form */}
            <div className={`bg-white p-6 rounded-xl shadow-sm border h-fit transition-colors ${editingTaskId ? 'border-blue-500 ring-2 ring-blue-100' : 'border-slate-200'}`}>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-slate-900">
                    {editingTaskId ? 'Editar Tarefa' : 'Nova Tarefa'}
                  </h3>
                  {editingTaskId && (
                    <button onClick={handleCancelEdit} className="text-slate-400 hover:text-slate-600 p-1">
                      <X size={18} />
                    </button>
                  )}
                </div>
                <form onSubmit={handleAddTask} className="space-y-4">
                    <input 
                        type="text" 
                        placeholder="O que precisa ser feito?"
                        className="w-full p-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                        value={taskForm.title}
                        onChange={e => setTaskForm({...taskForm, title: e.target.value})}
                    />
                    <div className="flex gap-2">
                        <select
                            className="flex-1 p-2.5 border border-slate-300 rounded-lg outline-none bg-white text-sm focus:ring-2 focus:ring-blue-500"
                            value={taskForm.categoryId}
                            onChange={e => setTaskForm({...taskForm, categoryId: e.target.value})}
                        >
                            <option value="" disabled>Selecione uma Tag</option>
                            {taskCategories.map(cat => (
                                <option key={cat.id} value={cat.id}>{cat.name}</option>
                            ))}
                        </select>
                        <input 
                            type="date" 
                            className="w-36 p-2.5 border border-slate-300 rounded-lg outline-none text-sm text-slate-600 focus:ring-2 focus:ring-blue-500"
                            value={taskForm.dueDate}
                            onChange={e => setTaskForm({...taskForm, dueDate: e.target.value})}
                        />
                    </div>
                    <button 
                      type="submit" 
                      className={`w-full text-white font-bold py-3 rounded-lg transition-all flex items-center justify-center gap-2 shadow-md ${editingTaskId ? 'bg-blue-600 hover:bg-blue-700' : 'bg-slate-900 hover:bg-slate-800'}`}
                    >
                        {editingTaskId ? <Save size={18} /> : <Plus size={18} />}
                        {editingTaskId ? 'Salvar Alterações' : 'Adicionar Tarefa'}
                    </button>
                    {editingTaskId && (
                      <button 
                        type="button" 
                        onClick={handleCancelEdit}
                        className="w-full bg-slate-100 text-slate-600 font-bold py-2.5 rounded-lg hover:bg-slate-200 transition-colors text-sm"
                      >
                        Cancelar Edição
                      </button>
                    )}
                </form>
            </div>

            {/* Task List */}
            <div className="lg:col-span-2 space-y-4">
                 {tasks.length === 0 ? (
                     <div className="bg-white p-12 rounded-xl text-center text-slate-400 border border-dashed border-slate-300">
                         <CheckSquare size={48} className="mx-auto mb-2 opacity-20" />
                         <p>Nenhuma tarefa pendente. Adicione uma nova ao lado.</p>
                     </div>
                 ) : (
                    tasks.map(task => {
                        const category = taskCategories.find(c => c.id === task.categoryId);
                        const isEditing = editingTaskId === task.id;
                        return (
                            <div key={task.id} className={`bg-white p-4 rounded-xl border flex items-center justify-between transition-all ${task.completed ? 'opacity-60 bg-slate-50' : 'border-slate-200 shadow-sm'} ${isEditing ? 'border-blue-400 ring-2 ring-blue-50 bg-blue-50/20' : ''}`}>
                                <div className="flex items-center gap-4">
                                    <input 
                                        type="checkbox" 
                                        checked={task.completed}
                                        onChange={() => toggleTask(task.id)}
                                        className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500 cursor-pointer"
                                    />
                                    <div>
                                        <p className={`font-medium ${task.completed ? 'line-through text-slate-400' : 'text-slate-900'}`}>
                                            {task.title}
                                        </p>
                                        <div className="flex items-center gap-3 mt-1">
                                            {category && (
                                                <span className={`text-[10px] font-bold text-white px-2 py-0.5 rounded-full ${category.color}`}>
                                                    {category.name}
                                                </span>
                                            )}
                                            {task.dueDate && (
                                                <span className="text-xs text-slate-400 flex items-center">
                                                    <Calendar size={12} className="mr-1"/> {task.dueDate}
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2">
                                  {!task.completed && (
                                    <button 
                                      onClick={() => handleEditTask(task)} 
                                      className={`p-2 rounded-lg transition-colors ${isEditing ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-blue-600 hover:bg-blue-50'}`}
                                      title="Editar Tarefa"
                                    >
                                      <Edit2 size={18} />
                                    </button>
                                  )}
                                  <button 
                                    onClick={() => deleteTask(task.id)} 
                                    className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                                    title="Excluir Tarefa"
                                  >
                                    <Trash2 size={18} />
                                  </button>
                                </div>
                            </div>
                        );
                    })
                 )}
            </div>
        </div>
      )}

      {activeTab === 'tags' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 h-fit">
                <h3 className="font-bold text-slate-900 mb-4">Criar Nova Categoria</h3>
                <form onSubmit={handleAddTag} className="space-y-4">
                    <div>
                        <label className="block text-sm font-bold text-slate-700 mb-1">Nome da Tag</label>
                        <input 
                            type="text" 
                            className="w-full p-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
                            placeholder="Ex: Reunião, Urgente, Financeiro"
                            value={tagForm.name}
                            onChange={e => setTagForm({...tagForm, name: e.target.value})}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-bold text-slate-700 mb-2">Cor da Etiqueta</label>
                        <div className="flex flex-wrap gap-2">
                            {colors.map(color => (
                                <button
                                    key={color}
                                    type="button"
                                    onClick={() => setTagForm({...tagForm, color})}
                                    className={`w-8 h-8 rounded-full transition-transform ${color} ${tagForm.color === color ? 'ring-2 ring-offset-2 ring-slate-400 scale-110' : 'hover:scale-105'}`}
                                />
                            ))}
                        </div>
                    </div>
                    <button type="submit" className="w-full bg-slate-900 text-white font-bold py-2 rounded-md hover:bg-slate-800 transition-colors flex items-center justify-center gap-2">
                        <Plus size={18} /> Criar Tag
                    </button>
                </form>
            </div>

            <div className="space-y-3">
                <h3 className="font-bold text-slate-900 mb-2">Tags Existentes</h3>
                {taskCategories.map(cat => (
                    <div key={cat.id} className="bg-white p-4 rounded-lg border border-slate-100 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className={`w-4 h-4 rounded-full ${cat.color}`}></div>
                            <span className="font-medium text-slate-700">{cat.name}</span>
                        </div>
                        <div className="flex items-center gap-4">
                            <span className="text-xs text-slate-400 bg-slate-50 px-2 py-1 rounded">
                                {tasks.filter(t => t.categoryId === cat.id).length} tarefas
                            </span>
                            <button onClick={() => deleteTaskCategory(cat.id)} className="text-slate-300 hover:text-red-500">
                                <Trash2 size={16} />
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
      )}
    </div>
  );
};

export default TaskManager;