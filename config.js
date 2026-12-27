// Site configuration. Fill these in with the values Ruben supplies before launch.
export const config = {
  // Analytics — only loaded after the visitor accepts cookies.
  ga4Id: '',
  clarityId: '',
  metaPixelId: '',

  // GoHighLevel
  formEndpoint: 'https://services.leadconnectorhq.com/hooks/bOhNk7mn5WVxFSVLUvue/webhook-trigger/2a4e6a6f-cbcc-4d34-860a-ca60f7fb4f38', // e.g. https://services.leadconnectorhq.com/hooks/... (website-contact + tag)
  ghlCalendarId: 'intakegesprek-rww', // frame URL lives in the pages; redirect to bedankt.html is set in GHL

  // Contact — leave whatsappNumber empty to hide the WhatsApp links.
  whatsappNumber: '31645275109', // international format without +, e.g. '31612345678'
  whatsappMessage: 'Hoi Ruben, ik heb een vraag over coaching.',
  instagramUrl: 'https://www.instagram.com/coachrubenwolvekamp/',

  webshopUrl: '#', // keep the existing webshop URL here
}
