// Every piece of demo content. Replace or remove before launch (see REPLACE_BEFORE_LAUNCH.md).

const service = (id, slug, title, short_description) => ({ id, slug, title, short_description, description: short_description });

export const demoServices = [
  service(1, "online-shopping", "Online Shopping", "Browse products from every category and order from home."),
  service(2, "fast-delivery", "Fast Delivery", "Orders packed quickly and delivered to your door."),
  service(3, "secure-payment", "Secure Payment", "Pay online with eSewa, Fonepay or cash on delivery."),
  service(4, "easy-returns", "Easy Returns", "Simple return and refund process if something is not right."),
  service(5, "order-tracking", "Order Tracking", "Follow your order from checkout to delivery."),
  service(6, "customer-support", "Customer Support", "Call or WhatsApp us for help with any order."),
];

const review = (id, name, designation, comment) => ({ id, name, designation, comment, rating: 5, image: null });

export const demoStats = [
  { label: "Sample: orders delivered", value: 1200, suffix: "+" },
  { label: "Sample: repeat customers", value: 350, suffix: "+" },
  { label: "Sample: years online", value: 8, suffix: "" },
  { label: "Sample: product categories", value: 25, suffix: "" },
];

export const demoPopups = [
  { id: 1, title: "Sample offer", image: "/demo/popup.svg", link: "/category", button_text: "Shop now", is_active: 1 },
];
