# 📋 Resumen de Proyecto — TEAL Salon (teal-es)

**Proyecto:** Sitio web de salón de belleza japonés (cliente en Caracas, Venezuela)
**Repo:** `E:\IDEAS EN AXION\Proyectos - Google Antigravity\teal-es` (fork de `morinpic/teal-website` — template japonés Next.js)
**Sitio (preview):** https://palegoldenrod-bear-138937.hostingersite.com/
**Stack:** Next.js 16 (App Router, Turbopack) + **WordPress headless** (Hostinger) + ISR 60s
**Estado:** ✅ Completo y listo para entrega (pendiente deploy de AG + datos reales del cliente)

---

## 🏗️ Arquitectura (el modelo IAxion funcionando)
- **Frontend:** Next.js en Hostinger (preview hostingersite.com)
- **Backend CMS:** WordPress instalado por AG en el mismo dominio (`/wp-json/wp/v2`) — el cliente edita desde wp-admin
- **Contenido dinámico** (blog, noticias, estilos, staff) vía WP REST API con `_embed`
- **Credenciales WP:** en `teal-es/.env.local` (WP_API_URL/USERNAME/PASSWORD)

## ✅ Lo completado (05-ago-2026)

### Contenido WordPress (vía REST API)
- **6 estilos** con nombre + foto: Balayage Miel, Ondas de Playa, Rizos Definidos, Pixie de Autor, Rubio Radiante, Ondulado Bohemio
- **Equipo de 6 estilistas** (3H/3M) con foto + cargo + especialidad + bio: Diego Fuentes (Cortes), Andrés Quintero (Coloración/Balayage), Mateo Rivas (Alisados/Keratina), Valentina Serrano (Tratamientos), Camila Duarte (Eventos), Isabella Torres (Coloración orgánica) — Carlos Mendoza eliminado
- **6 posts de blog** con eyecatch + **3 noticias nuevas** (horario extendido, promo, nuevos servicios)
- **11 imágenes** en la media library (styles, staff, blog, hero)
- Post "¡Hola mundo!" eliminado

### Código
- `lib/api.ts`: fix crítico — lee featured media con `_embed` (antes no mostraba imágenes)
- `lib/types.ts`: campos Staff opcionales (nameEn/profile/specialty)
- `seed.ts`: fix categoría ('news')
- Schema `HairSalon` (Caracas) + **FAQPage** (AEO) en home
- Marca consistente **TEAL Salon** (sin restos japoneses visibles)
- **Japonés visible eliminado**: precios menú `〜`→`+`, blog (descripción meta, tags, botones Anterior/Siguiente/Volver), sitemap
- **Agent-Ready**: `llms.txt` + `.well-known/llms.txt` (200 OK)
- `ogp.jpg` (1200×630) + `placeholder.jpg` creados
- Build ✅ compila · Commits: `95fdc94` (sitio completo) + `0fbc752` (equipo 6 + japonés)

## 📝 PENDIENTES (entrega final)
1. **Deploy de AG**: "Desplegá teal-es (commit 0fbc752)"
2. **Datos reales del cliente** (placeholders marcados `TODO cliente`):
   - WhatsApp real → `MenuSection.tsx` + `staff/[id]/page.tsx` (ahora `wa.me/58XXXXXXXXXX`)
   - Instagram real → `SnsSection.tsx` + schema (ahora `tealsalon.caracas`)
   - Confirmar dirección exacta (Las Mercedes, Caracas)
3. **Fotos reales del equipo/salón** (las actuales son placeholders de Wikimedia Commons — pedir al cliente 6 retratos + 6-8 trabajos + 2-3 del local)
4. Configurar dominio definitivo del cliente (hostingersite.com es preview)

## 🔍 Notas técnicas
- WordPress del preview acepta multipart (subida de media) — NO tiene el bloqueo Cloudflare del API de developers.hostinger.com
- Las imágenes WP se leen vía `_embed` (featuredmedia)
- Comentarios internos de código pueden tener japonés residual (no visible, no afecta)
