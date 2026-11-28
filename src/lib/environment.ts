// Depoimentos de demonstração e números não confirmados ficam só na prévia local.
export const isPreview = import.meta.env.DEV || import.meta.env.MODE === 'test'
