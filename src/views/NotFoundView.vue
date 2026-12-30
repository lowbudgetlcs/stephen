<template>
    <div class="not-found-wrapper">
        <div class="not-found-card">
            <p class="code">404</p>
            <h1>Page not found</h1>
            <p class="message">
                The page you requested could not be loaded or does not exist.
            </p>
            <router-link to="/" class="home-btn">Go Home</router-link>
        </div>
    </div>
</template>

<style scoped>
.not-found-wrapper {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 100%;
    min-height: calc(100vh - 6rem);
}

.not-found-card {
    width: 100%;
    max-width: 420px;
    background: #ffffff;
    border: 1px solid #e2e8f0;
    border-radius: 12px;
    padding: 2.5rem 2rem;
    text-align: center;
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.06);
}

.code {
    font-size: 3rem;
    font-weight: 700;
    line-height: 1;
    color: #3b82f6;
    margin-bottom: 0.75rem;
}

h1 {
    font-size: 1.4rem;
    color: #1e293b;
    margin-bottom: 0.5rem;
}

.message {
    color: #64748b;
    font-size: 0.95rem;
    margin-bottom: 1.5rem;
}

.home-btn {
    display: inline-block;
    padding: 0.55rem 1.25rem;
    background: #3b82f6;
    color: #ffffff;
    border-radius: 6px;
    text-decoration: none;
    font-weight: 600;
    font-size: 0.9rem;
}

.home-btn:hover {
    background: #2563eb;
}
</style>
