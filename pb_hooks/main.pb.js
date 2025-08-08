// Health check endpoint
routerAdd("GET", "/api/health", (c) => {
    return c.json(200, {
        "status": "healthy",
        "service": "donor-auth-api",
        "timestamp": new Date().toISOString(),
        "version": "1.0.0"
    });
});