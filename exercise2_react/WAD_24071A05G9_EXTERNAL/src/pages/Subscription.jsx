import { useState } from 'react';

function Subscription() {
  const plans = [
    { name: 'Free', price: '$0/mo', icon: 'Start', features: ['Ad-supported', 'Limited skips', 'Standard audio'] },
    { name: 'Premium', price: '$9.99/mo', icon: 'Best', features: ['Ad-free', 'Unlimited skips', 'High audio quality'] },
    { name: 'Family', price: '$14.99/mo', icon: 'Share', features: ['6 accounts', 'Ad-free', 'High audio quality'] },
  ];
  const [selectedPlan, setSelectedPlan] = useState(localStorage.getItem('subscription') || 'Free');

  const choosePlan = (planName) => {
    localStorage.setItem('subscription', planName);
    setSelectedPlan(planName);
  };

  return (
    <div>
      <div className="page-heading text-center">
        <h2>Choose Your Plan</h2>
        <p>Upgrade when you want more skips, better sound, and no ads.</p>
      </div>
      <div className="row justify-content-center g-4">
        {plans.map((plan, index) => (
          <div className="col-md-4" key={index}>
            <div className={`card plan-card text-center ${index === 1 ? 'featured-plan' : ''} ${selectedPlan === plan.name ? 'selected-plan' : ''}`}>
              <div className="plan-top">
                <div className="plan-icon">{plan.icon}</div>
                <h4>{plan.name}</h4>
              </div>
              <div className="card-body">
                <h2 className="card-title">{plan.price}</h2>
                <ul className="list-unstyled mt-3 mb-4">
                  {plan.features.map((feature, i) => (
                    <li key={i}>Included: {feature}</li>
                  ))}
                </ul>
                <button className="btn subscribe-btn w-100" onClick={() => choosePlan(plan.name)}>
                  {selectedPlan === plan.name ? 'Current Plan' : 'Subscribe Now'}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Subscription;
