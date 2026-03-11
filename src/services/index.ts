// Exportação centralizada de todos os serviços
export { authService } from "./auth.service";
export { packagesService } from "./packages.service";
export { destinationsService } from "./destinations.service";
export { accommodationsService } from "./accommodations.service";
export { bannersService } from "./banners.service";

// Re-exportar tipos
export type { Package } from "./packages.service";
export type { Destination } from "./destinations.service";
export type { Accommodation } from "./accommodations.service";
export type { Banner } from "./banners.service";
