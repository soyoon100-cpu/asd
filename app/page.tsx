'use client';

import { useState, useEffect } from 'react';
import Layout from '@/components/layout/Layout';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';

export default function ProfilePage() {
  const [activeSection, setActiveSection] = useState('home');

  // 스크롤 이벤트 핸들러
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'skills', 'experience', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // 스무스 스크롤 함수
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
        {/* Navigation */}
        <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between h-16">
              <div className="text-xl font-bold text-gray-800">Portfolio</div>
              <div className="hidden md:flex space-x-8">
                {[
                  { id: 'home', label: 'Home' },
                  { id: 'about', label: 'About' },
                  { id: 'skills', label: 'Skills' },
                  { id: 'experience', label: 'Experience' },
                  { id: 'contact', label: 'Contact' }
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      activeSection === item.id
                        ? 'text-blue-600 bg-blue-50'
                        : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </nav>

        {/* Hero Section */}
        <section id="home" className="pt-20 pb-16 px-4">
          <div className="container mx-auto text-center">
            <div className="max-w-4xl mx-auto">
              <div className="mb-8">
                <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-4xl text-white font-bold">
                  👨‍💻
                </div>
                <h1 className="text-5xl md:text-6xl font-bold text-gray-800 mb-4">
                  안녕하세요, 개발자입니다
                </h1>
                <p className="text-xl md:text-2xl text-gray-600 mb-6">
                  창의적이고 혁신적인 웹 솔루션을 만드는 개발자
                </p>
                <p className="text-lg text-gray-500 max-w-2xl mx-auto">
                  사용자 경험을 최우선으로 생각하며, 최신 기술을 활용해 의미 있는 프로덕트를 만들어갑니다.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  onClick={() => scrollToSection('contact')}
                  size="lg"
                  className="text-lg px-8 py-3"
                >
                  연락하기
                </Button>
                <Button
                  onClick={() => scrollToSection('experience')}
                  variant="outline"
                  size="lg"
                  className="text-lg px-8 py-3"
                >
                  프로젝트 보기
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* About Me Section */}
        <section id="about" className="py-16 px-4">
          <div className="container mx-auto">
            <div className="max-w-4xl mx-auto">
              <Card className="p-8 md:p-12">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6 text-center">
                  About Me
                </h2>
                <div className="prose prose-lg max-w-none text-gray-600">
                  <p className="text-lg leading-relaxed mb-6">
                    안녕하세요! 저는 5년 이상의 경험을 가진 풀스택 개발자입니다. 
                    사용자 중심의 사고와 기술적 깊이를 바탕으로 혁신적인 웹 애플리케이션을 개발하고 있습니다.
                  </p>
                  <p className="text-lg leading-relaxed mb-6">
                    특히 React, Next.js, Node.js를 활용한 현대적인 웹 개발에 전문성을 가지고 있으며, 
                    팀워크와 소통을 중시하여 함께 성장하는 개발 문화를 만들어가고 있습니다.
                  </p>
                  <p className="text-lg leading-relaxed">
                    새로운 기술에 대한 학습 의지가 강하며, 지속적인 성장을 통해 더 나은 개발자로 발전해나가고 있습니다.
                  </p>
                </div>
              </Card>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="py-16 px-4">
          <div className="container mx-auto">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-12 text-center">
                Skills
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {[
                  { name: 'React', color: 'bg-blue-100 text-blue-800', icon: '⚛️' },
                  { name: 'Next.js', color: 'bg-gray-100 text-gray-800', icon: '▲' },
                  { name: 'TypeScript', color: 'bg-blue-100 text-blue-800', icon: '🔷' },
                  { name: 'Node.js', color: 'bg-green-100 text-green-800', icon: '🟢' },
                  { name: 'Python', color: 'bg-yellow-100 text-yellow-800', icon: '🐍' },
                  { name: 'AWS', color: 'bg-orange-100 text-orange-800', icon: '☁️' },
                  { name: 'Docker', color: 'bg-blue-100 text-blue-800', icon: '🐳' },
                  { name: 'Git', color: 'bg-red-100 text-red-800', icon: '📚' }
                ].map((skill, index) => (
                  <Card key={index} className="p-6 text-center hover:scale-105 transition-transform duration-300">
                    <div className="text-3xl mb-3">{skill.icon}</div>
                    <div className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${skill.color}`}>
                      {skill.name}
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Experience/Projects Section */}
        <section id="experience" className="py-16 px-4">
          <div className="container mx-auto">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-12 text-center">
                Experience & Projects
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {[
                  {
                    title: 'E-commerce Platform',
                    period: '2023 - Present',
                    description: 'React와 Node.js를 활용한 대규모 이커머스 플랫폼 개발. 마이크로서비스 아키텍처 적용으로 성능 40% 향상.',
                    tech: ['React', 'Node.js', 'MongoDB', 'AWS'],
                    color: 'border-l-4 border-blue-400'
                  },
                  {
                    title: 'Real-time Chat Application',
                    period: '2022 - 2023',
                    description: 'Socket.io와 React를 사용한 실시간 채팅 애플리케이션. 동시 접속자 1000명 지원.',
                    tech: ['React', 'Socket.io', 'Express', 'Redis'],
                    color: 'border-l-4 border-green-400'
                  },
                  {
                    title: 'Data Visualization Dashboard',
                    period: '2021 - 2022',
                    description: 'D3.js와 React를 활용한 대시보드 개발. 복잡한 데이터를 직관적으로 시각화.',
                    tech: ['React', 'D3.js', 'TypeScript', 'Chart.js'],
                    color: 'border-l-4 border-purple-400'
                  },
                  {
                    title: 'Mobile App Backend',
                    period: '2020 - 2021',
                    description: 'Node.js와 MongoDB를 사용한 모바일 앱 백엔드 API 개발. RESTful API 설계 및 구현.',
                    tech: ['Node.js', 'MongoDB', 'Express', 'JWT'],
                    color: 'border-l-4 border-orange-400'
                  }
                ].map((project, index) => (
                  <Card key={index} className={`p-6 hover:shadow-lg transition-shadow duration-300 ${project.color}`}>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">{project.title}</h3>
                    <p className="text-sm text-gray-500 mb-3">{project.period}</p>
                    <p className="text-gray-600 mb-4">{project.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-16 px-4">
          <div className="container mx-auto">
            <div className="max-w-4xl mx-auto">
              <Card className="p-8 md:p-12 text-center">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
                  Contact
                </h2>
                <p className="text-lg text-gray-600 mb-8">
                  새로운 프로젝트나 협업에 관심이 있으시다면 언제든 연락해주세요!
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {[
                    { 
                      label: 'Email', 
                      value: 'developer@example.com', 
                      icon: '📧',
                      href: 'mailto:developer@example.com'
                    },
                    { 
                      label: 'GitHub', 
                      value: 'github.com/username', 
                      icon: '🐙',
                      href: 'https://github.com/username'
                    },
                    { 
                      label: 'LinkedIn', 
                      value: 'linkedin.com/in/username', 
                      icon: '💼',
                      href: 'https://linkedin.com/in/username'
                    },
                    { 
                      label: 'Blog', 
                      value: 'blog.example.com', 
                      icon: '📝',
                      href: 'https://blog.example.com'
                    }
                  ].map((contact, index) => (
                    <a
                      key={index}
                      href={contact.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-300"
                    >
                      <div className="text-2xl mb-2">{contact.icon}</div>
                      <div className="font-medium text-gray-800">{contact.label}</div>
                      <div className="text-sm text-gray-600">{contact.value}</div>
                    </a>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-8 px-4 bg-gray-800 text-white">
          <div className="container mx-auto text-center">
            <p className="text-gray-400">
              © 2024 Portfolio. Made with ❤️ and Next.js
            </p>
          </div>
        </footer>
      </div>
    </Layout>
  );
}
