import { onRequest as __api_weather_js_onRequest } from "/home/mezoo/Desktop/LearningRoadmap/Weather/functions/api/weather.js"

export const routes = [
    {
      routePath: "/api/weather",
      mountPath: "/api",
      method: "",
      middlewares: [],
      modules: [__api_weather_js_onRequest],
    },
  ]