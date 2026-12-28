const ROOTS = {
  AUTH: "/auth",
};

// ----------------------------------------------------------------------

export const paths = {
  home: "/",

  about: "/about-us",

  contact: "/contact-us",

  terms: "/terms",

  policy: "/policy",

  refund: "/refund-policy",

  faqs: "/faqs",

  trackOrder: "/track-order",

  product: {
    root: `/product`,
    details: (id) => `/product/${id}`,
    quickOrder: (id) => `/product/${id}/quick-order`,
  },

  category: "/category",

  onSale: "/on-sale",

  // AUTH
  auth: {
    signIn: `${ROOTS.AUTH}/sign-in`,
    signUp: `${ROOTS.AUTH}/sign-up`,
    verifyEmail: `${ROOTS.AUTH}/verify-email`,
    verifyEmailChange: `${ROOTS.AUTH}/verify-email-change`,
    googleCallback: `${ROOTS.AUTH}/google/callback`,
  },

  profile: {
    root: "/profile",
    // edit: "/profile/edit",
  },

  cart: "/cart",

  brand: '/brand',

  checkout: "/checkout",

  wishlist: "/wishlist",

  order: {
    root: "/order",
    details: (id) => `/order/${id}`,
  },

  payment: {
    success: "/payment/success",
    failed: "/payment/failed",
  },

  blog: {
    root: "/blog",
    details: (slug) => `/blog/${slug}`,
  },

  service: {
    root: "/service",
    details: (slug) => `/service/${slug}`,
  },
};
