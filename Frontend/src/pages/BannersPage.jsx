import BannerForm from '../components/BannerForm'
import BannerList from '../components/BannerList'
import Subtitle from '../components/Subtitle'
import Title from '../components/Title'
import { useBanners } from '../hooks/useBanners'

function BannersPage() {
  const { banners, loading, saving, message, error, saveBanner } = useBanners()

  return (
    <main className="app">
      <section className="header">
        <div>
          <Title text="Banners" />
          <Subtitle text="Aqui podras ver todos los banners que has agregado" />
        </div>
      </section>

      {message && <p className="message success">{message}</p>}

      <section className="content">
        <BannerForm onSave={saveBanner} saving={saving} />
        <BannerList banners={banners} loading={loading} error={error} />
      </section>
    </main>
  )
}

export default BannersPage
