function Input({ label, error, ...props }) {
  return (
    <label>
      {label}
      <input {...props} />
      {error && <small>{error}</small>}
    </label>
  )
}

export default Input
