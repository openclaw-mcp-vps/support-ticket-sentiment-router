export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9] font-sans">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          AI-Powered Support Routing
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Route Angry Tickets to{' '}
          <span className="text-[#58a6ff]">Senior Agents</span>{' '}Instantly
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          AI sentiment analysis detects high-emotion support tickets and automatically escalates them to your most experienced agents — with full context and history.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Get Started — $35/mo
        </a>
        <p className="mt-4 text-sm text-[#8b949e]">No credit card required to try. Cancel anytime.</p>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <div className="bg-[#161b22] border border-[#30363d] rounded-2xl p-8 text-center">
          <h2 className="text-xl font-bold text-white mb-1">Pro Plan</h2>
          <p className="text-[#8b949e] text-sm mb-6">Everything you need to stop angry customers from slipping through</p>
          <div className="text-5xl font-extrabold text-white mb-1">
            $35<span className="text-xl font-normal text-[#8b949e]">/mo</span>
          </div>
          <p className="text-[#8b949e] text-xs mb-8">Billed monthly. Cancel anytime.</p>
          <ul className="text-left space-y-3 mb-8 text-sm">
            {[
              'Webhook integration with any support platform',
              'Real-time AI sentiment scoring',
              'Auto-route to senior agents',
              'Escalation history & context panel',
              'Slack & email notifications',
              'Unlimited tickets',
            ].map((f) => (
              <li key={f} className="flex items-start gap-2">
                <span className="text-[#58a6ff] mt-0.5">✓</span>
                <span className="text-[#c9d1d9]">{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg text-sm transition-colors"
          >
            Start Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-10">Frequently Asked Questions</h2>
        <div className="space-y-6">
          {[
            {
              q: 'How does the sentiment analysis work?',
              a: 'We use OpenAI to score each incoming ticket for emotional intensity, urgency, and frustration. Tickets above your configured threshold are instantly routed to a senior agent queue.',
            },
            {
              q: 'Which support platforms are supported?',
              a: 'Any platform that supports outgoing webhooks — including Zendesk, Freshdesk, Intercom, and custom systems. Setup takes under 5 minutes.',
            },
            {
              q: 'What happens if I cancel?',
              a: 'You keep access until the end of your billing period. No data is deleted for 30 days after cancellation, giving you time to export everything.',
            },
          ].map(({ q, a }) => (
            <div key={q} className="border-b border-[#21262d] pb-6">
              <h3 className="font-semibold text-white mb-2">{q}</h3>
              <p className="text-[#8b949e] text-sm leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-xs text-[#484f58] pb-10">
        &copy; {new Date().getFullYear()} Support Ticket Sentiment Router. All rights reserved.
      </footer>
    </main>
  )
}
