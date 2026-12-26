"use client";

import { createContext, useContext } from "react";
import {
  getStaticCatalogFallback,
  type PublicCatalogData,
} from "@/lib/catalog-mappers";

const CatalogContext = createContext<PublicCatalogData>(
  getStaticCatalogFallback()
);

interface CatalogProviderProps {
  catalog: PublicCatalogData;
  children: React.ReactNode;
}

export function CatalogProvider({ catalog, children }: CatalogProviderProps) {
  return (
    <CatalogContext.Provider value={catalog}>
      {children}
    </CatalogContext.Provider>
  );
}

export function useCatalog(): PublicCatalogData {
  return useContext(CatalogContext);
}
