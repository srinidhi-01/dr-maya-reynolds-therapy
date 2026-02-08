import Image from 'next/image';

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm border-b border-gray-200 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="text-2xl font-semibold text-[#2C5F5D]">
              Dr. Maya Reynolds
            </div>
            <div className="hidden md:flex space-x-8">
              <a href="#about" className="text-gray-700 hover:text-[#2C5F5D] transition-colors">About</a>
              <a href="#services" className="text-gray-700 hover:text-[#2C5F5D] transition-colors">Services</a>
              <a href="#office" className="text-gray-700 hover:text-[#2C5F5D] transition-colors">Office</a>
              <a href="#faq" className="text-gray-700 hover:text-[#2C5F5D] transition-colors">FAQ</a>
            </div>
            <a 
              href="#contact" 
              className="bg-[#2C5F5D] text-white px-6 py-2.5 rounded-md hover:bg-[#234948] transition-colors"
            >
              Get Started
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#E8DCC4]/30 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#2C5F5D] leading-tight mb-6">
                Therapy for Anxiety, Trauma & Burnout in Santa Monica
              </h1>
              <p className="text-lg sm:text-xl text-gray-700 mb-8 leading-relaxed">
                A warm, collaborative space for high-achieving adults who feel exhausted beneath the surface. 
                Find relief from constant worry, reconnect with yourself, and develop sustainable ways of living.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a 
                  href="#contact" 
                  className="bg-[#2C5F5D] text-white px-8 py-4 rounded-md text-lg font-medium hover:bg-[#234948] transition-colors text-center"
                >
                  Schedule a Consultation
                </a>
                <a 
                  href="#about" 
                  className="border-2 border-[#2C5F5D] text-[#2C5F5D] px-8 py-4 rounded-md text-lg font-medium hover:bg-[#2C5F5D]/5 transition-colors text-center"
                >
                  Learn More
                </a>
              </div>
            </div>
            <div className="relative h-[400px] sm:h-[500px] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="/images/office-1.png"
                alt="Calm therapy office with comfortable seating and natural light"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-5 gap-12 items-start">
            <div className="md:col-span-2">
              <div className="sticky top-32">
                <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-xl bg-gradient-to-br from-[#2C5F5D]/5 to-[#D4A574]/10">
                  <Image
                    src="/images/dr-maya-reynolds.png"
                    alt="Dr. Maya Reynolds, Licensed Clinical Psychologist"
                    fill
                    className="object-contain p-8"
                    priority
                  />
                </div>
                <div className="mt-6 p-6 bg-[#E8DCC4]/30 rounded-xl">
                  <p className="text-sm text-gray-600 mb-2">Licensed Clinical Psychologist</p>
                  <p className="text-[#2C5F5D] font-medium">Santa Monica, California</p>
                  <p className="text-sm text-gray-600 mt-2">In-person & Telehealth</p>
                </div>
              </div>
            </div>
            
            <div className="md:col-span-3">
              <h2 className="text-3xl sm:text-4xl font-bold text-[#2C5F5D] mb-6">
                About Dr. Maya Reynolds
              </h2>
              
              <div className="space-y-6 text-gray-700 leading-relaxed">
                <p>
                  I&apos;m a licensed clinical psychologist based in Santa Monica, California, offering therapy for adults 
                  who feel overwhelmed by anxiety, stress, or the lingering effects of past experiences. Many of the 
                  people I work with are high-achieving, thoughtful, and self-aware—but internally feel exhausted, 
                  stuck in overthinking, or emotionally on edge.
                </p>
                
                <p>
                  My work often focuses on anxiety, panic, trauma, and burnout. Clients frequently come to me feeling 
                  &quot;functional&quot; on the outside while quietly struggling with constant worry, tension in their body, 
                  difficulty sleeping, or a sense that they&apos;re always bracing for something to go wrong. Others are 
                  navigating the impact of earlier life experiences that continue to affect their relationships, 
                  confidence, or sense of safety.
                </p>
                
                <p>
                  I take a warm, collaborative, and grounded approach to therapy. Sessions are structured enough to 
                  feel supportive, while still leaving space for reflection and depth. I integrate evidence-based 
                  methods such as cognitive-behavioral therapy (CBT), EMDR, mindfulness-based practices, and 
                  body-oriented techniques to help clients understand both the emotional and physiological sides 
                  of what they&apos;re experiencing.
                </p>
                
                <p>
                  Trauma work is an important part of my practice. I work with adults who have experienced 
                  single-incident trauma as well as more complex, long-standing patterns that may stem from childhood, 
                  relationships, or chronic stress. My approach is paced carefully, with an emphasis on safety, 
                  stabilization, and helping clients feel more regulated in their daily lives—not just during sessions.
                </p>
                
                <p>
                  In addition to trauma and anxiety, I frequently support clients dealing with professional burnout, 
                  perfectionism, and high internal pressure. Many are entrepreneurs, creatives, or professionals who 
                  feel disconnected from themselves after years of pushing through stress. Therapy can become a space 
                  to slow down, reconnect, and develop more sustainable ways of living and working.
                </p>
                
                <p>
                  I believe therapy works best when clients feel respected, understood, and actively involved in the 
                  process. My goal is not just symptom relief, but helping clients develop insight, resilience, and 
                  a stronger relationship with themselves over time.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-4 sm:px-6 lg:px-8 bg-[#E8DCC4]/20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#2C5F5D] mb-4">
              Areas of Focus
            </h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              Specialized support for the challenges that keep you from feeling at ease in your own life
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* Service 1 */}
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-[#2C5F5D]/10 rounded-full flex items-center justify-center mb-6">
                <div className="w-8 h-8 bg-[#2C5F5D] rounded-full"></div>
              </div>
              <h3 className="text-2xl font-semibold text-[#2C5F5D] mb-4">
                Anxiety & Panic
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Work through constant worry, physical tension, sleep difficulties, and the exhausting feeling 
                of always bracing for something to go wrong. Using CBT, mindfulness, and body-oriented techniques, 
                we&apos;ll help you understand both the emotional and physiological sides of anxiety.
              </p>
            </div>
            
            {/* Service 2 */}
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-[#D4A574]/10 rounded-full flex items-center justify-center mb-6">
                <div className="w-8 h-8 bg-[#D4A574] rounded-full"></div>
              </div>
              <h3 className="text-2xl font-semibold text-[#2C5F5D] mb-4">
                Trauma Therapy
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Carefully paced work with single-incident trauma or complex patterns from childhood, relationships, 
                or chronic stress. Using EMDR and trauma-informed approaches, we emphasize safety, stabilization, 
                and helping you feel more regulated in daily life—not just during sessions.
              </p>
            </div>
            
            {/* Service 3 */}
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-[#2C5F5D]/10 rounded-full flex items-center justify-center mb-6">
                <div className="w-8 h-8 bg-[#2C5F5D] rounded-full"></div>
              </div>
              <h3 className="text-2xl font-semibold text-[#2C5F5D] mb-4">
                Burnout & Perfectionism
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Support for entrepreneurs, creatives, and professionals feeling disconnected after years of 
                pushing through stress. Therapy becomes a space to slow down, reconnect, and develop more 
                sustainable ways of living and working without high internal pressure.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Office Section - CUSTOM NEW SECTION */}
      <section id="office" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#2C5F5D] mb-4">
              Our Office Space
            </h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              A calm, private environment designed to help you feel grounded and at ease from the moment you arrive
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 items-center mb-12">
            <div>
              <p className="text-gray-700 leading-relaxed mb-6">
                My Santa Monica office is a quiet, private space designed to feel calm and grounding. With natural 
                light and a comfortable, uncluttered environment, clients often share that the space itself helps 
                them feel more at ease when they arrive.
              </p>
              
              <p className="text-gray-700 leading-relaxed mb-6">
                The office is located at 123th Street 45 W in Santa Monica, California, offering both in-person 
                therapy and secure telehealth sessions for clients throughout California.
              </p>
              
              <div className="bg-[#E8DCC4]/30 p-6 rounded-xl">
                <h3 className="font-semibold text-[#2C5F5D] mb-3">Session Options</h3>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start">
                    <span className="text-[#D4A574] mr-2">•</span>
                    In-person therapy at our Santa Monica location
                  </li>
                  <li className="flex items-start">
                    <span className="text-[#D4A574] mr-2">•</span>
                    Secure telehealth for California residents
                  </li>
                  <li className="flex items-start">
                    <span className="text-[#D4A574] mr-2">•</span>
                    Private, comfortable setting with natural light
                  </li>
                </ul>
              </div>
            </div>
            
            <div className="space-y-6">
              <div className="relative h-[280px] rounded-xl overflow-hidden shadow-lg">
                <Image
                  src="/images/office-1.png"
                  alt="Therapy office interior with comfortable seating and natural light"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="relative h-[280px] rounded-xl overflow-hidden shadow-lg">
                <Image
                  src="/images/office-2.png"
                  alt="Calm therapy room with organized shelving and comfortable furniture"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center p-6 bg-[#E8DCC4]/20 rounded-xl">
              <div className="text-3xl mb-2">🌿</div>
              <h4 className="font-semibold text-[#2C5F5D] mb-2">Calm & Grounding</h4>
              <p className="text-sm text-gray-700">Uncluttered space designed for peace of mind</p>
            </div>
            <div className="text-center p-6 bg-[#E8DCC4]/20 rounded-xl">
              <div className="text-3xl mb-2">☀️</div>
              <h4 className="font-semibold text-[#2C5F5D] mb-2">Natural Light</h4>
              <p className="text-sm text-gray-700">Bright, welcoming environment</p>
            </div>
            <div className="text-center p-6 bg-[#E8DCC4]/20 rounded-xl">
              <div className="text-3xl mb-2">🔒</div>
              <h4 className="font-semibold text-[#2C5F5D] mb-2">Private & Secure</h4>
              <p className="text-sm text-gray-700">Complete confidentiality and comfort</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 px-4 sm:px-6 lg:px-8 bg-[#E8DCC4]/20">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-[#2C5F5D] mb-12 text-center">
            Frequently Asked Questions
          </h2>
          
          <div className="space-y-6">
            <div className="bg-white p-8 rounded-xl shadow-md">
              <h3 className="text-xl font-semibold text-[#2C5F5D] mb-3">
                Who do you typically work with?
              </h3>
              <p className="text-gray-700 leading-relaxed">
                I work with adults who are high-achieving, thoughtful, and self-aware but feel exhausted internally. 
                Many are entrepreneurs, creatives, or professionals experiencing anxiety, trauma, burnout, or 
                perfectionism. My clients often feel functional on the outside while struggling with constant worry, 
                tension, or the impact of past experiences.
              </p>
            </div>
            
            <div className="bg-white p-8 rounded-xl shadow-md">
              <h3 className="text-xl font-semibold text-[#2C5F5D] mb-3">
                What therapeutic approaches do you use?
              </h3>
              <p className="text-gray-700 leading-relaxed">
                I integrate evidence-based methods including cognitive-behavioral therapy (CBT), EMDR, 
                mindfulness-based practices, and body-oriented techniques. My approach is warm, collaborative, 
                and grounded, with sessions structured enough to feel supportive while leaving space for 
                reflection and depth.
              </p>
            </div>
            
            <div className="bg-white p-8 rounded-xl shadow-md">
              <h3 className="text-xl font-semibold text-[#2C5F5D] mb-3">
                Do you offer telehealth sessions?
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Yes, I offer both in-person therapy at my Santa Monica office and secure telehealth sessions 
                for clients located anywhere in California.
              </p>
            </div>
            
            <div className="bg-white p-8 rounded-xl shadow-md">
              <h3 className="text-xl font-semibold text-[#2C5F5D] mb-3">
                How do you approach trauma therapy?
              </h3>
              <p className="text-gray-700 leading-relaxed">
                I work with both single-incident trauma and complex, long-standing patterns. My approach is 
                paced carefully with emphasis on safety, stabilization, and helping you feel more regulated 
                in daily life—not just during sessions. I use trauma-informed methods including EMDR.
              </p>
            </div>
            
            <div className="bg-white p-8 rounded-xl shadow-md">
              <h3 className="text-xl font-semibold text-[#2C5F5D] mb-3">
                What can I expect from therapy with you?
              </h3>
              <p className="text-gray-700 leading-relaxed">
                You can expect to feel respected, understood, and actively involved in the process. My goal 
                is not just symptom relief, but helping you develop insight, resilience, and a stronger 
                relationship with yourself over time. If you&apos;re looking for a therapist who combines practical 
                tools with depth-oriented work and understands the realities of living in a fast-paced 
                environment, we may be a good fit.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-[#2C5F5D] text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">
            Ready to Begin?
          </h2>
          <p className="text-lg mb-8 text-white/90 leading-relaxed max-w-2xl mx-auto">
            If you&apos;re ready to move from feeling overwhelmed to feeling grounded, let&apos;s talk. 
            Reach out to schedule a consultation and see if we&apos;re a good fit.
          </p>
          
          <div className="bg-white/10 backdrop-blur-sm p-8 rounded-xl max-w-md mx-auto mb-8">
            <p className="text-sm text-white/70 mb-2">Location</p>
            <p className="text-lg mb-4">123th Street 45 W, Santa Monica, CA 90401</p>
            <p className="text-sm text-white/70 mb-2">Contact</p>
            <p className="text-lg">(Contact information to be added)</p>
          </div>
          
          <button className="bg-[#D4A574] text-white px-10 py-4 rounded-md text-lg font-medium hover:bg-[#C49563] transition-colors">
            Request a Consultation
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#234948] text-white/80 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-semibold text-white mb-4">Dr. Maya Reynolds, PsyD</h3>
              <p className="text-sm leading-relaxed">
                Licensed Clinical Psychologist specializing in anxiety, trauma, and burnout therapy 
                in Santa Monica, California.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#about" className="hover:text-white transition-colors">About</a></li>
                <li><a href="#services" className="hover:text-white transition-colors">Services</a></li>
                <li><a href="#office" className="hover:text-white transition-colors">Office</a></li>
                <li><a href="#faq" className="hover:text-white transition-colors">FAQ</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Office</h4>
              <p className="text-sm leading-relaxed">
                123th Street 45 W<br />
                Santa Monica, CA 90401<br />
                <br />
                In-person & Telehealth available
              </p>
            </div>
          </div>
          <div className="border-t border-white/20 pt-8 text-center text-sm">
            <p>&copy; 2026 Dr. Maya Reynolds, PsyD. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
