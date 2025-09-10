import React, { useState } from 'react';
import { Check, Zap, Crown, Rocket, ArrowRight } from 'lucide-react';

const Pricing = () => {
  const [isAnnual, setIsAnnual] = useState(false);
  const [hoveredPlan, setHoveredPlan] = useState<number | null>(null);

  const plans = [
    {
      name: 'Starter',
      icon: Zap,
      description: 'Perfect for individuals and small teams',
      monthlyPrice: 29,
      annualPrice: 24,
      gradient: 'from-blue-500 to-cyan-500',
      features: [
        '10,000 AI Operations/month',
        'Basic Analytics Dashboard',
        'Email Support',
        'Standard Security',
        'API Access',
        'Community Forum'
      ],
      popular: false
    },
    {
      name: 'Professional',
      icon: Crown,
      description: 'Ideal for growing businesses',
      monthlyPrice: 79,
      annualPrice: 65,
      gradient: 'from-purple-500 to-pink-500',
      features: [
        '100,000 AI Operations/month',
        'Advanced Analytics & Insights',
        'Priority Support',
        'Enhanced Security',
        'Custom Integrations',
        'Team Collaboration',
        'Advanced API Features',
        'SLA Guarantee'
      ],
      popular: true
    },
    {
      name: 'Enterprise',
      icon: Rocket,
      description: 'For large-scale operations',
      monthlyPrice: 199,
      annualPrice: 165,
      gradient: 'from-orange-500 to-red-500',
      features: [
        'Unlimited AI Operations',
        'Enterprise Analytics Suite',
        'Dedicated Account Manager',
        'Enterprise-grade Security',
        'Custom Model Training',
        'White-label Solutions',
        'Advanced Compliance',
        'Custom SLA'
      ],
      popular: false
    }
  ];

  const handleGetStarted = (planName: string) => {
    // Simulate plan selection
    alert(`Selected ${planName} plan! Redirecting to checkout...`);
    // In a real app, this would navigate to a checkout page
  };

  return (
    <section id="pricing" className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-gray-900 via-gray-900/50 to-purple-900/20"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Simple Pricing
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-8">
            Choose the perfect plan for your AI journey. All plans include our core features 
            with no hidden fees.
          </p>

          {/* Billing Toggle */}
          <div className="inline-flex items-center p-1 bg-white/10 backdrop-blur-sm rounded-full border border-white/20">
            <button
              onClick={() => setIsAnnual(false)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                !isAnnual 
                  ? 'bg-white text-gray-900 shadow-lg' 
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setIsAnnual(true)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                isAnnual 
                  ? 'bg-white text-gray-900 shadow-lg' 
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Annual
              <span className="ml-2 px-2 py-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full text-xs text-white">
                Save 20%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => {
            const Icon = plan.icon;
            const price = isAnnual ? plan.annualPrice : plan.monthlyPrice;
            const isHovered = hoveredPlan === index;
            
            return (
              <div
                key={index}
                onMouseEnter={() => setHoveredPlan(index)}
                onMouseLeave={() => setHoveredPlan(null)}
                className={`relative p-8 rounded-2xl backdrop-blur-sm transition-all duration-500 transform hover:scale-105 ${
                  plan.popular
                    ? 'bg-gradient-to-b from-purple-500/20 to-pink-500/20 border-2 border-purple-500 shadow-2xl shadow-purple-500/20'
                    : 'bg-white/5 border border-white/10 hover:border-purple-500/50 hover:shadow-xl hover:shadow-purple-500/10'
                }`}
              >
                {/* Popular Badge */}
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <div className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full text-sm font-semibold text-white shadow-lg">
                      Most Popular
                    </div>
                  </div>
                )}

                {/* Plan Header */}
                <div className="text-center mb-8">
                  <div className={`inline-flex p-3 rounded-xl bg-gradient-to-r ${plan.gradient} mb-4 ${
                    isHovered ? 'scale-110' : ''
                  } transition-transform duration-300`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  
                  <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                  <p className="text-gray-400">{plan.description}</p>
                </div>

                {/* Pricing */}
                <div className="text-center mb-8">
                  <div className="flex items-baseline justify-center">
                    <span className="text-4xl font-bold text-white">${price}</span>
                    <span className="text-gray-400 ml-2">/{isAnnual ? 'month' : 'month'}</span>
                  </div>
                  {isAnnual && (
                    <div className="text-sm text-green-400 mt-1">
                      Billed annually (${price * 12}/year)
                    </div>
                  )}
                </div>

                {/* Features */}
                <div className="space-y-4 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center">
                      <div className={`flex-shrink-0 w-5 h-5 rounded-full bg-gradient-to-r ${plan.gradient} flex items-center justify-center mr-3`}>
                        <Check className="w-3 h-3 text-white" />
                      </div>
                      <span className="text-gray-300">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* CTA Button */}
                <button
                  onClick={() => handleGetStarted(plan.name)}
                  className={`w-full py-4 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center group ${
                    plan.popular
                      ? `bg-gradient-to-r ${plan.gradient} hover:shadow-lg hover:shadow-purple-500/25 text-white`
                      : 'bg-white/10 hover:bg-white/20 border border-white/20 text-white hover:border-purple-500/50'
                  } ${isHovered ? 'transform scale-105' : ''}`}
                >
                  Get Started
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                </button>

                {/* Animated Background */}
                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${plan.gradient} opacity-0 transition-opacity duration-300 pointer-events-none ${
                  isHovered ? 'opacity-5' : ''
                }`}></div>
              </div>
            );
          })}
        </div>

        {/* Bottom Text */}
        <div className="text-center mt-16">
          <p className="text-gray-400 mb-4">
            All plans include 14-day free trial. No credit card required.
          </p>
          <button 
            onClick={() => document.getElementById('testimonials')?.scrollIntoView({ behavior: 'smooth' })}
            className="text-purple-400 hover:text-purple-300 underline underline-offset-4 transition-colors duration-300"
          >
            See what our customers say →
          </button>
        </div>
      </div>
    </section>
  );
};

export default Pricing;