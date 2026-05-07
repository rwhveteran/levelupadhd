import { useState, useEffect } from 'react';
import { Plus, TrendingUp, Activity } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';

interface Category {
  id: string;
  name: string;
  primary_focus: string;
  description: string;
  display_order: number;
}

interface Marker {
  id: string;
  category_id: string;
  marker_id: string;
  name: string;
  description: string;
  base_score: number;
}

interface MarkerLog {
  id: string;
  marker_id: string;
  intensity: number;
  notes: string;
  logged_at: string;
}

export default function Markers() {
  const { user } = useAuth();
  const [categories, setCategories] = useState<Category[]>([]);
  const [markers, setMarkers] = useState<Marker[]>([]);
  const [markerLogs, setMarkerLogs] = useState<MarkerLog[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [showLogModal, setShowLogModal] = useState(false);
  const [selectedMarker, setSelectedMarker] = useState<Marker | null>(null);
  const [intensity, setIntensity] = useState(5);
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    await Promise.all([
      loadCategories(),
      loadMarkers(),
      loadMarkerLogs()
    ]);
    setLoading(false);
  };

  const loadCategories = async () => {
    const { data } = await supabase
      .from('marker_categories')
      .select('*')
      .order('display_order');
    if (data) setCategories(data);
  };

  const loadMarkers = async () => {
    const { data } = await supabase
      .from('markers')
      .select('*')
      .order('marker_id');
    if (data) setMarkers(data);
  };

  const loadMarkerLogs = async () => {
    if (!user) return;
    const today = new Date().toISOString().split('T')[0];
    const { data } = await supabase
      .from('marker_logs')
      .select('*')
      .eq('user_id', user.id)
      .gte('logged_at', `${today}T00:00:00`)
      .order('logged_at', { ascending: false });
    if (data) setMarkerLogs(data);
  };

  const handleLogMarker = async () => {
    if (!user || !selectedMarker) return;

    const { error } = await supabase
      .from('marker_logs')
      .insert({
        user_id: user.id,
        marker_id: selectedMarker.id,
        intensity,
        notes,
        logged_at: new Date().toISOString()
      });

    if (!error) {
      setShowLogModal(false);
      setSelectedMarker(null);
      setIntensity(5);
      setNotes('');
      loadMarkerLogs();
    }
  };

  const openLogModal = (marker: Marker) => {
    setSelectedMarker(marker);
    setShowLogModal(true);
  };

  const todayLogsCount = markerLogs.length;
  const avgIntensity = markerLogs.length > 0
    ? Math.round(markerLogs.reduce((sum, log) => sum + log.intensity, 0) / markerLogs.length)
    : 0;

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-gray-400">Loading markers...</div>
      </div>
    );
  }

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">ADHD Marker System</h1>
        <p className="text-gray-400">Track behavioral patterns and detect drift in real-time</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="bg-[#15151f] border border-white/10 rounded-lg p-6">
          <div className="flex items-center gap-3 mb-2">
            <Activity className="text-blue-400" size={20} />
            <span className="text-gray-400 text-sm">Today's Logs</span>
          </div>
          <div className="text-3xl font-bold text-white">{todayLogsCount}</div>
        </div>

        <div className="bg-[#15151f] border border-white/10 rounded-lg p-6">
          <div className="flex items-center gap-3 mb-2">
            <TrendingUp className="text-purple-400" size={20} />
            <span className="text-gray-400 text-sm">Avg Intensity</span>
          </div>
          <div className="text-3xl font-bold text-white">{avgIntensity}/10</div>
        </div>

        <div className="bg-[#15151f] border border-white/10 rounded-lg p-6">
          <div className="flex items-center gap-3 mb-2">
            <Activity className="text-green-400" size={20} />
            <span className="text-gray-400 text-sm">Categories</span>
          </div>
          <div className="text-3xl font-bold text-white">{categories.length}</div>
        </div>
      </div>

      <div className="mb-6">
        <div className="flex gap-2 flex-wrap">
          <button
            onClick={() => setSelectedCategory(null)}
            className={`px-4 py-2 rounded-lg transition ${
              selectedCategory === null
                ? 'bg-gradient-to-r from-[#8b5cf6] to-[#c084fc] text-white'
                : 'bg-white/5 text-gray-400 hover:bg-white/10'
            }`}
          >
            All Categories
          </button>
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-lg transition ${
                selectedCategory === cat.id
                  ? 'bg-gradient-to-r from-[#8b5cf6] to-[#c084fc] text-white'
                  : 'bg-white/5 text-gray-400 hover:bg-white/10'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-6">
        {categories.map(category => {
          const categoryMarkers = markers.filter(m => m.category_id === category.id);
          if (selectedCategory && selectedCategory !== category.id) return null;

          return (
            <div key={category.id} className="bg-[#15151f] border border-white/10 rounded-lg p-6">
              <div className="mb-4">
                <h2 className="text-xl font-bold text-white mb-1">{category.name}</h2>
                <p className="text-sm text-gray-400">{category.description}</p>
                <p className="text-xs text-gray-500 mt-1">Focus: {category.primary_focus}</p>
              </div>

              <div className="space-y-2">
                {categoryMarkers.map(marker => {
                  const loggedToday = markerLogs.some(log => log.marker_id === marker.id);
                  return (
                    <div
                      key={marker.id}
                      className="flex items-center justify-between p-4 bg-white/5 rounded-lg hover:bg-white/10 transition"
                    >
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-gray-500 font-mono">{marker.marker_id}</span>
                          <span className="text-white font-medium">{marker.name}</span>
                          {loggedToday && (
                            <span className="text-xs bg-green-500/20 text-green-400 px-2 py-1 rounded">
                              Logged
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-gray-400 mt-1">{marker.description}</p>
                      </div>
                      <button
                        onClick={() => openLogModal(marker)}
                        className="ml-4 p-2 bg-gradient-to-r from-[#8b5cf6] to-[#c084fc] rounded-lg hover:opacity-90 transition"
                      >
                        <Plus size={20} className="text-white" />
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {showLogModal && selectedMarker && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-[#15151f] border border-white/10 rounded-lg p-6 max-w-md w-full">
            <h3 className="text-xl font-bold text-white mb-4">Log Marker</h3>

            <div className="mb-4">
              <p className="text-gray-400 text-sm mb-1">{selectedMarker.marker_id}</p>
              <p className="text-white font-medium">{selectedMarker.name}</p>
            </div>

            <div className="mb-4">
              <label className="text-gray-400 text-sm block mb-2">
                Intensity (1-10): {intensity}
              </label>
              <input
                type="range"
                min="1"
                max="10"
                value={intensity}
                onChange={(e) => setIntensity(Number(e.target.value))}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>Mild</span>
                <span>Severe</span>
              </div>
            </div>

            <div className="mb-6">
              <label className="text-gray-400 text-sm block mb-2">Notes (optional)</label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Any additional context..."
                className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-600 outline-none focus:border-purple-500 resize-none"
                rows={3}
              />
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => {
                  setShowLogModal(false);
                  setSelectedMarker(null);
                  setIntensity(5);
                  setNotes('');
                }}
                className="flex-1 px-4 py-2 bg-white/5 text-gray-400 rounded-lg hover:bg-white/10 transition"
              >
                Cancel
              </button>
              <button
                onClick={handleLogMarker}
                className="flex-1 px-4 py-2 bg-gradient-to-r from-[#8b5cf6] to-[#c084fc] text-white rounded-lg hover:opacity-90 transition"
              >
                Log Marker
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
