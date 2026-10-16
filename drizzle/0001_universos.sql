CREATE TABLE "checkout_intents" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" uuid NOT NULL,
	"sku" varchar(40) NOT NULL,
	"order_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "products" (
	"sku" varchar(40) PRIMARY KEY NOT NULL,
	"name" varchar(80) NOT NULL,
	"tagline" varchar(160) NOT NULL,
	"description" varchar(1200) NOT NULL,
	"price_cents" integer NOT NULL,
	"checkout_url" varchar(500),
	"hotmart_product_id" varchar(40),
	"image_url" varchar(500),
	"enabled" boolean DEFAULT true NOT NULL,
	"sort_order" smallint DEFAULT 0 NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "products_price_check" CHECK ("products"."price_cents" >= 0)
);
--> statement-breakpoint
CREATE TABLE "universe_progress" (
	"child_id" uuid NOT NULL,
	"sku" varchar(40) NOT NULL,
	"item_slug" varchar(80) NOT NULL,
	"times" smallint DEFAULT 1 NOT NULL,
	"completed_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "universe_progress_child_id_sku_item_slug_pk" PRIMARY KEY("child_id","sku","item_slug")
);
--> statement-breakpoint
DROP INDEX "entitlements_email_idx";--> statement-breakpoint
ALTER TABLE "access_entitlements" ADD COLUMN "sku" varchar(40) DEFAULT 'pequenos_genios' NOT NULL;--> statement-breakpoint
ALTER TABLE "access_entitlements" ADD COLUMN "celebrated_at" timestamp with time zone;--> statement-breakpoint
ALTER TABLE "orders" ADD COLUMN "sku" varchar(40);--> statement-breakpoint
ALTER TABLE "orders" ADD COLUMN "user_id" uuid;--> statement-breakpoint
ALTER TABLE "orders" ADD COLUMN "paid_cents" integer;--> statement-breakpoint
ALTER TABLE "checkout_intents" ADD CONSTRAINT "checkout_intents_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "checkout_intents" ADD CONSTRAINT "checkout_intents_order_id_orders_id_fk" FOREIGN KEY ("order_id") REFERENCES "public"."orders"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "universe_progress" ADD CONSTRAINT "universe_progress_child_id_child_profiles_id_fk" FOREIGN KEY ("child_id") REFERENCES "public"."child_profiles"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "checkout_intents_user_idx" ON "checkout_intents" USING btree ("user_id","sku");--> statement-breakpoint
CREATE INDEX "checkout_intents_sku_idx" ON "checkout_intents" USING btree ("sku","created_at");--> statement-breakpoint
CREATE UNIQUE INDEX "products_hotmart_idx" ON "products" USING btree ("hotmart_product_id");--> statement-breakpoint
ALTER TABLE "orders" ADD CONSTRAINT "orders_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "entitlements_email_idx" ON "access_entitlements" USING btree ("email","sku");--> statement-breakpoint
UPDATE "orders" SET "sku" = 'pequenos_genios' WHERE "sku" IS NULL;--> statement-breakpoint
INSERT INTO "products" ("sku", "name", "tagline", "description", "price_cents", "sort_order") VALUES
('pequenos_genios', 'Pequenos Gênios', 'Seis mundos de brincadeiras para aprender em família.', 'O produto principal: seis mundos (Palavras, Lógica, Memória, Emoções, Amizade e Ideias), 180 atividades, cadernos em PDF, bônus e a jornada de 30 dias.', 2700, 1),
('pequenos_comunicadores', 'Pequenos Comunicadores', 'Um programa para a criança falar, contar e se expressar.', 'Especialização em linguagem e comunicação: programa de 60 dias com histórias interativas, jogos de conversa, narrativa, expressão e materiais em PDF.', 4700, 2),
('matematica_divertida', 'Matemática Divertida', 'Números, formas e desafios em 90 dias de brincadeira.', 'Especialização em matemática: programa de 90 dias com jogos numéricos, contagem, formas geométricas, desafios, resolução de problemas e materiais em PDF.', 6700, 3),
('little_geniuses', 'Little Geniuses', 'Os primeiros passos no inglês, com voz, cores e bichos.', 'Introdução ao inglês: oito mundos temáticos com vocabulário ilustrado, jogos, áudio em inglês, histórias, flashcards e materiais em PDF.', 9700, 4)
ON CONFLICT ("sku") DO NOTHING;
