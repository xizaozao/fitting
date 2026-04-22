import { Container } from '@/components/ui/Container'

export function Footer() {
  return (
    <footer className="bg-surface border-t border-border mt-auto">
      <Container>
        <div className="py-8 flex flex-col md:flex-row justify-between items-center">
          <div className="text-sm text-secondary">
            © 2026 Fitting. 虚拟试穿平台
          </div>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-sm text-secondary hover:text-primary">
              关于我们
            </a>
            <a href="#" className="text-sm text-secondary hover:text-primary">
              隐私政策
            </a>
            <a href="#" className="text-sm text-secondary hover:text-primary">
              服务条款
            </a>
          </div>
        </div>
      </Container>
    </footer>
  )
}