import { Metadata } from 'next';
import Layout from '@/components/layout/Layout';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import Input from '@/components/ui/Input';

export const metadata: Metadata = {
  title: '연락처',
  description: 'CCC 팀에 문의하거나 연락처 정보를 확인하세요.',
};

export default function Contact() {
  return (
    <Layout>
      <div className="py-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              연락하기
            </h1>
            <p className="text-xl text-muted-foreground">
              궁금한 점이 있으시면 언제든 연락해주세요
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-2xl font-bold mb-6">문의하기</h2>
              <Card className="p-8">
                <form className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                      label="이름"
                      placeholder="홍길동"
                      required
                    />
                    <Input
                      label="이메일"
                      type="email"
                      placeholder="example@email.com"
                      required
                    />
                  </div>
                  <Input
                    label="제목"
                    placeholder="문의 제목"
                    required
                  />
                  <div>
                    <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                      메시지
                      <span className="text-destructive ml-1">*</span>
                    </label>
                    <textarea
                      className="flex min-h-[120px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                      placeholder="문의 내용을 입력해주세요"
                      required
                    />
                  </div>
                  <Button type="submit" className="w-full">
                    메시지 보내기
                  </Button>
                </form>
              </Card>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-6">연락처 정보</h2>
              <div className="space-y-6">
                <Card className="p-6">
                  <h3 className="font-semibold mb-2">이메일</h3>
                  <p className="text-muted-foreground">contact@ccc.com</p>
                </Card>
                <Card className="p-6">
                  <h3 className="font-semibold mb-2">전화번호</h3>
                  <p className="text-muted-foreground">+82-2-1234-5678</p>
                </Card>
                <Card className="p-6">
                  <h3 className="font-semibold mb-2">주소</h3>
                  <p className="text-muted-foreground">
                    서울특별시 강남구 테헤란로 123<br />
                    CCC 빌딩 10층
                  </p>
                </Card>
                <Card className="p-6">
                  <h3 className="font-semibold mb-2">운영시간</h3>
                  <p className="text-muted-foreground">
                    평일: 09:00 - 18:00<br />
                    주말: 휴무
                  </p>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
