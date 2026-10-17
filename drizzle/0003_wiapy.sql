-- A plataforma de vendas passa a ser a Wiapy: o ID do produto na plataforma liga a compra ao SKU.
ALTER TABLE "products" RENAME COLUMN "hotmart_product_id" TO "wiapy_product_id";--> statement-breakpoint
ALTER INDEX "products_hotmart_idx" RENAME TO "products_wiapy_idx";--> statement-breakpoint
UPDATE "products" SET "wiapy_product_id" = NULL;
