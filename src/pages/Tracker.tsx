import { useState, useEffect } from 'react';
import { Lightbulb, Brain, Trash2 } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';

interface Idea {
  id: string;
  content: string;
  created_at: string;
}

interface Thought {
  id: string;
  content: string;
  created_at: string;
}

export default function Tracker() {
  const [idea, setIdea] = useState('');
  const [thought, setThought] = useState('');
  const [ideas, setIdeas] = useState<Idea[]>([]);
  const [thoughts, setThoughts] = useState<Thought[]>([]);
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const { data: ideasData } = await supabase
      .from('ideas')
      .select('*')
      .order('created_at', { ascending: false });

    const { data: thoughtsData } = await supabase
      .from('thoughts')
      .select('*')
      .order('created_at', { ascending: false });

    if (ideasData) setIdeas(ideasData);
    if (thoughtsData) setThoughts(thoughtsData);
  };

  const saveIdea = async () => {
    if (!idea.trim() || !user) return;
    setLoading(true);

    const { error } = await supabase
      .from('ideas')
      .insert([{ content: idea, user_id: user.id }]);

    if (!error) {
      setIdea('');
      await loadData();
    }
    setLoading(false);
  };

  const saveThought = async () => {
    if (!thought.trim() || !user) return;
    setLoading(true);

    const { error } = await supabase
      .from('thoughts')
      .insert([{ content: thought, user_id: user.id }]);

    if (!error) {
      setThought('');
      await loadData();
    }
    setLoading(false);
  };

  const deleteIdea = async (id: string) => {
    await supabase.from('ideas').delete().eq('id', id);
    await loadData();
  };

  const deleteThought = async (id: string) => {
    await supabase.from('thoughts').delete().eq('id', id);
    await loadData();
  };

  return (
    <main className="flex-1 p-8 text-white overflow-y-auto">
      <h1 className="text-3xl font-bold mb-8">Tracker</h1>

      <div className="grid grid-cols-2 gap-8">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Lightbulb className="text-yellow-400" size={24} />
            <h2 className="text-xl font-semibold">Ideas</h2>
          </div>

          <textarea
            placeholder="New idea..."
            value={idea}
            onChange={(e) => setIdea(e.target.value)}
            className="w-full p-4 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 outline-none focus:border-purple-500 resize-none h-32 mb-4"
          />

          <button
            onClick={saveIdea}
            disabled={loading || !idea.trim()}
            className="px-6 py-2 bg-gradient-to-r from-[#8b5cf6] to-[#c084fc] rounded-lg font-medium hover:opacity-90 transition disabled:opacity-50"
          >
            Save Idea
          </button>

          <div className="mt-6 space-y-3">
            {ideas.map((item) => (
              <div
                key={item.id}
                className="bg-white/5 border border-white/10 rounded-lg p-4 flex justify-between items-start gap-3"
              >
                <p className="text-gray-300 flex-1">{item.content}</p>
                <button
                  onClick={() => deleteIdea(item.id)}
                  className="text-gray-400 hover:text-red-400 transition"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-center gap-2 mb-4">
            <Brain className="text-purple-400" size={24} />
            <h2 className="text-xl font-semibold">Thoughts</h2>
          </div>

          <textarea
            placeholder="New thought..."
            value={thought}
            onChange={(e) => setThought(e.target.value)}
            className="w-full p-4 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 outline-none focus:border-purple-500 resize-none h-32 mb-4"
          />

          <button
            onClick={saveThought}
            disabled={loading || !thought.trim()}
            className="px-6 py-2 bg-gradient-to-r from-[#8b5cf6] to-[#c084fc] rounded-lg font-medium hover:opacity-90 transition disabled:opacity-50"
          >
            Save Thought
          </button>

          <div className="mt-6 space-y-3">
            {thoughts.map((item) => (
              <div
                key={item.id}
                className="bg-white/5 border border-white/10 rounded-lg p-4 flex justify-between items-start gap-3"
              >
                <p className="text-gray-300 flex-1">{item.content}</p>
                <button
                  onClick={() => deleteThought(item.id)}
                  className="text-gray-400 hover:text-red-400 transition"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
