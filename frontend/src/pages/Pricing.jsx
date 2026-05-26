import { Check } from 'lucide-react';
import { Link } from 'react-router-dom';

const Pricing = () => {
  const tiers = [
    {
      name: "Basic",
      price: "Free",
      description: "Perfect for getting started with ILMS.",
      features: ["Access to basic courses", "Community forum access", "1 Mock interview per month", "Standard support"],
      buttonText: "Get Started",
      highlight: false
    },
    {
      name: "Pro",
      price: "$29",
      period: "/month",
      description: "Everything you need to accelerate your career.",
      features: ["Unlimited courses", "AI-powered feedback", "Unlimited mock interviews", "Priority support", "Certificate of completion"],
      buttonText: "Upgrade to Pro",
      highlight: true
    },
    {
      name: "Enterprise",
      price: "Custom",
      description: "For teams and organizations scaling learning.",
      features: ["Everything in Pro", "Dedicated success manager", "Custom learning paths", "Advanced analytics", "SSO integration"],
      buttonText: "Contact Sales",
      highlight: false
    }
  ];

  return (
    <div className="min-h-screen pt-32 pb-20 relative overflow-hidden">
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-accent-blue/20 rounded-full mix-blend-screen filter blur-3xl opacity-50 animate-blob pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-accent-purple/20 rounded-full mix-blend-screen filter blur-3xl opacity-50 animate-blob animation-delay-2000 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl md:text-5xl font-heading font-extrabold mb-6">Simple, transparent pricing</h1>
          <p className="text-xl text-text-muted">Choose the plan that best fits your learning goals and budget. No hidden fees.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 items-center">
          {tiers.map((tier, idx) => (
            <div key={idx} className={`glass-panel p-8 rounded-3xl border ${tier.highlight ? 'border-accent-blue shadow-[0_0_30px_rgba(0,229,255,0.2)] transform md:-translate-y-4' : 'border-glass-border'} relative`}>
              {tier.highlight && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-accent-gradient text-white px-4 py-1 rounded-full text-sm font-bold tracking-wider uppercase">
                  Most Popular
                </div>
              )}
              <h3 className="text-2xl font-bold mb-2">{tier.name}</h3>
              <div className="mb-4">
                <span className="text-4xl font-extrabold text-white">{tier.price}</span>
                {tier.period && <span className="text-text-muted">{tier.period}</span>}
              </div>
              <p className="text-text-muted mb-8">{tier.description}</p>
              
              <ul className="space-y-4 mb-8">
                {tier.features.map((feature, fIdx) => (
                  <li key={fIdx} className="flex items-start gap-3 text-sm">
                    <Check className="w-5 h-5 text-accent-blue shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <Link to="/auth?mode=signup" className={`btn w-full text-center block ${tier.highlight ? 'btn-primary' : 'bg-white/5 hover:bg-white/10 text-white border border-white/10'}`}>
                {tier.buttonText}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Pricing;
