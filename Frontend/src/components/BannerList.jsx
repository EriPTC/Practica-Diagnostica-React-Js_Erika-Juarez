import BannerCard from './BannerCard'

function BannerList({ banners, loading, error }) {
  return (
    <section className="list-section">
      <div className="list-header">
        <div>
          <h2>Lista de banners</h2>
          <p>{banners.length} banners registrados</p>
        </div>
      </div>

      {loading ? (
        <p className="empty">Cargando banners...</p>
      ) : error ? (
        <p className="empty error">{error}</p>
      ) : banners.length === 0 ? (
        <p className="empty">No hay banners para mostrar.</p>
      ) : (
        <div className="banners">
          {banners.map((banner) => (
            <BannerCard key={banner._id} banner={banner} />
          ))}
        </div>
      )}
    </section>
  )
}

export default BannerList
