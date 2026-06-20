const app = require('../src/app');

function listRoutes() {
  const routes = [];
  app._router.stack.forEach((middleware) => {
    if (middleware.route) {
      // routes registered directly on the app
      const methods = Object.keys(middleware.route.methods).join(',').toUpperCase();
      routes.push({ path: middleware.route.path, methods });
    } else if (middleware.name === 'router' && middleware.handle && middleware.handle.stack) {
      middleware.handle.stack.forEach((handler) => {
        if (handler.route) {
          const methods = Object.keys(handler.route.methods).join(',').toUpperCase();
          routes.push({ path: handler.route.path, methods });
        }
      });
    }
  });

  routes.sort((a,b) => a.path.localeCompare(b.path));
  for (const r of routes) {
    console.log(`${r.methods.padEnd(8)}  ${r.path}`);
  }
}

listRoutes();
