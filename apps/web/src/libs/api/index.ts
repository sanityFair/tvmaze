export { apiRequest, onUnauthorized } from './core/http-client';
export { fetchCurrentUser, login, logout } from './adapters/auth';
export { fetchFeatureFlags } from './adapters/feature-flags';
export { addFavorite, fetchFavorites, removeFavorite } from './adapters/favorites';
export { fetchShowsPage } from './adapters/shows';
export { type ApiFailure, type ApiFailureKind, toApiFailure } from './adapters/to-api-failure';
