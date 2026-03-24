import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  CheckCircle2, 
  Zap, 
  Shield, 
  Globe, 
  BarChart3, 
  Sparkles,
  Cpu,
  Layers,
  MessageSquare
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 h-20 bg-white/80 backdrop-blur-md border-b border-outline-variant z-50 px-4 md:px-8 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
          <span className="text-white font-bold text-xl">U</span>
        </div>
        <span className="font-display font-bold text-xl tracking-tight">Unfil.ai</span>
      </div>
      
      {/* Desktop Menu */}
      <div className="hidden md:flex items-center gap-8">
        {['Features', 'Solutions', 'Pricing', 'Docs'].map((item) => (
          <a key={item} href={`#${item.toLowerCase()}`} className="text-sm font-semibold text-on-surface-variant hover:text-primary transition-colors">
            {item}
          </a>
        ))}
      </div>

      <div className="flex items-center gap-2 md:gap-4">
        <Link to="/chat" className="hidden sm:block text-sm font-semibold text-on-surface hover:text-primary transition-colors">Log In</Link>
        <Link to="/dashboard" className="bg-primary text-white px-4 md:px-5 py-2 md:py-2.5 rounded-xl font-bold text-xs md:text-sm hover:bg-primary-container transition-all shadow-lg shadow-primary/20">
          Get Started
        </Link>
        <button 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden p-2 hover:bg-surface-container rounded-lg transition-colors"
        >
          <Zap className="w-6 h-6 text-on-surface-variant" />
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-20 left-0 right-0 bg-white border-b border-outline-variant p-6 flex flex-col gap-4 md:hidden shadow-xl"
          >
            {['Features', 'Solutions', 'Pricing', 'Docs'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`} 
                onClick={() => setIsMenuOpen(false)}
                className="text-base font-bold text-on-surface-variant hover:text-primary transition-colors"
              >
                {item}
              </a>
            ))}
            <hr className="border-outline-variant" />
            <Link to="/chat" className="text-base font-bold text-on-surface hover:text-primary transition-colors">Log In</Link>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const FeatureCard = ({ icon: Icon, title, description, delay }: any) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ delay }}
    viewport={{ once: true }}
    className="p-8 bg-white border border-outline-variant rounded-3xl card-shadow group hover:border-primary transition-all"
  >
    <div className="p-3 bg-surface-container rounded-2xl w-fit group-hover:bg-primary/10 transition-colors">
      <Icon className="w-6 h-6 text-primary" />
    </div>
    <h3 className="font-display font-bold text-xl mt-6 mb-3 tracking-tight">{title}</h3>
    <p className="text-on-surface-variant text-sm leading-relaxed font-medium">{description}</p>
  </motion.div>
);

const PricingCard = ({ tier, price, description, features, highlighted }: any) => (
  <div className={cn(
    "p-8 rounded-3xl border flex flex-col gap-8 transition-all",
    highlighted 
      ? "bg-primary text-white border-primary shadow-2xl shadow-primary/30 scale-105 z-10" 
      : "bg-white border-outline-variant card-shadow"
  )}>
    <div>
      <h4 className={cn("font-display font-bold text-xl mb-2", highlighted ? "text-white" : "text-on-surface")}>{tier}</h4>
      <div className="flex items-baseline gap-1">
        <span className="text-4xl font-display font-bold">${price}</span>
        <span className={cn("text-sm font-medium", highlighted ? "text-white/70" : "text-on-surface-variant")}>/month</span>
      </div>
      <p className={cn("text-sm mt-4 font-medium", highlighted ? "text-white/80" : "text-on-surface-variant")}>{description}</p>
    </div>
    <div className="space-y-4">
      {features.map((feature: string) => (
        <div key={feature} className="flex items-center gap-3">
          <CheckCircle2 className={cn("w-5 h-5", highlighted ? "text-white" : "text-primary")} />
          <span className="text-sm font-semibold">{feature}</span>
        </div>
      ))}
    </div>
    <button className={cn(
      "w-full py-3 rounded-xl font-bold text-sm transition-all",
      highlighted 
        ? "bg-white text-primary hover:bg-surface-container" 
        : "bg-primary text-white hover:bg-primary-container"
    )}>
      Choose {tier}
    </button>
  </div>
);

export const Landing = () => {
  return (
    <div className="bg-surface min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 md:pt-40 pb-16 md:pb-20 px-4 md:px-8">
        <div className="max-w-6xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-primary/5 border border-primary/10 rounded-full text-primary text-[10px] md:text-xs font-bold uppercase tracking-widest mb-6 md:mb-8"
          >
            <Sparkles className="w-4 h-4" />
            Introducing Architect-v4
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-6xl md:text-8xl font-display font-bold tracking-tight leading-[1.1] md:leading-[0.9] mb-6 md:mb-8"
          >
            Intelligence that flows <br className="hidden sm:block" />
            <span className="text-primary">into your stack.</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-on-surface-variant max-w-2xl mx-auto mb-10 md:mb-12 font-medium leading-relaxed px-4 sm:px-0"
          >
            Unfil.ai empowers your team with real-time AI analytics, predictive modeling, and seamless collaboration tools.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 px-4 sm:px-0"
          >
            <Link to="/dashboard" className="w-full sm:w-auto bg-primary text-white px-8 py-4 rounded-2xl font-bold text-base md:text-lg hover:bg-primary-container transition-all shadow-xl shadow-primary/20 flex items-center justify-center gap-2 group">
              Get Started Free
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <button className="w-full sm:w-auto bg-white text-on-surface border border-outline-variant px-8 py-4 rounded-2xl font-bold text-base md:text-lg hover:bg-surface-container transition-all">
              Book a Demo
            </button>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="mt-16 md:mt-20 relative px-2 sm:px-0"
          >
            <div className="absolute -inset-4 bg-primary/10 blur-3xl rounded-full opacity-50"></div>
            <div className="relative bg-white border border-outline-variant rounded-[2rem] p-4 shadow-2xl overflow-hidden">
              <img 
                src="https://picsum.photos/seed/dashboard/1600/900" 
                alt="Unfil.ai Dashboard Preview" 
                className="rounded-[1.5rem] w-full"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 md:py-32 px-4 md:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 md:mb-20">
            <h2 className="text-3xl md:text-4xl font-display font-bold tracking-tight mb-4">Built for modern teams.</h2>
            <p className="text-on-surface-variant font-medium">Everything you need to scale your intelligence.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
            <FeatureCard 
              icon={BarChart3}
              title="Real-time Analytics"
              description="Monitor every metric that matters with sub-second latency and custom dashboards."
              delay={0.1}
            />
            <FeatureCard 
              icon={Cpu}
              title="Predictive AI"
              description="Architect-v4 identifies patterns and predicts trends before they happen."
              delay={0.2}
            />
            <FeatureCard 
              icon={Layers}
              title="Project Workspaces"
              description="Organize your data and conversations by project for seamless team collaboration."
              delay={0.3}
            />
            <FeatureCard 
              icon={MessageSquare}
              title="AI Collaboration"
              description="Chat with your data using natural language and get instant visualizations."
              delay={0.4}
            />
            <FeatureCard 
              icon={Shield}
              title="Enterprise Security"
              description="Bank-grade encryption and SOC2 compliance out of the box."
              delay={0.5}
            />
            <FeatureCard 
              icon={Globe}
              title="Global Infrastructure"
              description="Deploy anywhere with our distributed edge network for zero latency."
              delay={0.6}
            />
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 md:py-32 px-4 md:px-8 bg-surface">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 md:mb-20">
            <h2 className="text-3xl md:text-4xl font-display font-bold tracking-tight mb-4">Simple, transparent pricing.</h2>
            <p className="text-on-surface-variant font-medium">Choose the plan that's right for your business.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
            <PricingCard 
              tier="Starter"
              price="0"
              description="Perfect for individuals and small projects."
              features={['1 Workspace', 'Basic Analytics', 'Architect-v4 Lite', 'Community Support']}
            />
            <PricingCard 
              tier="Pro"
              price="49"
              description="For growing teams needing more power."
              features={['Unlimited Workspaces', 'Advanced Analytics', 'Full Architect-v4', 'Priority Support', 'Custom Visualizations']}
              highlighted
            />
            <PricingCard 
              tier="Enterprise"
              price="Custom"
              description="Custom solutions for large organizations."
              features={['Everything in Pro', 'Dedicated Instance', 'SLA Guarantee', 'SSO & SAML', 'Custom AI Training']}
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 md:py-20 px-4 md:px-8 bg-white border-t border-outline-variant">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-12">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">U</span>
              </div>
              <span className="font-display font-bold text-xl tracking-tight">Unfil.ai</span>
            </div>
            <p className="text-sm text-on-surface-variant font-medium leading-relaxed">
              Intelligence that flows into your stack. Built for the next generation of data-driven teams.
            </p>
          </div>
          <div>
            <h5 className="font-bold text-xs md:text-sm mb-4 md:mb-6 uppercase tracking-widest text-on-surface-variant">Product</h5>
            <ul className="space-y-3 md:space-y-4 text-sm font-semibold text-on-surface-variant">
              <li><a href="#" className="hover:text-primary transition-colors">Features</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Integrations</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Pricing</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Changelog</a></li>
            </ul>
          </div>
          <div>
            <h5 className="font-bold text-xs md:text-sm mb-4 md:mb-6 uppercase tracking-widest text-on-surface-variant">Company</h5>
            <ul className="space-y-3 md:space-y-4 text-sm font-semibold text-on-surface-variant">
              <li><a href="#" className="hover:text-primary transition-colors">About</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Contact</a></li>
            </ul>
          </div>
          <div>
            <h5 className="font-bold text-xs md:text-sm mb-4 md:mb-6 uppercase tracking-widest text-on-surface-variant">Legal</h5>
            <ul className="space-y-3 md:space-y-4 text-sm font-semibold text-on-surface-variant">
              <li><a href="#" className="hover:text-primary transition-colors">Privacy</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Terms</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Security</a></li>
            </ul>
          </div>
        </div>
        <div className="max-w-6xl mx-auto mt-16 md:mt-20 pt-8 border-t border-outline-variant flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
          <p className="text-[10px] md:text-xs font-bold text-on-surface-variant uppercase tracking-widest">© 2026 Unfil.ai. All rights reserved.</p>
          <div className="flex items-center gap-6">
            {['Twitter', 'GitHub', 'LinkedIn'].map((social) => (
              <a key={social} href="#" className="text-[10px] md:text-xs font-bold text-on-surface-variant uppercase tracking-widest hover:text-primary transition-colors">
                {social}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
};
