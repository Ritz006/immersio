import Footer from './Footer'
import Header from './Header'

export default function PageLayout({ children, wide = false, withHeader = true }) {
  return (
    <div className="min-h-svh bg-page bg-dot-grid text-white">
      <div className={`mx-auto w-full px-5 sm:px-8 ${wide ? 'max-w-[1280px]' : 'max-w-[1180px]'}`}>
        {withHeader ? <Header /> : null}
        <main className="pb-8">{children}</main>
        <Footer />
      </div>
    </div>
  )
}
