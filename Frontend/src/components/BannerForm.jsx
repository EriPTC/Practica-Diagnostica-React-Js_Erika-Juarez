import { useForm } from 'react-hook-form'
import Button from './Button'
import Input from './Input'

function BannerForm({ onSave, saving }) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm()

  async function submit(data) {
    const saved = await onSave(data)

    if (saved) {
      reset()
    }
  }

  return (
    <form className="banner-form" onSubmit={handleSubmit(submit)}>
      <h2>Nuevo banner</h2>

      <Input
        label="Titulo"
        placeholder="Ej. Promocion 2x1"
        error={errors.title?.message}
        {...register('title', {
          required: 'El titulo es obligatorio.',
          minLength: {
            value: 3,
            message: 'El titulo debe tener minimo 3 letras.',
          },
        })}
      />

      <label>
        Subtitulo
        <textarea
          rows="3"
          placeholder="Ej. Paga 2 y lleva 1"
          {...register('subtitle', {
            required: 'El subtitulo es obligatorio.',
            minLength: {
              value: 5,
              message: 'El subtitulo debe tener minimo 5 letras.',
            },
          })}
        />
        {errors.subtitle && <small>{errors.subtitle.message}</small>}
      </label>

      <Input
        label="Imagen"
        type="file"
        accept="image/png, image/jpeg, image/jpg"
        error={errors.image?.message}
        {...register('image', {
          required: 'La imagen es obligatoria.',
        })}
      />

      <Button
        text={saving ? 'Guardando...' : 'Guardar banner'}
        type="submit"
        disabled={saving}
      />
    </form>
  )
}

export default BannerForm
