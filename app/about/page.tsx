import { Metadata } from 'next';
import Layout from '@/components/layout/Layout';
import Card from '@/components/ui/Card';

export const metadata: Metadata = {
  title: '소개',
  description: 'CCC 팀과 우리의 미션, 비전에 대해 알아보세요.',
};

export default function About() {
  return (
    <Layout>
      <div className="py-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              우리에 대해
            </h1>
            <p className="text-xl text-muted-foreground">
              현대적인 웹 기술로 혁신적인 솔루션을 제공합니다
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            <Card
              title="우리의 미션"
              description="최신 웹 기술을 활용하여 사용자 경험을 혁신하고, 비즈니스 성장을 지원하는 솔루션을 제공합니다."
            />
            <Card
              title="우리의 비전"
              description="모든 기업이 디지털 전환을 통해 성공할 수 있도록 돕는 글로벌 기술 파트너가 되는 것입니다."
            />
          </div>

          <div className="text-center">
            <h2 className="text-3xl font-bold mb-8">팀 소개</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card
                title="개발팀"
                description="최신 기술 스택을 활용한 고품질 소프트웨어 개발"
              />
              <Card
                title="디자인팀"
                description="사용자 중심의 직관적이고 아름다운 인터페이스 설계"
              />
              <Card
                title="기획팀"
                description="비즈니스 요구사항을 기술적 솔루션으로 변환"
              />
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
