import { useState, useEffect, useRef } from 'react';
import {
  Plus,
  Play,
  CheckCircle2,
  AlertTriangle,
  Brain,
  Zap,
  Timer,
  ArrowRight,
  Activity,
  ShieldAlert,
  Target,
  Repeat
} from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';

interface Task {
  id: string;
  name: string;
  completed: boolean;
  created_at: string;
  completed_at?: string | null;
  user_id: string;
}

type AlertLevel = '' | 'drift' | 'switching';

const INTERVENTION_ACTIONS = [
  'Return to current task immediately',
  'Break the task into just 1 next step',
  'Remove all visible distractions now',
  'Set a 5-minute focus timer',
  'Write only the next action you will take'
];

const DRIFT_THRESHOLD_SECONDS = 30;
const SWITCH_OVERLOAD_COUNT = 3;
const SCORE_TICK_INTERVAL = 5000;

function ScoreRing({ score }: { score: number }) {
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const progress = ((100 - score) / 100) * circumference;

  const color =
    score >= 80 ? '#22c55e' :
    score >= 60 ? '#3b82f6' :
    score >= 40 ? '#eab308' :
    score >= 20 ? '#f97316' :
    '#ef4444';

  return (
    <div className="relative flex items-center justify-center w-32 h-32">
      <svg className="w-32 h-32 -rotate-90" viewBox="0 0 128 128">
        <circle cx="64" cy="64" r={radius} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="10" />
        <circle
          cx="64" cy="64" r={radius}
          fill="none"
          stroke={color}
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={progress}
          style={{ transition: 'stroke-dashoffset 0.6s ease, stroke 0.6s ease' }}
        />
      </svg>
      <div className="absolute text-center">
        <span className="text-3xl font-bold text-white">{score}</span>
        <span className="block text-xs text-gray-500 mt-0.5">score</span>
      </div>
    </div>
  );
}

export default function BehaviorEngine() {
  const { user } = useAuth();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [newTaskName, setNewTaskName] = useState('');
  const [activeTaskId, setActiveTaskId] = useState<string | null>(null);
  const [switchCount, setSwitchCount] = useState(0);
  const [lastActionTime, setLastActionTime] = useState(Date.now());
  const [alert, setAlert] = useState<AlertLevel>('');
  const [score, setScore] = useState(100);
  const [loading, setLoading] = useState(true);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (user) loadTasks();
  }, [user]);

  const loadTasks = async () => {
    if (!user) return;
    const { data } = await supabase
      .from('engine_tasks')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false });

    if (data) setTasks(data);
    setLoading(false);
  };

  const addTask = async () => {
    const name = newTaskName.trim();
    if (!name || !user) return;

    const { data, error } = await supabase
      .from('engine_tasks')
      .insert({ name, user_id: user.id, completed: false })
      .select()
      .single();

    if (!error && data) {
      setTasks(prev => [data, ...prev]);
      setNewTaskName('');
      setLastActionTime(Date.now());
      inputRef.current?.focus();
    }
  };

  const startTask = (taskId: string) => {
    if (activeTaskId && activeTaskId !== taskId) {
      setSwitchCount(prev => prev + 1);
    }
    setActiveTaskId(taskId);
    setLastActionTime(Date.now());
    setAlert('');
  };

  const completeTask = async (taskId: string) => {
    const { error } = await supabase
      .from('engine_tasks')
      .update({ completed: true, completed_at: new Date().toISOString() })
      .eq('id', taskId);

    if (!error) {
      setTasks(prev => prev.map(t => t.id === taskId ? { ...t, completed: true } : t));
      if (activeTaskId === taskId) {
        setActiveTaskId(null);
        setSwitchCount(0);
        setAlert('');
        setScore(prev => Math.min(prev + 5, 100));
      }
    }
  };

  useEffect(() => {
    const interval = setInterval(() => {
      const idleSeconds = (Date.now() - lastActionTime) / 1000;

      if (idleSeconds > DRIFT_THRESHOLD_SECONDS && activeTaskId) {
        setAlert('drift');
        setScore(prev => Math.max(prev - 5, 0));
      }

      if (switchCount >= SWITCH_OVERLOAD_COUNT) {
        setAlert('switching');
        setScore(prev => Math.max(prev - 10, 0));
      }
    }, SCORE_TICK_INTERVAL);

    return () => clearInterval(interval);
  }, [lastActionTime, switchCount, activeTaskId]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') addTask();
  };

  const activeTask = tasks.find(t => t.id === activeTaskId);
  const pendingTasks = tasks.filter(t => !t.completed);
  const completedTasks = tasks.filter(t => t.completed);

  const severityLabel =
    score >= 80 ? { label: 'Optimal', color: 'text-green-400' } :
    score >= 60 ? { label: 'Good', color: 'text-blue-400' } :
    score >= 40 ? { label: 'Drifting', color: 'text-yellow-400' } :
    score >= 20 ? { label: 'High Risk', color: 'text-orange-400' } :
    { label: 'Critical', color: 'text-red-400' };

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Behavioral Intelligence Engine</h1>
        <p className="text-gray-400">Real-time task tracking, drift detection, and intervention system</p>
      </div>

      {/* Top metrics row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-[#15151f] border border-white/10 rounded-xl p-5 flex items-center gap-5">
          <ScoreRing score={score} />
          <div>
            <p className="text-gray-500 text-xs uppercase tracking-wide mb-1">Focus Score</p>
            <p className={`text-lg font-bold ${severityLabel.color}`}>{severityLabel.label}</p>
            <p className="text-gray-600 text-xs mt-1">Updates every 5s</p>
          </div>
        </div>

        <div className="bg-[#15151f] border border-white/10 rounded-xl p-5">
          <div className="flex items-center gap-2 mb-3">
            <Target size={16} className="text-blue-400" />
            <span className="text-gray-400 text-xs uppercase tracking-wide">Active Task</span>
          </div>
          {activeTask ? (
            <>
              <p className="text-white font-semibold text-sm leading-tight truncate">{activeTask.name}</p>
              <p className="text-blue-400 text-xs mt-2">In progress</p>
            </>
          ) : (
            <>
              <p className="text-gray-600 text-sm">None selected</p>
              <p className="text-gray-700 text-xs mt-2">Start a task below</p>
            </>
          )}
        </div>

        <div className="bg-[#15151f] border border-white/10 rounded-xl p-5">
          <div className="flex items-center gap-2 mb-3">
            <Repeat size={16} className="text-orange-400" />
            <span className="text-gray-400 text-xs uppercase tracking-wide">Task Switches</span>
          </div>
          <p className="text-4xl font-bold text-white">{switchCount}</p>
          <p className={`text-xs mt-2 ${switchCount >= SWITCH_OVERLOAD_COUNT ? 'text-red-400' : 'text-gray-600'}`}>
            {switchCount >= SWITCH_OVERLOAD_COUNT ? 'Overload detected' : `Limit: ${SWITCH_OVERLOAD_COUNT}`}
          </p>
        </div>

        <div className="bg-[#15151f] border border-white/10 rounded-xl p-5">
          <div className="flex items-center gap-2 mb-3">
            <CheckCircle2 size={16} className="text-green-400" />
            <span className="text-gray-400 text-xs uppercase tracking-wide">Completed</span>
          </div>
          <p className="text-4xl font-bold text-white">{completedTasks.length}</p>
          <p className="text-xs text-gray-600 mt-2">of {tasks.length} tasks</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Task panel */}
        <div className="lg:col-span-2 space-y-4">
          {/* Add task */}
          <div className="bg-[#15151f] border border-white/10 rounded-xl p-5">
            <h2 className="text-sm text-gray-400 uppercase tracking-wide mb-3 flex items-center gap-2">
              <Plus size={14} /> Add Task
            </h2>
            <div className="flex gap-3">
              <input
                ref={inputRef}
                value={newTaskName}
                onChange={e => setNewTaskName(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Enter a task..."
                className="flex-1 bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-white placeholder-gray-600 text-sm focus:outline-none focus:border-blue-500/60 transition"
              />
              <button
                onClick={addTask}
                className="bg-blue-600 hover:bg-blue-500 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition flex items-center gap-2"
              >
                <Plus size={15} /> Add
              </button>
            </div>
          </div>

          {/* Task list */}
          <div className="bg-[#15151f] border border-white/10 rounded-xl p-5">
            <h2 className="text-sm text-gray-400 uppercase tracking-wide mb-4 flex items-center gap-2">
              <Activity size={14} /> Pending Tasks
            </h2>
            {loading ? (
              <p className="text-gray-600 text-sm">Loading...</p>
            ) : pendingTasks.length === 0 ? (
              <div className="text-center py-8">
                <CheckCircle2 size={36} className="text-gray-700 mx-auto mb-3" />
                <p className="text-gray-600 text-sm">No pending tasks. Add one above.</p>
              </div>
            ) : (
              <div className="space-y-2">
                {pendingTasks.map(task => {
                  const isActive = task.id === activeTaskId;
                  return (
                    <div
                      key={task.id}
                      className={`flex items-center justify-between gap-3 rounded-lg px-4 py-3 border transition ${
                        isActive
                          ? 'bg-blue-600/15 border-blue-500/40'
                          : 'bg-white/[0.03] border-white/5 hover:border-white/10'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        {isActive && <div className="w-2 h-2 rounded-full bg-blue-400 shrink-0 animate-pulse" />}
                        <span className="text-white text-sm truncate">{task.name}</span>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        {!isActive && (
                          <button
                            onClick={() => startTask(task.id)}
                            className="flex items-center gap-1.5 text-xs text-blue-400 hover:text-blue-300 bg-blue-500/10 hover:bg-blue-500/20 px-3 py-1.5 rounded-lg transition"
                          >
                            <Play size={12} /> Start
                          </button>
                        )}
                        <button
                          onClick={() => completeTask(task.id)}
                          className="flex items-center gap-1.5 text-xs text-green-400 hover:text-green-300 bg-green-500/10 hover:bg-green-500/20 px-3 py-1.5 rounded-lg transition"
                        >
                          <CheckCircle2 size={12} /> Done
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Completed tasks */}
          {completedTasks.length > 0 && (
            <div className="bg-[#15151f] border border-white/10 rounded-xl p-5">
              <h2 className="text-sm text-gray-400 uppercase tracking-wide mb-4 flex items-center gap-2">
                <CheckCircle2 size={14} /> Completed
              </h2>
              <div className="space-y-2">
                {completedTasks.map(task => (
                  <div key={task.id} className="flex items-center gap-3 px-4 py-2.5 rounded-lg bg-white/[0.02] border border-white/5">
                    <CheckCircle2 size={14} className="text-green-500 shrink-0" />
                    <span className="text-gray-500 text-sm line-through">{task.name}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right column: engine status + intervention */}
        <div className="space-y-4">
          {/* Engine status */}
          <div className="bg-[#15151f] border border-white/10 rounded-xl p-5">
            <h2 className="text-sm text-gray-400 uppercase tracking-wide mb-4 flex items-center gap-2">
              <Brain size={14} /> Engine Status
            </h2>
            <div className="space-y-3">
              <StatusRow
                icon={<Timer size={14} />}
                label="Drift Detection"
                value={`>${DRIFT_THRESHOLD_SECONDS}s idle`}
                active={alert === 'drift'}
                activeColor="text-yellow-400"
              />
              <StatusRow
                icon={<Repeat size={14} />}
                label="Switch Overload"
                value={`${switchCount}/${SWITCH_OVERLOAD_COUNT} switches`}
                active={alert === 'switching'}
                activeColor="text-orange-400"
              />
              <StatusRow
                icon={<Zap size={14} />}
                label="Score Engine"
                value={`${score}/100`}
                active={false}
                activeColor="text-green-400"
              />
            </div>
          </div>

          {/* Alert + Intervention */}
          {alert ? (
            <div className="bg-[#1a1008] border border-orange-500/30 rounded-xl p-5">
              <div className="flex items-center gap-2 mb-3">
                <ShieldAlert size={18} className="text-orange-400" />
                <h2 className="text-orange-400 font-semibold text-sm">
                  {alert === 'drift' ? 'Drift Detected' : 'Task Switch Overload'}
                </h2>
              </div>
              <p className="text-gray-400 text-xs mb-4">
                {alert === 'drift'
                  ? 'You have been idle on your active task for more than 30 seconds.'
                  : 'You have switched tasks too many times. Focus is fragmenting.'}
              </p>
              <h3 className="text-white text-xs uppercase tracking-wide font-semibold mb-3">
                On-Hand 5 Actions
              </h3>
              <div className="space-y-2">
                {INTERVENTION_ACTIONS.map((action, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-2.5 bg-white/5 rounded-lg px-3 py-2.5 cursor-pointer hover:bg-white/10 transition"
                    onClick={() => {
                      setAlert('');
                      setLastActionTime(Date.now());
                    }}
                  >
                    <ArrowRight size={13} className="text-orange-400 mt-0.5 shrink-0" />
                    <span className="text-gray-300 text-xs leading-relaxed">{action}</span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="bg-[#15151f] border border-white/10 rounded-xl p-5">
              <div className="flex items-center gap-2 mb-3">
                <AlertTriangle size={16} className="text-gray-600" />
                <h2 className="text-gray-600 font-semibold text-sm">On-Hand 5 Actions</h2>
              </div>
              <p className="text-gray-700 text-xs mb-4">Intervention actions appear here when drift or overload is detected.</p>
              <div className="space-y-2">
                {INTERVENTION_ACTIONS.map((action, i) => (
                  <div key={i} className="flex items-start gap-2.5 px-3 py-2">
                    <span className="text-gray-700 text-xs w-4 shrink-0">{i + 1}.</span>
                    <span className="text-gray-700 text-xs">{action}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* How it works */}
          <div className="bg-[#15151f] border border-white/10 rounded-xl p-5">
            <h2 className="text-sm text-gray-400 uppercase tracking-wide mb-3">How It Works</h2>
            <div className="space-y-3 text-xs text-gray-500 leading-relaxed">
              <p>Add tasks, then press <span className="text-gray-300">Start</span> to activate one. The engine tracks your focus in real-time.</p>
              <p>If you go idle for <span className="text-gray-300">30+ seconds</span> or switch tasks <span className="text-gray-300">3+ times</span>, a drift alert fires and your score drops.</p>
              <p>Completing tasks restores score. The goal is to keep your score above <span className="text-gray-300">80</span>.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatusRow({
  icon,
  label,
  value,
  active,
  activeColor
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  active: boolean;
  activeColor: string;
}) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-2 text-gray-500">
        {icon}
        <span className="text-xs">{label}</span>
      </div>
      <span className={`text-xs font-medium ${active ? activeColor : 'text-gray-600'}`}>
        {value}
      </span>
    </div>
  );
}
