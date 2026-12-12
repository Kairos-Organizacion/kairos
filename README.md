# Kairós

Web del grupo de estudio Kairós. Hecha con [Hugo](https://gohugo.io) + el tema [Blowfish](https://blowfish.page), con panel de carga en `/admin` ([Sveltia CMS](https://sveltiacms.app)) y publicada en Cloudflare (Workers).

No hay base de datos ni servidor: los contenidos son archivos de texto en este repo. Cuando se publica algo desde el panel, se guarda acá y Cloudflare rehace la web sola en 1-2 minutos.

## Secciones

| Sección | Qué va | Carpeta |
|---|---|---|
| Escritos | Artículos propios | `content/escritos/` |
| Charlas | Flyer + fecha, lugar, modalidad, link de inscripción | `content/charlas/` |
| Videos | Link de YouTube (puede ser "no listado"); se ve embebido | `content/videos/` |
| Grupos de estudio | Estado, horario, modalidad, inscripción | `content/grupos/` |
| Recomendaciones | Libros, películas, series, etc. con portada, autor/a y link | `content/recomendaciones/` |
| Nosotros / Inicio | Páginas fijas | `content/nosotros/`, `content/_index.md` |

Cada entrada es una carpeta con un `index.md` y sus imágenes al lado. Todo se carga y se borra desde el panel.

## Publicar desde el panel

1. Entrar a `https://<sitio>/admin/` y loguearse con GitHub.
2. Elegir la sección, **Nuevo**, completar y **Guardar**.
3. En 1-2 minutos aparece en la web.

Para sumar a otra persona que publique: invitarla a la organización [Kairos-Organizacion](https://github.com/Kairos-Organizacion) en GitHub (*People > Invite member*) y darle acceso de escritura al repo `kairos`. Entra al panel con su propia cuenta.

## Puesta en marcha (una sola vez)

1. **Cloudflare**: *Workers & Pages > Create > Import a repository* y elegir este repo. Nombre del proyecto: `kairos` (tiene que coincidir con `wrangler.jsonc`). Build command: `hugo --gc --minify`. Deploy command: `npx wrangler deploy`. Variable de build: `HUGO_VERSION=0.171.0`. En *Settings > Domains & Routes* dejar activo el dominio `workers.dev`.
2. **Login de GitHub para el panel** (servicio [sveltia-cms-auth](https://github.com/sveltia/sveltia-cms-auth), un Worker aparte en Cloudflare):
   - Desplegar el Worker `sveltia-cms-auth` con la variable `ALLOWED_DOMAINS` = dominio del sitio (sin `https://`).
   - En GitHub, en la organización: *Settings > Developer settings > GitHub Apps > New GitHub App*. Callback URL: `https://sveltia-cms-auth.grupo-psi.workers.dev/callback`. Permisos de repositorio: Contents (lectura y escritura), Pull requests (lectura y escritura). Webhook desactivado. Instalarla sólo en el repo `kairos`.
   - Copiar el *Client ID* y generar un *Client secret*; cargarlos en el Worker (*Settings > Variables and Secrets*) como `GITHUB_CLIENT_ID` y `GITHUB_CLIENT_SECRET` (este último como Secret).
   - `base_url` en `static/admin/config.yml` apunta a ese Worker.
3. Si la dirección final no es `kairos.grupo-psi.workers.dev`, actualizar `baseURL` en `config/_default/hugo.toml`, `site_url` / `display_url` en `static/admin/config.yml`, `ALLOWED_DOMAINS` del Worker y la callback de la GitHub App.
4. Dominio propio (opcional): *Settings > Domains & Routes > Add* en el proyecto `kairos`, y actualizar lo del punto 3.

## Trabajar localmente

```bash
git clone --recurse-submodules git@github.com:Kairos-Organizacion/kairos.git
cd kairos
hugo server        # http://localhost:1313
```

Requiere Hugo **extended** 0.168 – 0.171 (lo que soporta Blowfish v3.12; con 0.172 funciona y sólo avisa).

## Dónde se cambia cada cosa

- Nombre, descripción, idioma: `config/_default/languages.es.toml`
- Menú: `config/_default/menus.es.toml`
- Colores y diseño: `config/_default/params.toml` (`colorScheme`, `homepage.layout`, etc. Ver [docs de Blowfish](https://blowfish.page/docs/configuration/))
- Campos del panel: `static/admin/config.yml`
- Lo propio de Kairós (video, ficha de charla/grupo, flyer): `layouts/partials/hero/kairos.html`, `layouts/partials/kairos-ficha.html`, `assets/css/custom.css`
- Tema: submódulo en `themes/blowfish` (fijado en v3.12.0). No editar ahí adentro.
