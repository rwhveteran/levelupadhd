import { Brain, Phone, Mail, MessageCircle, HelpCircle, BookOpen, LogIn } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function TopBar() {
  return (
    <div className="bg-gradient-to-r from-amber-300 to-yellow-300 text-slate-800 px-4 py-1.5">
      <div className="max-w-7xl mx-auto flex items-center justify-between text-[10px] font-bold">

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            <Brain className="w-3 h-3" />
            <span>ADHD Next-Generation Behavioral Intelligence Platform</span>
          </div>

          <div className="hidden md:flex items-center gap-3">
            <div className="flex items-center gap-1">
              <Phone className="w-2.5 h-2.5" />
              <span>(747) 444-4808</span>
            </div>
            <div className="flex items-center gap-1">
              <Mail className="w-2.5 h-2.5" />
              <span>rwhveteran@gmail.com</span>
            </div>
          </div>
        </div>

        <nav className="hidden sm:flex items-center gap-3">
          <Link to="/contact" className="flex items-center gap-1 px-2 py-0.5 rounded hover:bg-amber-400/50 transition-colors">
            <MessageCircle className="w-2.5 h-2.5" />
            <span>Contact</span>
          </Link>
          <Link to="/help" className="flex items-center gap-1 px-2 py-0.5 rounded hover:bg-amber-400/50 transition-colors">
            <HelpCircle className="w-2.5 h-2.5" />
            <span>Get Help</span>
          </Link>
          <Link to="/adhd-guide" className="flex items-center gap-1 px-2 py-0.5 rounded hover:bg-amber-400/50 transition-colors">
            <BookOpen className="w-2.5 h-2.5" />
            <span>ADHD Guides</span>
          </Link>
          <Link to="/login" className="flex items-center gap-1 px-2 py-0.5 rounded hover:bg-amber-400/50 transition-colors">
            <LogIn className="w-2.5 h-2.5" />
            <span>Login</span>
          </Link>
        </nav>

      </div>
    </div>
  );
}
