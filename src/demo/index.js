// Demo mode: answers the listed requests from demo content, in the API's response shape.
// Everything else (site settings, social links, banners, categories, products, cart, login, orders) still goes to the live API.

import {
  demoStats,
  demoPopups,
} from "./content";

const ROUTES = {
  "GET popup-notifications": () => demoPopups,
  "GET demo/stats": () => demoStats,
  "POST inquiry-submit": () => null,
  "POST contact-submit": () => null,
};

const reply = (config, data) => ({
  data: { status: 200, success: true, message: "Demo response. Nothing was sent.", data },
  status: 200,
  statusText: "OK",
  headers: {},
  config,
});

export function withDemo(instance) {
  instance.interceptors.request.use((config) => {
    const key = `${config.method.toUpperCase()} ${config.url.split("?")[0]}`;

    if (ROUTES[key]) {
      config.adapter = async () => reply(config, ROUTES[key]());
    }

    return config;
  });
}
