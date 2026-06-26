function BannerCard({ banner }) {
  return (
    <article className="banner-card">
      <img src={banner.image} alt={banner.title} />

      <div className="banner-info">
        <h3>{banner.title}</h3>
        <p>{banner.subtitle}</p>
      </div>
    </article>
  )
}

export default BannerCard
