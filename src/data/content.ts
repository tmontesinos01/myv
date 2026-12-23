import type { StaticImageData } from 'next/image'
import extractionsImage from '@/public/images/treatments/extracciones.webp'
import restorationsImage from '@/public/images/treatments/restauraciones.webp'
import implantsImage from '@/public/images/treatments/implantes.webp'
import cleaningImage from '@/public/images/treatments/limpieza.webp'
import orthodonticsImage from '@/public/images/treatments/ortodoncia.webp'
import repairsImage from '@/public/images/treatments/reparaciones.webp'

export type Treatment = {
  name: string
  description: string
  tone: 'blue' | 'sky' | 'sand' | 'navy'
  image: StaticImageData
  imageAlt: string
}
export type Professional = { id: string; name: string; specialty: string; license?: string }
export type Testimonial = { quote: string; author: string }
export type FaqItem = { question: string; answer: string }


export const treatments: Treatment[] = [
  {
    name: 'Extracciones dentales',
    description:
      'Evaluamos cada caso cuando un diente no puede conservarse y requiere una extracción.',
    tone: 'blue',
    image: extractionsImage,
    imageAlt:
      'Profesional odontológico preparando el instrumental para una extracción dental.',
  },
  {
    name: 'Arreglos y restauraciones',
    description:
      'Tratamos caries, fracturas y otras lesiones para recuperar la forma y funcionalidad dental.',
    tone: 'sand',
    image: restorationsImage,
    imageAlt:
      'Tratamiento de restauración dental con lámpara de fotocurado.',
  },
  {
    name: 'Implantes dentales',
    description:
      'Reemplazá piezas dentales ausentes con implantes que sirven de soporte para dientes artificiales.',
    tone: 'navy',
    image: implantsImage,
    imageAlt:
      'Modelo odontológico de un implante dental con corona.',
  },
  {
    name: 'Limpieza dental',
    description:
      'Limpieza profesional que ayuda a eliminar placa y sarro, y a cuidar dientes y encías.',
    tone: 'sky',
    image: cleaningImage,
    imageAlt:
      'Profesional realizando una limpieza dental en consultorio.',
  },
  {
    name: 'Ortodoncia',
    description:
      'Evaluamos tu caso para corregir la posición dental y mejorar tu mordida.',
    tone: 'navy',
    image: orthodonticsImage,
    imageAlt:
      'Modelo dental que muestra un tratamiento de ortodoncia con brackets.',
  },
  {
    name: 'Prótesis dentales',
    description:
      'Alternativas protésicas personalizadas para reemplazar piezas ausentes y recuperar estética y funcionalidad.',
    tone: 'blue',
    image: repairsImage,
    imageAlt:
      'Profesional trabajando en el pulido y acabado de una prótesis dental.',
  },
];


export const professionals: Professional[] = [
  { id: 'professional-1', name: '[PENDIENTE] Nombre profesional', specialty: '[PENDIENTE] Especialidad', license: '[PENDIENTE] Matrícula' },
  { id: 'professional-2', name: '[PENDIENTE] Nombre profesional', specialty: '[PENDIENTE] Especialidad' },
]

export const testimonials: Testimonial[] = []

export const faqs: FaqItem[] = [
  { question: '¿Qué puedo esperar en la primera consulta?', answer: 'Vamos a conocer tu motivo de consulta, revisar tu salud bucal y conversar sobre las alternativas posibles. La primera charla es un espacio para que puedas preguntar todo lo que necesites.' },
  // { question: '¿Trabajan con obras sociales?', answer: 'Consultanos por WhatsApp para confirmar las obras sociales y prepagas disponibles.' },
  { question: '¿Atienden urgencias?', answer: 'Escribinos para contarnos qué necesitás y consultar la disponibilidad del centro.' },
  { question: '¿Qué formas de pago aceptan?', answer: 'Escribinos para consultar las formas de pago disponibles.' },
]
