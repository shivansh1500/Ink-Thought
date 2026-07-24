import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Github, Twitter, Linkedin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="mt-20 border-t border-slate-200/60 dark:border-slate-800/60 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Col 1: Brand Info */}
          <div className="md:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-light-primary to-amber-500 dark:from-dark-primary dark:to-amber-400 flex items-center justify-center text-white dark:text-slate-900 font-bold text-lg shadow-sm">
                I
              </div>
              <span className="font-heading font-extrabold text-xl tracking-tight text-slate-900 dark:text-slate-100">
                Ink <span className="text-light-primary dark:text-dark-primary">&</span> Thought
              </span>
            </Link>
            <p className="text-sm text-slate-600 dark:text-slate-400 max-w-sm leading-relaxed">
              A minimalist, production-grade publishing platform designed for developers and writers to share insights, stories, and ideas.
            </p>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-slate-100">Navigation</h4>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <Link to="/" className="hover:text-light-primary dark:hover:text-dark-primary transition-colors">
                  Explore Stories
                </Link>
              </li>
              <li>
                <Link to="/register" className="hover:text-light-primary dark:hover:text-dark-primary transition-colors">
                  Become a Writer
                </Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-light-primary dark:hover:text-dark-primary transition-colors">
                  Sign In
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Built With */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-slate-100">Tech Stack</h4>
            <div className="flex flex-wrap gap-2">
              {['React', 'Vite', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS', 'JWT'].map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 text-xs rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-medium"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-slate-200/50 dark:border-slate-800/50 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <p className="flex items-center gap-1">
            Crafted with <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" /> for developers. &copy; {new Date().getFullYear()} Ink & Thought.
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-slate-800 dark:hover:text-slate-200 transition-colors" aria-label="Github">
              <Github className="w-4 h-4" />
            </a>
            <a href="#" className="hover:text-slate-800 dark:hover:text-slate-200 transition-colors" aria-label="Twitter">
              <Twitter className="w-4 h-4" />
            </a>
            <a href="#" className="hover:text-slate-800 dark:hover:text-slate-200 transition-colors" aria-label="Linkedin">
              <Linkedin className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
